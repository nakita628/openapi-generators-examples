import { Effect, Schema } from 'effect'

export const AbortFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)
  .annotate({ description: 'Flag telling if the data upload should be aborted' })
  .annotate({ identifier: 'abortFlag' })

export type AbortFlag = Schema.Schema.Type<typeof AbortFlagSchema>

export const AddConnectorExternalDevicesSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
        }),
      ),
      externalDeviceId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      externalDeviceInfo: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Other extra information related to the external device or shipment ID.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['enabled', 'externalDeviceId', 'externalDeviceInfo'].includes(key),
      ),
    ),
  ),
)
  .check(Schema.isMinLength(1), Schema.isMaxLength(100))
  .annotate({ identifier: 'addConnectorExternalDevices' })

export type AddConnectorExternalDevices = Schema.Schema.Type<
  typeof AddConnectorExternalDevicesSchema
>

export const AddDevicesRequestBodySchema = Schema.Array(
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        areaBased: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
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
        ).annotate({ description: 'The name of the device. Must be unique within a project.' }),
        rules: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'An ID of a rule or a sensor rule',
            }),
          )
            .check(Schema.isMaxLength(10))
            .annotate({ description: 'Rule or sensor rule IDs to be associated with the device' }),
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
            Schema.String.annotate({ description: 'Arbitrary tag to be assigned to the device' }),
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
        areaBased: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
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
        ).annotate({ description: 'The name of the device. Must be unique within a project.' }),
        rules: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'An ID of a rule or a sensor rule',
            }),
          )
            .check(Schema.isMaxLength(10))
            .annotate({ description: 'Rule or sensor rule IDs to be associated with the device' }),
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
            Schema.String.annotate({ description: 'Arbitrary tag to be assigned to the device' }),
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
        areaBased: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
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
          description: 'Virtual device external ID, only present when the device is virtual',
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
        ).annotate({ description: 'The name of the device. Must be unique within a project.' }),
        rules: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'An ID of a rule or a sensor rule',
            }),
          )
            .check(Schema.isMaxLength(10))
            .annotate({ description: 'Rule or sensor rule IDs to be associated with the device' }),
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
            Schema.String.annotate({ description: 'Arbitrary tag to be assigned to the device' }),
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
        areaBased: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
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
        ).annotate({ description: 'The name of the device. Must be unique within a project.' }),
        rules: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'An ID of a rule or a sensor rule',
            }),
          )
            .check(Schema.isMaxLength(10))
            .annotate({ description: 'Rule or sensor rule IDs to be associated with the device' }),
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
            Schema.String.annotate({ description: 'Arbitrary tag to be assigned to the device' }),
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
).annotate({ identifier: 'addDevicesRequestBody' })

export type AddDevicesRequestBody = Schema.Schema.Type<typeof AddDevicesRequestBodySchema>

export const AddDevicesRequestBodyExternalCloudVariantSchema = Schema.StructWithRest(
  Schema.Struct({
    areaBased: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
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
      Schema.Array(Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }))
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
    ).annotate({ description: 'The name of the device. Must be unique within a project.' }),
    rules: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'An ID of a rule or a sensor rule',
        }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Rule or sensor rule IDs to be associated with the device' }),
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
        Schema.String.annotate({ description: 'Arbitrary tag to be assigned to the device' }),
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
)
  .check(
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
  )
  .annotate({ identifier: 'addDevicesRequestBodyExternalCloudVariant' })

export type AddDevicesRequestBodyExternalCloudVariant = Schema.Schema.Type<
  typeof AddDevicesRequestBodyExternalCloudVariantSchema
>

export const AddDevicesRequestBodyExternalDeviceVariantSchema = Schema.StructWithRest(
  Schema.Struct({
    areaBased: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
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
      description: 'Virtual device external ID, only present when the device is virtual',
    }),
    geofences: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }))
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
    ).annotate({ description: 'The name of the device. Must be unique within a project.' }),
    rules: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'An ID of a rule or a sensor rule',
        }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Rule or sensor rule IDs to be associated with the device' }),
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
        Schema.String.annotate({ description: 'Arbitrary tag to be assigned to the device' }),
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
)
  .check(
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
  )
  .annotate({ identifier: 'addDevicesRequestBodyExternalDeviceVariant' })

export type AddDevicesRequestBodyExternalDeviceVariant = Schema.Schema.Type<
  typeof AddDevicesRequestBodyExternalDeviceVariantSchema
>

export const AddDevicesRequestBodyProvisionedVariantSchema = Schema.StructWithRest(
  Schema.Struct({
    areaBased: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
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
      Schema.Array(Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }))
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
    ).annotate({ description: 'The name of the device. Must be unique within a project.' }),
    rules: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'An ID of a rule or a sensor rule',
        }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Rule or sensor rule IDs to be associated with the device' }),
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
        Schema.String.annotate({ description: 'Arbitrary tag to be assigned to the device' }),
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
)
  .check(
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
  )
  .annotate({ identifier: 'addDevicesRequestBodyProvisionedVariant' })

export type AddDevicesRequestBodyProvisionedVariant = Schema.Schema.Type<
  typeof AddDevicesRequestBodyProvisionedVariantSchema
>

export const AddDevicesRequestBodyUnprovisionedVariantSchema = Schema.StructWithRest(
  Schema.Struct({
    areaBased: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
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
      Schema.Array(Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }))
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
    ).annotate({ description: 'The name of the device. Must be unique within a project.' }),
    rules: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'An ID of a rule or a sensor rule',
        }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Rule or sensor rule IDs to be associated with the device' }),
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
        Schema.String.annotate({ description: 'Arbitrary tag to be assigned to the device' }),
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
)
  .check(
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
  )
  .annotate({ identifier: 'addDevicesRequestBodyUnprovisionedVariant' })

export type AddDevicesRequestBodyUnprovisionedVariant = Schema.Schema.Type<
  typeof AddDevicesRequestBodyUnprovisionedVariantSchema
>

export const AddressSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'City' }),
  ),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Country' }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'Postal code' }),
  ),
  state: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'State' }),
  ),
  street: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Street address' }),
  ),
})
  .annotate({ description: 'Location address.' })
  .annotate({ identifier: 'address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AreaBasedSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)
  .annotate({
    description:
      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
  })
  .annotate({ identifier: 'areaBased' })

export type AreaBased = Schema.Schema.Type<typeof AreaBasedSchema>

export const AssociationConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    geofenceIds: Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
    )
      .check(Schema.isMaxLength(15))
      .annotate({ description: 'Array of geofence IDs' }),
    ruleIds: Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    )
      .check(Schema.isMaxLength(15))
      .annotate({ description: 'Array of rule IDs' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['geofenceIds', 'ruleIds'].includes(key)),
    ),
  )
  .annotate({ identifier: 'associationConfig' })

export type AssociationConfig = Schema.Schema.Type<typeof AssociationConfigSchema>

export const AutoStartSchema = Schema.Boolean.annotate({
  description:
    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
}).annotate({ identifier: 'autoStart' })

export type AutoStart = Schema.Schema.Type<typeof AutoStartSchema>

export const AvailableDriversInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          autoProvisionCallbackDevices: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, it indicates that this one is a self-provisioning callback driver.',
            }),
          ),
          driverId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Identifier of the driver.' }),
          driverSyncMethod: Schema.Literals(['push', 'pull', 'none']).annotate({
            description: 'Driver synchronization method',
          }),
          driverType: Schema.Literals(['tracker-device', 'transporter', 'internal']).annotate({
            description: 'Driver type.',
          }),
          externalCloudInfoSchema: Schema.Array(
            Schema.Struct({
              hidden: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether cloud info parameter is hidden.',
                }),
              ),
              key: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'Key of external cloud info parameter.' }),
              label: Schema.String.annotate({
                description: 'Label of external cloud info parameter.',
              }),
            }),
          ),
          provider: Schema.String.annotate({
            description: 'Name/description of the external cloud that the driver represents.\n',
          }),
          strategy: Schema.Struct({
            managerId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Identifier of the manager.' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'A strategy name' })),
          }),
          version: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Version number of the driver.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'autoProvisionCallbackDevices',
                'driverId',
                'driverSyncMethod',
                'driverType',
                'externalCloudInfoSchema',
                'provider',
                'strategy',
                'version',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          jsonSchemaExamples: [
            {
              autoProvisionCallbackDevices: true,
              driverId: 'my-driver-1-id',
              driverSyncMethod: 'pull',
              driverType: 'internal',
              externalCloudInfoSchema: [{}],
              provider: 'External Cloud 1',
              strategy: { managerId: 'my-manager-1-id', name: 'my-manager-1' },
              version: 0,
            },
          ],
        }),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['count', 'items', 'limit', 'nextPageToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'availableDriversInfo' })

export type AvailableDriversInfo = Schema.Schema.Type<typeof AvailableDriversInfoSchema>

export const BatchCreateBodySchema = Schema.StructWithRest(
  Schema.Struct({
    geofenceIds: Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
    )
      .check(Schema.isMaxLength(15))
      .annotate({ description: 'Array of geofence IDs' }),
    ruleIds: Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    )
      .check(Schema.isMaxLength(15))
      .annotate({ description: 'Array of rule IDs' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['geofenceIds', 'ruleIds'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Body containing arrays of ruleIds and geofenceIds to associate with the shipment or device.',
  })
  .annotate({ identifier: 'batchCreateBody' })

export type BatchCreateBody = Schema.Schema.Type<typeof BatchCreateBodySchema>

export const BatchDeleteBodySchema = Schema.StructWithRest(
  Schema.Struct({
    geofenceIds: Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
    )
      .check(Schema.isMaxLength(15))
      .annotate({ description: 'Array of geofence IDs' }),
    ruleIds: Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    )
      .check(Schema.isMaxLength(15))
      .annotate({ description: 'Array of rule IDs' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['geofenceIds', 'ruleIds'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate from the shipment or device.',
  })
  .annotate({ identifier: 'batchDeleteBody' })

export type BatchDeleteBody = Schema.Schema.Type<typeof BatchDeleteBodySchema>

export const BatchProvisionedAndClaimedDeviceSchema = Schema.StructWithRest(
  Schema.Struct({
    deviceId: Schema.String.annotate({
      description:
        'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
    }),
    deviceSecret: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      }),
    ),
    externalId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Virtual device external ID, only present when provisioning virtual devices.',
      }),
    ),
    trackingId: Schema.optionalKey(
      Schema.String.check(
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
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['deviceId', 'deviceSecret', 'externalId', 'trackingId'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A JSON object containing the newly created device credentials',
    jsonSchemaExamples: [
      {
        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
        trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
      },
    ],
  })
  .annotate({ identifier: 'batchProvisionedAndClaimedDevice' })

export type BatchProvisionedAndClaimedDevice = Schema.Schema.Type<
  typeof BatchProvisionedAndClaimedDeviceSchema
>

export const BatchUpdateDeviceAssociationsBodySchema = Schema.StructWithRest(
  Schema.Struct({
    newRules: Schema.StructWithRest(
      Schema.Struct({
        geofenceIds: Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
        )
          .check(Schema.isMaxLength(15))
          .annotate({ description: 'Array of geofence IDs' }),
        ruleIds: Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        )
          .check(Schema.isMaxLength(15))
          .annotate({ description: 'Array of rule IDs' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['geofenceIds', 'ruleIds'].includes(key)),
        ),
      )
      .annotate({ description: 'Rules to be associated to the devices' }),
    oldRules: Schema.StructWithRest(
      Schema.Struct({
        geofenceIds: Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
        )
          .check(Schema.isMaxLength(15))
          .annotate({ description: 'Array of geofence IDs' }),
        ruleIds: Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        )
          .check(Schema.isMaxLength(15))
          .annotate({ description: 'Array of rule IDs' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['geofenceIds', 'ruleIds'].includes(key)),
        ),
      )
      .annotate({ description: 'Rules to be disassociated from the devices' }),
    trackingIds: Schema.Array(
      Schema.String.check(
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
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(50))
      .annotate({ description: 'Array of tracking IDs (external IDs are also permitted here)' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['newRules', 'oldRules', 'trackingIds'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the devices identified\nin trackingIds array.\n',
  })
  .annotate({ identifier: 'batchUpdateDeviceAssociationsBody' })

export type BatchUpdateDeviceAssociationsBody = Schema.Schema.Type<
  typeof BatchUpdateDeviceAssociationsBodySchema
>

export const BatchUpdateShipmentAssociationsBodySchema = Schema.StructWithRest(
  Schema.Struct({
    newRules: Schema.StructWithRest(
      Schema.Struct({
        geofenceIds: Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
        )
          .check(Schema.isMaxLength(15))
          .annotate({ description: 'Array of geofence IDs' }),
        ruleIds: Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        )
          .check(Schema.isMaxLength(15))
          .annotate({ description: 'Array of rule IDs' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['geofenceIds', 'ruleIds'].includes(key)),
        ),
      )
      .annotate({ description: 'Rules to be associated to the shipments' }),
    oldRules: Schema.StructWithRest(
      Schema.Struct({
        geofenceIds: Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
        )
          .check(Schema.isMaxLength(15))
          .annotate({ description: 'Array of geofence IDs' }),
        ruleIds: Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        )
          .check(Schema.isMaxLength(15))
          .annotate({ description: 'Array of rule IDs' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['geofenceIds', 'ruleIds'].includes(key)),
        ),
      )
      .annotate({ description: 'Rules to be disassociated from the shipments' }),
    shipmentIds: Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Shipment ID' }),
    ).annotate({ description: 'Array of shipment IDs' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['newRules', 'oldRules', 'shipmentIds'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the shipments identified\nin shipmentIds array.\n',
  })
  .annotate({ identifier: 'batchUpdateShipmentAssociationsBody' })

export type BatchUpdateShipmentAssociationsBody = Schema.Schema.Type<
  typeof BatchUpdateShipmentAssociationsBodySchema
>

export const BooleanCountSchema = Schema.Struct({
  ...Schema.Struct({
    FALSE_TO_TRUE: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    TRUE_TO_FALSE: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    eventSource: Schema.Literals(['attach', 'tamper', 'online']),
  }).fields,
  ...Schema.Struct({
    ruleId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    ),
    total: Schema.Number.annotate({
      description: 'Number of devices associated to the respective rule or rules.',
    }),
  }).fields,
}).annotate({ identifier: 'booleanCount' })

export type BooleanCount = Schema.Schema.Type<typeof BooleanCountSchema>

export const ChannelTypeSchema = Schema.Literals(['webhook', 'email', 'browserPull'])
  .annotate({ description: 'The type of notification channel.' })
  .annotate({ identifier: 'channelType' })

export type ChannelType = Schema.Schema.Type<typeof ChannelTypeSchema>

export const CircleSchema = Schema.Struct({
  center: Schema.Struct({
    lat: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-90),
      Schema.isLessThanOrEqualTo(90),
    ).annotate({
      description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
    }),
    lng: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-180),
      Schema.isLessThanOrEqualTo(180),
    ).annotate({
      description: 'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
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
})
  .annotate({ description: 'An object that defines the area of a circular geofence' })
  .annotate({ identifier: 'circle' })

export type Circle = Schema.Schema.Type<typeof CircleSchema>

export const ClaimedDeviceSchema = Schema.StructWithRest(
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
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['trackingId'].includes(key))),
  )
  .annotate({ jsonSchemaExamples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] })
  .annotate({ identifier: 'claimedDevice' })

export type ClaimedDevice = Schema.Schema.Type<typeof ClaimedDeviceSchema>

export const CommonDeviceCountsSchema = Schema.Struct({
  ruleId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
  ),
  total: Schema.Number.annotate({
    description: 'Number of devices associated to the respective rule or rules.',
  }),
}).annotate({ identifier: 'commonDeviceCounts' })

export type CommonDeviceCounts = Schema.Schema.Type<typeof CommonDeviceCountsSchema>

export const CompleteConnectorInfoSchema = Schema.Struct({
  ...Schema.Struct({
    connectorId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Identifier of the connector.' }),
    ),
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
  }).fields,
  ...Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'Brief description of the connector.' }),
    ),
    driverId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Identifier of the driver to be used with this connector.' }),
    enabled: Schema.Boolean.annotate({
      description:
        'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
    }),
    externalCloudInfo: Schema.Struct({}).annotate({
      description:
        "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Name of the connector.' }),
    refreshIntervalS: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(60)).annotate({
        description:
          "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
      }),
    ),
  }).annotate({
    jsonSchemaExamples: [
      {
        driverId: 'my-driver-1-id',
        enabled: true,
        externalCloudInfo: {
          extAppId: 'ext-app-id',
          extUserId: 'ext-user-id',
          extUserPassword: 'ext-user-password',
        },
        name: 'driver-name',
        refreshIntervalS: 3600,
      },
    ],
  }).fields,
  ...Schema.Struct({
    lastExecTs: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Timestamp of the last connection execution.' }),
    ),
  }).fields,
  ...Schema.Struct({
    totalAddedDevices: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ).annotate({ description: 'Number of external devices added to the connector.' }),
  }).fields,
  ...Schema.Struct({
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the connector creation.' }),
  }).fields,
}).annotate({ identifier: 'completeConnectorInfo' })

export type CompleteConnectorInfo = Schema.Schema.Type<typeof CompleteConnectorInfoSchema>

export const ConnectorExecStatsSchema = Schema.Struct({
  isRunning: Schema.Boolean.annotate({
    description: 'The result of checking if connector is currently running.',
  }),
  lastExecTs: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the last connector execution time.' }),
  ),
}).annotate({ identifier: 'connectorExecStats' })

export type ConnectorExecStats = Schema.Schema.Type<typeof ConnectorExecStatsSchema>

export const ConnectorExternalDevicesSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      enabled: Schema.Boolean.annotate({
        description:
          'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
      }),
      externalDeviceId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Identifier of the device on the external cloud.' }),
      externalDeviceInfo: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Other extra information related to the external device or shipment ID.',
        }),
      ),
      info: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
        }),
      ),
      localDeviceId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Device id in TC. Either trackingId or shipmentId.' }),
      ),
      provisioning: Schema.Literals(['provisioning', 'provisioned', 'failed']).annotate({
        description:
          'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'enabled',
          'externalDeviceId',
          'externalDeviceInfo',
          'info',
          'localDeviceId',
          'provisioning',
        ].includes(key),
      ),
    ),
  ),
).annotate({ identifier: 'connectorExternalDevices' })

export type ConnectorExternalDevices = Schema.Schema.Type<typeof ConnectorExternalDevicesSchema>

export const ConnectorIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'Identifier of the connector.' })
  .annotate({ identifier: 'connectorId' })

export type ConnectorId = Schema.Schema.Type<typeof ConnectorIdSchema>

export const ConnectorInfoSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'Brief description of the connector.' }),
  ),
  driverId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'Identifier of the driver to be used with this connector.' }),
  enabled: Schema.Boolean.annotate({
    description:
      'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
  }),
  externalCloudInfo: Schema.Struct({}).annotate({
    description:
      "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Name of the connector.' }),
  refreshIntervalS: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(60)).annotate({
      description:
        "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        driverId: 'my-driver-1-id',
        enabled: true,
        externalCloudInfo: {
          extAppId: 'ext-app-id',
          extUserId: 'ext-user-id',
          extUserPassword: 'ext-user-password',
        },
        name: 'driver-name',
        refreshIntervalS: 3600,
      },
    ],
  })
  .annotate({ identifier: 'connectorInfo' })

export type ConnectorInfo = Schema.Schema.Type<typeof ConnectorInfoSchema>

export const ConnectorLastExecTsSchema = Schema.Struct({
  lastExecTs: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Timestamp of the last connection execution.' }),
  ),
}).annotate({ identifier: 'connectorLastExecTs' })

export type ConnectorLastExecTs = Schema.Schema.Type<typeof ConnectorLastExecTsSchema>

export const CountrySchema = Schema.Struct({
  mcc: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(200),
    Schema.isLessThanOrEqualTo(999),
  ).annotate({ description: 'Mobile Country Code' }),
})
  .annotate({
    description:
      'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
  })
  .annotate({ identifier: 'country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const CreateLocationBodySchema = Schema.Union([Schema.Unknown, Schema.Unknown])
  .annotate({
    description: 'Body for creating a location.',
    jsonSchemaExamples: [
      {
        description: 'Rostock Port Hafenbecken C',
        geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
        location: { lat: 54.155147, lng: 12.12204 },
        name: 'Rostock Port',
      },
    ],
  })
  .annotate({ identifier: 'createLocationBody' })

export type CreateLocationBody = Schema.Schema.Type<typeof CreateLocationBodySchema>

export const CreateResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    jobId: Schema.String.check(
      Schema.isPattern(
        /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    ).annotate({ description: 'Bulk upload job ID' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['jobId'].includes(key))))
  .annotate({ identifier: 'createResponse' })

export type CreateResponse = Schema.Schema.Type<typeof CreateResponseSchema>

export const CreateSegmentBodySchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the segment' }),
    ),
    destination: Schema.String.check(
      Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Destination location of this segment' }),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the segment' }),
    ),
    origin: Schema.String.check(
      Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Origin location of this segment' }),
    providedEta: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ETA for the segment' }),
    ),
    providedEtd: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ETD for the segment' }),
    ),
    trackingId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'ID of the tracking device that produces data for this segment' }),
    ),
    transportMode: Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
      description: 'Transport mode of the segment',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'destination',
          'name',
          'origin',
          'providedEta',
          'providedEtd',
          'trackingId',
          'transportMode',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A segment of a shipment.',
    jsonSchemaExamples: [
      {
        description: 'From factory to port',
        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
        name: 'Truck transport',
        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
    ],
  })
  .annotate({ identifier: 'createSegmentBody' })

export type CreateSegmentBody = Schema.Schema.Type<typeof CreateSegmentBodySchema>

export const CreateSegmentPlanBodySchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the segment' }),
    ),
    destination: Schema.String.check(
      Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Destination location of this segment' }),
    durationS: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Segment duration in seconds.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the segment' }),
    ),
    origin: Schema.String.check(
      Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Origin location of this segment' }),
    trackingId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'ID of the tracking device that produces data for this segment' }),
    ),
    transportMode: Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
      description: 'Transport mode of the segment',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'destination',
          'durationS',
          'name',
          'origin',
          'trackingId',
          'transportMode',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A segment of a shipment.',
    jsonSchemaExamples: [
      {
        description: 'From factory to port',
        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
        durationS: 28800,
        name: 'Truck transport',
        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
    ],
  })
  .annotate({ identifier: 'createSegmentPlanBody' })

export type CreateSegmentPlanBody = Schema.Schema.Type<typeof CreateSegmentPlanBodySchema>

export const CreateShipmentBodySchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      autoStart: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({ description: 'Description of the shipment' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Name of the shipment' }),
      ),
      providedEta: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'ETA for the shipment' }),
      ),
      providedEtd: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'ETD for the shipment' }),
      ),
      ruleIds: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        )
          .check(Schema.isMaxLength(10))
          .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
      ),
      segments: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the segment' }),
            ),
            destination: Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Destination location of this segment' }),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the segment' }),
            ),
            origin: Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Origin location of this segment' }),
            providedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'ETA for the segment' }),
            ),
            providedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'ETD for the segment' }),
            ),
            trackingId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
              description: 'Transport mode of the segment',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'description',
                  'destination',
                  'name',
                  'origin',
                  'providedEta',
                  'providedEtd',
                  'trackingId',
                  'transportMode',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'A segment of a shipment.',
            jsonSchemaExamples: [
              {
                description: 'From factory to port',
                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                name: 'Truck transport',
                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
            ],
          }),
      )
        .check(Schema.isMinLength(1), Schema.isMaxLength(20))
        .annotate({
          description: 'Array of objects each defining the origin and destination of the segment',
        }),
      subShipment: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Flag telling if shipment is a subShipment.',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'autoStart',
            'description',
            'name',
            'providedEta',
            'providedEtd',
            'ruleIds',
            'segments',
            'subShipment',
          ].includes(key),
        ),
      ),
    )
    .annotate({
      description: 'Body for creating a shipment',
      jsonSchemaExamples: [
        {
          autoStart: true,
          description: 'A shipment consisting of four segments',
          name: 'From Portugal to Panama',
          ruleIds: ['712dde2c-20e6-4903-82f1-0beb0dd9e4bd', '6d1da24b-5187-42ab-9eb5-1e43c61b6bae'],
          segments: [
            {
              description: 'From factory to port',
              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              name: 'Truck transport',
              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
            {
              description: 'From port to another port',
              destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
              name: 'Marine transport',
              origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
              transportMode: 'sea',
            },
            {
              description: 'From port to storage',
              destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
              name: 'Truck transport',
              origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
          subShipment: false,
        },
      ],
    }),
  Schema.StructWithRest(
    Schema.Struct({
      shipmentDeparture: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
        }),
      ),
      shipmentPlanId: Schema.String.check(
        Schema.isPattern(
          /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Shipment plan ID' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['shipmentDeparture', 'shipmentPlanId'].includes(key)),
      ),
    )
    .annotate({
      description: 'Create shipment from an existing shipment plan',
      jsonSchemaExamples: [
        {
          shipmentDeparture: '2020-10-23T11:40:01Z',
          shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
        },
      ],
    }),
]).annotate({ identifier: 'createShipmentBody' })

export type CreateShipmentBody = Schema.Schema.Type<typeof CreateShipmentBodySchema>

export const CreateShipmentPlanBodySchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      autoStart: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({ description: 'Description of the shipment' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Name of the shipment' }),
      ),
      ruleIds: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        )
          .check(Schema.isMaxLength(10))
          .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
      ),
      segments: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the segment' }),
            ),
            destination: Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Destination location of this segment' }),
            durationS: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'Segment duration in seconds.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the segment' }),
            ),
            origin: Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Origin location of this segment' }),
            trackingId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
              description: 'Transport mode of the segment',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'description',
                  'destination',
                  'durationS',
                  'name',
                  'origin',
                  'trackingId',
                  'transportMode',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'A segment of a shipment.',
            jsonSchemaExamples: [
              {
                description: 'From factory to port',
                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                durationS: 28800,
                name: 'Truck transport',
                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
            ],
          }),
      )
        .check(Schema.isMinLength(1), Schema.isMaxLength(20))
        .annotate({
          description: 'Array of objects each defining the origin and destination of the segment',
        }),
      subShipment: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Flag telling if shipment is a subShipment.',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['autoStart', 'description', 'name', 'ruleIds', 'segments', 'subShipment'].includes(key),
        ),
      ),
    )
    .annotate({
      jsonSchemaExamples: [
        {
          autoStart: true,
          description: 'A shipment consisting of four segments',
          name: 'From Portugal to Panama',
          segments: [
            {
              description: 'From factory to port',
              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              durationS: 10800,
              name: 'Truck transport',
              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
            {
              description: 'From port to another port',
              destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
              durationS: 129600,
              name: 'Marine transport',
              origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
              transportMode: 'sea',
            },
            {
              description: 'From port to storage',
              destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
              durationS: 7200,
              name: 'Truck transport',
              origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
          subShipment: false,
        },
      ],
    }),
  Schema.StructWithRest(
    Schema.Struct({
      options: Schema.Struct({
        calculateDurationsFrom: Schema.optionalKey(
          Schema.Literals(['actuals', 'providedEstimate', 'calculatedEstimate']).annotate({
            description:
              'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
          }),
        ),
        copyTrackingIds: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
        }),
      }).annotate({ description: 'Optional parameters for plan creation' }),
      shipmentId: Schema.String.check(
        Schema.isPattern(
          /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Shipment ID' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['options', 'shipmentId'].includes(key)),
      ),
    )
    .annotate({
      jsonSchemaExamples: [
        {
          options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
          shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
        },
      ],
    }),
]).annotate({ identifier: 'createShipmentPlanBody' })

export type CreateShipmentPlanBody = Schema.Schema.Type<typeof CreateShipmentPlanBodySchema>

export const CreateShipmentReportBodySchema = Schema.StructWithRest(
  Schema.Struct({
    endedAfter: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
      }),
    ),
    endedBefore: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
      }),
    ),
    shipmentPlanIds: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
          ),
        ).annotate({ description: 'Shipment plan ID' }),
      )
        .check(Schema.isMinLength(1), Schema.isMaxLength(100))
        .annotate({
          description:
            'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
        }),
    ),
    startedAfter: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
      }),
    ),
    startedBefore: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['endedAfter', 'endedBefore', 'shipmentPlanIds', 'startedAfter', 'startedBefore'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'createShipmentReportBody' })

export type CreateShipmentReportBody = Schema.Schema.Type<typeof CreateShipmentReportBodySchema>

export const CreateShipmentReportResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    shipmentReportId: Schema.String.check(
      Schema.isPattern(
        /^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    ).annotate({ description: 'Shipment report ID' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['shipmentReportId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'createShipmentReportResponse' })

export type CreateShipmentReportResponse = Schema.Schema.Type<
  typeof CreateShipmentReportResponseSchema
>

export const CreateUploadRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'Large data object description' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Large data object name' }),
  ),
})
  .annotate({
    description: 'Data upload creation request',
    jsonSchemaExamples: [{ description: 'Description for my large data', name: 'My large data' }],
  })
  .annotate({ identifier: 'createUploadRequest' })

export type CreateUploadRequest = Schema.Schema.Type<typeof CreateUploadRequestSchema>

export const CreateUploadResponseSchema = Schema.Struct({
  dataId: Schema.String.check(
    Schema.isPattern(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
  ).annotate({ description: 'Large data object identifier' }),
})
  .annotate({
    description: 'Response to data upload creation request',
    jsonSchemaExamples: [{ dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991' }],
  })
  .annotate({ identifier: 'createUploadResponse' })

export type CreateUploadResponse = Schema.Schema.Type<typeof CreateUploadResponseSchema>

export const DataSchema = Schema.Struct({})
  .annotate({ description: 'Metadata JSON object\n', jsonSchemaExamples: [{ priority: 'high' }] })
  .annotate({ identifier: 'data' })

export type Data = Schema.Schema.Type<typeof DataSchema>

export const DataCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(10485760),
)
  .annotate({ description: 'Number of bytes of the data to download' })
  .annotate({ identifier: 'dataCount' })

export type DataCount = Schema.Schema.Type<typeof DataCountSchema>

export const DataDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1000, {
    expected: 'a string of at most 1000 characters',
  }),
)
  .annotate({ description: 'Large data object description' })
  .annotate({ identifier: 'dataDescription' })

export type DataDescription = Schema.Schema.Type<typeof DataDescriptionSchema>

export const DataIdSchema = Schema.String.check(
  Schema.isPattern(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
)
  .annotate({ description: 'Large data object identifier' })
  .annotate({ identifier: 'dataId' })

export type DataId = Schema.Schema.Type<typeof DataIdSchema>

export const DataNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'Large data object name' })
  .annotate({ identifier: 'dataName' })

export type DataName = Schema.Schema.Type<typeof DataNameSchema>

export const DataOffsetSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)
  .annotate({ description: 'Byte offset to the data to be downloaded (inclusive, starts at zero)' })
  .annotate({ identifier: 'dataOffset' })

export type DataOffset = Schema.Schema.Type<typeof DataOffsetSchema>

export const DataSizeSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
  .annotate({ description: 'Total size of the data in bytes' })
  .annotate({ identifier: 'dataSize' })

export type DataSize = Schema.Schema.Type<typeof DataSizeSchema>

export const DataUploadStatusSchema = Schema.Literals([
  'preparing',
  'pending',
  'ongoing',
  'completed',
  'failed',
])
  .annotate({ description: 'State of the data upload' })
  .annotate({ identifier: 'dataUploadStatus' })

export type DataUploadStatus = Schema.Schema.Type<typeof DataUploadStatusSchema>

export const DateV4Schema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ identifier: 'dateV4' })

export type DateV4 = Schema.Schema.Type<typeof DateV4Schema>

export const DeleteDevicesRequestBodySchema = Schema.Array(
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
          description: 'This is a unique ID associated with the device data in HERE Tracking.',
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
          description: 'Virtual device external ID, only present when the device is virtual',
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
          ['connectorId', 'externalDeviceId', 'removeFromConnectorOnly', 'unclaimOnly'].includes(
            key,
          ),
        ),
      ),
    ),
  ]),
).annotate({ identifier: 'deleteDevicesRequestBody' })

export type DeleteDevicesRequestBody = Schema.Schema.Type<typeof DeleteDevicesRequestBodySchema>

export const DeleteDevicesRequestBodyConnectorIdVariantSchema = Schema.StructWithRest(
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
    unclaimOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['connectorId', 'externalDeviceId', 'removeFromConnectorOnly', 'unclaimOnly'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'deleteDevicesRequestBodyConnectorIdVariant' })

export type DeleteDevicesRequestBodyConnectorIdVariant = Schema.Schema.Type<
  typeof DeleteDevicesRequestBodyConnectorIdVariantSchema
>

export const DeleteDevicesRequestBodyExternalIdVariantSchema = Schema.StructWithRest(
  Schema.Struct({
    externalId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'Virtual device external ID, only present when the device is virtual',
    }),
    unclaimOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['externalId', 'unclaimOnly'].includes(key)),
    ),
  )
  .annotate({ identifier: 'deleteDevicesRequestBodyExternalIdVariant' })

export type DeleteDevicesRequestBodyExternalIdVariant = Schema.Schema.Type<
  typeof DeleteDevicesRequestBodyExternalIdVariantSchema
>

export const DeleteDevicesRequestBodyTrackingIdVariantSchema = Schema.StructWithRest(
  Schema.Struct({
    trackingId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'This is a unique ID associated with the device data in HERE Tracking.',
    }),
    unclaimOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['trackingId', 'unclaimOnly'].includes(key)),
    ),
  )
  .annotate({ identifier: 'deleteDevicesRequestBodyTrackingIdVariant' })

export type DeleteDevicesRequestBodyTrackingIdVariant = Schema.Schema.Type<
  typeof DeleteDevicesRequestBodyTrackingIdVariantSchema
>

export const DescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1000, {
    expected: 'a string of at most 1000 characters',
  }),
).annotate({ identifier: 'description' })

export type Description = Schema.Schema.Type<typeof DescriptionSchema>

export const DestinationSchema = Schema.String.check(
  Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
)
  .annotate({ description: 'Destination location of this segment' })
  .annotate({ identifier: 'destination' })

export type Destination = Schema.Schema.Type<typeof DestinationSchema>

export const DetentionCountSchema = Schema.Struct({
  ...Schema.Struct({
    DETENTION_ENDED: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    DETENTION_STARTED: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    eventSource: Schema.Literal('detention'),
  }).fields,
  ...Schema.Struct({
    ruleId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    ),
    total: Schema.Number.annotate({
      description: 'Number of devices associated to the respective rule or rules.',
    }),
  }).fields,
}).annotate({ identifier: 'detentionCount' })

export type DetentionCount = Schema.Schema.Type<typeof DetentionCountSchema>

export const DeviceSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 8, {
        expected: 'a string of at least 8 characters',
      }),
    ).annotate({
      description: 'Virtual device application ID, only present when the device is virtual',
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'Virtual device external ID, only present when the device is virtual',
    }),
  ),
  trackingId: Schema.String.check(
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
})
  .annotate({ description: 'Response body contains a single device object.\n' })
  .annotate({ identifier: 'device' })

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const DeviceCountsResponseJsonSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(1000)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Struct({
            ...Schema.Struct({
              FALSE_TO_TRUE: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              TRUE_TO_FALSE: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              eventSource: Schema.Literals(['attach', 'tamper', 'online']),
            }).fields,
            ...Schema.Struct({
              ruleId: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              ),
              total: Schema.Number.annotate({
                description: 'Number of devices associated to the respective rule or rules.',
              }),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              ABOVE_RANGE: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              BELOW_RANGE: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              IN_RANGE: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              eventSource: Schema.Literals(['battery', 'humidity', 'pressure', 'temperature']),
            }).fields,
            ...Schema.Struct({
              ruleId: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              ),
              total: Schema.Number.annotate({
                description: 'Number of devices associated to the respective rule or rules.',
              }),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              EVENT: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              eventSource: Schema.Literal('acceleration'),
            }).fields,
            ...Schema.Struct({
              ruleId: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              ),
              total: Schema.Number.annotate({
                description: 'Number of devices associated to the respective rule or rules.',
              }),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              INSIDE_GEOFENCE: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              OUTSIDE_GEOFENCE: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              eventSource: Schema.Literal('geofence'),
            }).fields,
            ...Schema.Struct({
              ruleId: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              ),
              total: Schema.Number.annotate({
                description: 'Number of devices associated to the respective rule or rules.',
              }),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              DWELLING_ENDED: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              DWELLING_STARTED: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              eventSource: Schema.Literal('dwelling'),
            }).fields,
            ...Schema.Struct({
              ruleId: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              ),
              total: Schema.Number.annotate({
                description: 'Number of devices associated to the respective rule or rules.',
              }),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              DETENTION_ENDED: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              DETENTION_STARTED: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              eventSource: Schema.Literal('detention'),
            }).fields,
            ...Schema.Struct({
              ruleId: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              ),
              total: Schema.Number.annotate({
                description: 'Number of devices associated to the respective rule or rules.',
              }),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              UNUTILIZED: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              UTILIZED: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              eventSource: Schema.Literal('utilization'),
            }).fields,
            ...Schema.Struct({
              ruleId: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              ),
              total: Schema.Number.annotate({
                description: 'Number of devices associated to the respective rule or rules.',
              }),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              SHIPMENT_DELAYED: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              SHIPMENT_EARLY: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              SHIPMENT_ON_TIME: Schema.Number.annotate({
                description: 'Number of devices currently in this event state.\n',
              }),
              eventSource: Schema.Literal('shipmentSchedule'),
            }).fields,
            ...Schema.Struct({
              ruleId: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              ),
              total: Schema.Number.annotate({
                description: 'Number of devices associated to the respective rule or rules.',
              }),
            }).fields,
          }),
        ]),
      ),
    ),
  }).fields,
}).annotate({ identifier: 'deviceCountsResponseJson' })

export type DeviceCountsResponseJson = Schema.Schema.Type<typeof DeviceCountsResponseJsonSchema>

export const DeviceEnabledSchema = Schema.Boolean.annotate({
  description:
    'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
}).annotate({ identifier: 'deviceEnabled' })

export type DeviceEnabled = Schema.Schema.Type<typeof DeviceEnabledSchema>

export const DeviceIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'Device ID of a provisioned device' })
  .annotate({ identifier: 'deviceId' })

export type DeviceId = Schema.Schema.Type<typeof DeviceIdSchema>

export const DeviceNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'The name of the device. Must be unique within a project.' })
  .annotate({ identifier: 'deviceName' })

export type DeviceName = Schema.Schema.Type<typeof DeviceNameSchema>

export const DeviceSecretSchema = Schema.String.annotate({
  description:
    'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
}).annotate({ identifier: 'deviceSecret' })

export type DeviceSecret = Schema.Schema.Type<typeof DeviceSecretSchema>

export const DistanceMSchema = Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
  .annotate({
    description:
      'Send an update if the device has moved farther than the specified distance in meters',
  })
  .annotate({ identifier: 'distanceM' })

export type DistanceM = Schema.Schema.Type<typeof DistanceMSchema>

export const DriverIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'Identifier of the driver.' })
  .annotate({ identifier: 'driverId' })

export type DriverId = Schema.Schema.Type<typeof DriverIdSchema>

export const DriverInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    autoProvisionCallbackDevices: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, it indicates that this one is a self-provisioning callback driver.',
      }),
    ),
    driverId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Identifier of the driver.' }),
    driverSyncMethod: Schema.Literals(['push', 'pull', 'none']).annotate({
      description: 'Driver synchronization method',
    }),
    driverType: Schema.Literals(['tracker-device', 'transporter', 'internal']).annotate({
      description: 'Driver type.',
    }),
    externalCloudInfoSchema: Schema.Array(
      Schema.Struct({
        hidden: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Indicates whether cloud info parameter is hidden.',
          }),
        ),
        key: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'Key of external cloud info parameter.' }),
        label: Schema.String.annotate({ description: 'Label of external cloud info parameter.' }),
      }),
    ),
    provider: Schema.String.annotate({
      description: 'Name/description of the external cloud that the driver represents.\n',
    }),
    strategy: Schema.Struct({
      managerId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Identifier of the manager.' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'A strategy name' })),
    }),
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Version number of the driver.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'autoProvisionCallbackDevices',
          'driverId',
          'driverSyncMethod',
          'driverType',
          'externalCloudInfoSchema',
          'provider',
          'strategy',
          'version',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        autoProvisionCallbackDevices: true,
        driverId: 'my-driver-1-id',
        driverSyncMethod: 'pull',
        driverType: 'internal',
        externalCloudInfoSchema: [{}],
        provider: 'External Cloud 1',
        strategy: { managerId: 'my-manager-1-id', name: 'my-manager-1' },
        version: 0,
      },
    ],
  })
  .annotate({ identifier: 'driverInfo' })

export type DriverInfo = Schema.Schema.Type<typeof DriverInfoSchema>

export const DurationSSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
  .annotate({ description: 'Segment duration in seconds.' })
  .annotate({ identifier: 'durationS' })

export type DurationS = Schema.Schema.Type<typeof DurationSSchema>

export const DwellingCountSchema = Schema.Struct({
  ...Schema.Struct({
    DWELLING_ENDED: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    DWELLING_STARTED: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    eventSource: Schema.Literal('dwelling'),
  }).fields,
  ...Schema.Struct({
    ruleId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    ),
    total: Schema.Number.annotate({
      description: 'Number of devices associated to the respective rule or rules.',
    }),
  }).fields,
}).annotate({ identifier: 'dwellingCount' })

export type DwellingCount = Schema.Schema.Type<typeof DwellingCountSchema>

export const EmailBounceSchema = Schema.Boolean.annotate({
  description:
    "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
}).annotate({ identifier: 'emailBounce' })

export type EmailBounce = Schema.Schema.Type<typeof EmailBounceSchema>

export const EndIndexSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
  .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
  .annotate({ description: 'End of returned block from a list. Default 100.' })
  .annotate({ identifier: 'endIndex' })

export type EndIndex = Schema.Schema.Type<typeof EndIndexSchema>

export const EndedAfterSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({
    description:
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
  })
  .annotate({ identifier: 'endedAfter' })

export type EndedAfter = Schema.Schema.Type<typeof EndedAfterSchema>

export const EndedBeforeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({
    description:
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
  })
  .annotate({ identifier: 'endedBefore' })

export type EndedBefore = Schema.Schema.Type<typeof EndedBeforeSchema>

export const EpoSliceSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(10),
)
  .annotate({
    description:
      'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
  })
  .annotate({ identifier: 'epoSlice' })

export type EpoSlice = Schema.Schema.Type<typeof EpoSliceSchema>

export const EpoTypeEpoSchema = Schema.Literal('epo')
  .annotate({ description: '3-30 days prediction orbit (ephemeris)' })
  .annotate({ identifier: 'epoTypeEpo' })

export type EpoTypeEpo = Schema.Schema.Type<typeof EpoTypeEpoSchema>

export const EpoTypeQepoSchema = Schema.Literal('qepo')
  .annotate({ description: '6-hour prediction orbit (ephemeris)' })
  .annotate({ identifier: 'epoTypeQepo' })

export type EpoTypeQepo = Schema.Schema.Type<typeof EpoTypeQepoSchema>

export const EventSourceWithoutStockSchema = Schema.Literals([
  'attach',
  'battery',
  'geofence',
  'humidity',
  'pressure',
  'tamper',
  'temperature',
  'acceleration',
  'dwelling',
  'detention',
  'utilization',
  'online',
  'shipmentSchedule',
])
  .annotate({ description: 'Source of the event.\n' })
  .annotate({ identifier: 'eventSourceWithoutStock' })

export type EventSourceWithoutStock = Schema.Schema.Type<typeof EventSourceWithoutStockSchema>

export const EventTypeDeviceCountSchema = Schema.Number.annotate({
  description: 'Number of devices currently in this event state.\n',
}).annotate({ identifier: 'eventTypeDeviceCount' })

export type EventTypeDeviceCount = Schema.Schema.Type<typeof EventTypeDeviceCountSchema>

export const ExternalCloudInfoSchema = Schema.Struct({})
  .annotate({
    description:
      "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
  })
  .annotate({ identifier: 'externalCloudInfo' })

export type ExternalCloudInfo = Schema.Schema.Type<typeof ExternalCloudInfoSchema>

export const ExternalCloudInfoSchemaSchema = Schema.Array(
  Schema.Struct({
    hidden: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates whether cloud info parameter is hidden.' }),
    ),
    key: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Key of external cloud info parameter.' }),
    label: Schema.String.annotate({ description: 'Label of external cloud info parameter.' }),
  }),
).annotate({ identifier: 'externalCloudInfoSchema' })

export type ExternalCloudInfoSchema = Schema.Schema.Type<typeof ExternalCloudInfoSchemaSchema>

export const ExternalCloudInfoSchemaItemSchema = Schema.Struct({
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether cloud info parameter is hidden.' }),
  ),
  key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Key of external cloud info parameter.' }),
  label: Schema.String.annotate({ description: 'Label of external cloud info parameter.' }),
}).annotate({ identifier: 'externalCloudInfoSchemaItem' })

export type ExternalCloudInfoSchemaItem = Schema.Schema.Type<
  typeof ExternalCloudInfoSchemaItemSchema
>

export const ExternalDeviceSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
      }),
    ),
    externalDeviceId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
    externalDeviceInfo: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Other extra information related to the external device or shipment ID.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['enabled', 'externalDeviceId', 'externalDeviceInfo'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'externalDevice' })

export type ExternalDevice = Schema.Schema.Type<typeof ExternalDeviceSchema>

export const ExternalDeviceDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description:
        'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
    }),
    externalDeviceId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Identifier of the device on the external cloud.' }),
    externalDeviceInfo: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Other extra information related to the external device or shipment ID.',
      }),
    ),
    info: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
      }),
    ),
    localDeviceId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Device id in TC. Either trackingId or shipmentId.' }),
    ),
    provisioning: Schema.Literals(['provisioning', 'provisioned', 'failed']).annotate({
      description:
        'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'enabled',
          'externalDeviceId',
          'externalDeviceInfo',
          'info',
          'localDeviceId',
          'provisioning',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'externalDeviceDetails' })

export type ExternalDeviceDetails = Schema.Schema.Type<typeof ExternalDeviceDetailsSchema>

export const ExternalDeviceIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'Identifier of the device on the external cloud.' })
  .annotate({ identifier: 'externalDeviceId' })

export type ExternalDeviceId = Schema.Schema.Type<typeof ExternalDeviceIdSchema>

export const ExternalDeviceInfoSchema = Schema.Struct({})
  .annotate({
    description: 'Other extra information related to the external device or shipment ID.',
  })
  .annotate({ identifier: 'externalDeviceInfo' })

export type ExternalDeviceInfo = Schema.Schema.Type<typeof ExternalDeviceInfoSchema>

export const ExternalIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'Virtual device external ID, only present when the device is virtual' })
  .annotate({ identifier: 'externalId' })

export type ExternalId = Schema.Schema.Type<typeof ExternalIdSchema>

export const ExternalLocationIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
  .annotate({ description: 'External location id in external cloud' })
  .annotate({ identifier: 'externalLocationId' })

export type ExternalLocationId = Schema.Schema.Type<typeof ExternalLocationIdSchema>

export const FailedSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description: 'The number of devices for which all planned upload operations failed.',
  })
  .annotate({ identifier: 'failed' })

export type Failed = Schema.Schema.Type<typeof FailedSchema>

export const FileNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'The name of the upload file.' })
  .annotate({ identifier: 'fileName' })

export type FileName = Schema.Schema.Type<typeof FileNameSchema>

export const GeofenceCountSchema = Schema.Struct({
  ...Schema.Struct({
    INSIDE_GEOFENCE: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    OUTSIDE_GEOFENCE: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    eventSource: Schema.Literal('geofence'),
  }).fields,
  ...Schema.Struct({
    ruleId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    ),
    total: Schema.Number.annotate({
      description: 'Number of devices associated to the respective rule or rules.',
    }),
  }).fields,
}).annotate({ identifier: 'geofenceCount' })

export type GeofenceCount = Schema.Schema.Type<typeof GeofenceCountSchema>

export const GeofenceIdSchema = Schema.String.check(Schema.isUUID())
  .annotate({ description: 'Geofence ID' })
  .annotate({ identifier: 'geofenceId' })

export type GeofenceId = Schema.Schema.Type<typeof GeofenceIdSchema>

export const GeofenceIdValueSchema = Schema.Struct({
  geofenceId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Geofence ID on which the `value` is calculated\n',
  }),
  value: Schema.Number.annotate({
    description:
      'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
  }),
}).annotate({ identifier: 'geofenceIdValue' })

export type GeofenceIdValue = Schema.Schema.Type<typeof GeofenceIdValueSchema>

export const GeofencesSchema = Schema.Array(
  Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
)
  .check(Schema.isMaxLength(10))
  .annotate({ description: 'Geofence IDs to be associated with the device' })
  .annotate({ identifier: 'geofences' })

export type Geofences = Schema.Schema.Type<typeof GeofencesSchema>

export const GetConnectorExternalDevicesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description:
              'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
          }),
          externalDeviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Identifier of the device on the external cloud.' }),
          externalDeviceInfo: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Other extra information related to the external device or shipment ID.',
            }),
          ),
          info: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
            }),
          ),
          localDeviceId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Device id in TC. Either trackingId or shipmentId.' }),
          ),
          provisioning: Schema.Literals(['provisioning', 'provisioned', 'failed']).annotate({
            description:
              'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'enabled',
              'externalDeviceId',
              'externalDeviceInfo',
              'info',
              'localDeviceId',
              'provisioning',
            ].includes(key),
          ),
        ),
      ),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['count', 'items', 'limit', 'nextPageToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'getConnectorExternalDevicesResponse' })

export type GetConnectorExternalDevicesResponse = Schema.Schema.Type<
  typeof GetConnectorExternalDevicesResponseSchema
>

export const GetConnectorForExternalDeviceResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(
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
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['connectorId'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))
  .annotate({ identifier: 'getConnectorForExternalDeviceResponse' })

export type GetConnectorForExternalDeviceResponse = Schema.Schema.Type<
  typeof GetConnectorForExternalDeviceResponseSchema
>

export const GetMetadataResponseSchema = Schema.Struct({
  completedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time when data upload was completed' }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when data upload was created' }),
  dataId: Schema.String.check(
    Schema.isPattern(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
  ).annotate({ description: 'Large data object identifier' }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'Large data object description' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Large data object name' }),
  ),
  numberOfParts: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of parts' }),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Total size of the data in bytes',
    }),
  ),
  status: Schema.Literals(['preparing', 'pending', 'ongoing', 'completed', 'failed']).annotate({
    description: 'State of the data upload',
  }),
  trackingId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'ID of the device that produced this data' }),
})
  .annotate({
    description: 'Metadata for a large data object',
    jsonSchemaExamples: [
      {
        completedAt: '2021-05-28T12:10:00Z',
        createdAt: '2021-05-28T11:40:00Z',
        dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991',
        description: 'Description for my large data',
        name: 'My large data',
        numberOfParts: 5,
        size: 10000,
        status: 'completed',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
      },
    ],
  })
  .annotate({ identifier: 'getMetadataResponse' })

export type GetMetadataResponse = Schema.Schema.Type<typeof GetMetadataResponseSchema>

export const GetResultsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          connectorId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Identifier of the connector.' }),
          ),
          deviceId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Device ID of a provisioned device' }),
          ),
          deviceSecret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
            }),
          ),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Error code' }),
                  ),
                  details: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Error details' }),
                  ),
                  message: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Error description' }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['code', 'details', 'message'].includes(key)),
                ),
              ),
            ),
          ),
          externalDeviceId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Identifier of the device on the external cloud.' }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'Virtual device external ID, only present when the device is virtual',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'The name of the device. Must be unique within a project.' }),
          ),
          trackingId: Schema.optionalKey(
            Schema.String.check(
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
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'connectorId',
              'deviceId',
              'deviceSecret',
              'errors',
              'externalDeviceId',
              'externalId',
              'name',
              'trackingId',
            ].includes(key),
          ),
        ),
      ),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
    status: Schema.Literals([
      'pending',
      'ongoing',
      'completed',
      'failed',
      'cancelled',
      'acknowledged',
    ]).annotate({ description: 'Status of the bulk upload.' }),
    type: Schema.optionalKey(
      Schema.Literals(['create', 'delete']).annotate({
        description: 'Type of bulk job (either `create` or `delete`)',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'items', 'limit', 'nextPageToken', 'status', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'getResultsResponse' })

export type GetResultsResponse = Schema.Schema.Type<typeof GetResultsResponseSchema>

export const GetShipmentReportResultForMetricResponseSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ids: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              locationId: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ).annotate({ description: 'Location ID' }),
              ),
              segmentId: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ).annotate({ description: 'Segment ID' }),
              ),
              segmentPlanId: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ).annotate({ description: 'Segment plan ID' }),
              ),
              shipmentId: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ).annotate({ description: 'Shipment ID' }),
              ),
              shipmentPlanId: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ).annotate({ description: 'Shipment plan ID' }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'locationId',
                    'segmentId',
                    'segmentPlanId',
                    'shipmentId',
                    'shipmentPlanId',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
            }),
        ),
        statistics: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              avg: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Average value taken over metric values.\n',
                }),
              ),
              val: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Value of a metric.\n' }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['avg', 'val'].includes(key)),
              ),
            )
            .annotate({ description: 'Calculated statistics of the given metric.\n' }),
        ),
        statisticsCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'How many inputs were used to calculate the given metric.\n',
          }),
        ),
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Total number of items',
    }),
  ),
}).annotate({ identifier: 'getShipmentReportResultForMetricResponse' })

export type GetShipmentReportResultForMetricResponse = Schema.Schema.Type<
  typeof GetShipmentReportResultForMetricResponseSchema
>

export const GetShipmentReportStatusResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(
      Schema.Struct({
        code: Schema.Number.check(Schema.isInt()).annotate({ description: 'An HTTP status code' }),
        details: Schema.optionalKey(
          Schema.Unknown.annotate({
            description: 'An optional object containing more information about the error',
          }),
        ),
        error: Schema.String.annotate({ description: 'An HTTP error description' }),
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'An error ID that allows you to trace the error details',
        }),
        message: Schema.optionalKey(
          Schema.String.annotate({ description: 'Descriptive text that explains the error' }),
        ),
      }),
    ),
    status: Schema.Literals(['completed', 'failed', 'ongoing', 'pending']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['error', 'status'].includes(key)),
    ),
  )
  .annotate({ identifier: 'getShipmentReportStatusResponse' })

export type GetShipmentReportStatusResponse = Schema.Schema.Type<
  typeof GetShipmentReportStatusResponseSchema
>

export const GetShipmentReportSummaryResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    completedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When generation of the shipment report was completed.\n' }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When generation of the shipment report was started.\n' }),
    totalLocationCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Count of locations over all segment plans in the shipment report.\n',
    }),
    totalSegmentPlanCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Count of segment plans in the shipments report.\n',
    }),
    totalSegmentsCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Count of segments over all segment plans in the shipment report.\n',
    }),
    totalShipmentPlanCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Count of shipment plans in the shipments report.\n',
    }),
    totalShipmentsCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Count of shipments over all shipment plans in the shipment report.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'completedAt',
          'createdAt',
          'totalLocationCount',
          'totalSegmentPlanCount',
          'totalSegmentsCount',
          'totalShipmentPlanCount',
          'totalShipmentsCount',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'getShipmentReportSummaryResponse' })

export type GetShipmentReportSummaryResponse = Schema.Schema.Type<
  typeof GetShipmentReportSummaryResponseSchema
>

export const GetStatusResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    failed: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of devices for which all planned upload operations failed.',
    }),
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
    partiallySucceeded: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of devices for which some upload operations succeeded.',
    }),
    pending: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of devices that are still waiting upload operations to be done.',
    }),
    progress: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description: 'The percentage of the job that was completed at the time of the request.',
    }),
    status: Schema.Literals([
      'pending',
      'ongoing',
      'completed',
      'failed',
      'cancelled',
      'acknowledged',
    ]).annotate({ description: 'Status of the bulk upload.' }),
    succeeded: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of devices for which all planned upload operations succeeded.',
    }),
    total: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of devices to be uploaded in this job.',
    }),
    type: Schema.optionalKey(
      Schema.Literals(['create', 'delete']).annotate({
        description: 'Type of bulk job (either `create` or `delete`)',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'failed',
          'fileName',
          'partiallySucceeded',
          'pending',
          'progress',
          'status',
          'succeeded',
          'total',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'getStatusResponse' })

export type GetStatusResponse = Schema.Schema.Type<typeof GetStatusResponseSchema>

export const GnssTypeSchema = Schema.Literals(['gps', 'gpsAndGlonass'])
  .annotate({
    description:
      'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
  })
  .annotate({ identifier: 'gnssType' })

export type GnssType = Schema.Schema.Type<typeof GnssTypeSchema>

export const IdsSchema = Schema.StructWithRest(
  Schema.Struct({
    locationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Location ID' }),
    ),
    segmentId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Segment ID' }),
    ),
    segmentPlanId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Segment plan ID' }),
    ),
    shipmentId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Shipment ID' }),
    ),
    shipmentPlanId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Shipment plan ID' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['locationId', 'segmentId', 'segmentPlanId', 'shipmentId', 'shipmentPlanId'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ids' })

export type Ids = Schema.Schema.Type<typeof IdsSchema>

export const IngestSegmentBodySchema = Schema.StructWithRest(
  Schema.Struct({
    calculatedEta: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Estimated time of arrival for the segment' }),
    ),
    calculatedEtd: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Estimated time of departure for the segment' }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the segment' }),
    ),
    destination: Schema.String.check(
      Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Destination location of this segment' }),
    endedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp indicating when the segment ended' }),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Name of the segment' }),
    origin: Schema.String.check(
      Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Origin location of this segment' }),
    providedEta: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'User provided ETA for the segment' }),
    ),
    providedEtd: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'User provided ETD for the segment' }),
    ),
    startedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp indicating when the segment started' }),
    ),
    status: Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
      description: 'Status of the segment',
    }),
    trackingId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'ID of the tracking device that produces data for this segment' }),
    ),
    transportMode: Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
      description: 'Transport mode of the segment',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'calculatedEta',
          'calculatedEtd',
          'description',
          'destination',
          'endedAt',
          'name',
          'origin',
          'providedEta',
          'providedEtd',
          'startedAt',
          'status',
          'trackingId',
          'transportMode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Last known segments for a shipment' })
  .annotate({ identifier: 'ingestSegmentBody' })

export type IngestSegmentBody = Schema.Schema.Type<typeof IngestSegmentBodySchema>

export const IngestShipmentBodySchema = Schema.StructWithRest(
  Schema.Struct({
    segments: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            calculatedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Estimated time of arrival for the segment' }),
            ),
            calculatedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Estimated time of departure for the segment' }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the segment' }),
            ),
            destination: Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Destination location of this segment' }),
            endedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Timestamp indicating when the segment ended' }),
            ),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the segment' }),
            origin: Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Origin location of this segment' }),
            providedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'User provided ETA for the segment' }),
            ),
            providedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'User provided ETD for the segment' }),
            ),
            startedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Timestamp indicating when the segment started' }),
            ),
            status: Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
              description: 'Status of the segment',
            }),
            trackingId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
              description: 'Transport mode of the segment',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'calculatedEta',
                  'calculatedEtd',
                  'description',
                  'destination',
                  'endedAt',
                  'name',
                  'origin',
                  'providedEta',
                  'providedEtd',
                  'startedAt',
                  'status',
                  'trackingId',
                  'transportMode',
                ].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Last known segments for a shipment' }),
      )
        .check(Schema.isMinLength(1), Schema.isMaxLength(20))
        .annotate({
          description: 'Array of objects each defining the origin and destination of the segment',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['segments'].includes(key))),
  )
  .annotate({ description: 'Last known shipment data' })
  .annotate({ identifier: 'ingestShipmentBody' })

export type IngestShipmentBody = Schema.Schema.Type<typeof IngestShipmentBodySchema>

export const JobIdSchema = Schema.String.check(
  Schema.isPattern(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
)
  .annotate({ description: 'Bulk upload job ID' })
  .annotate({ identifier: 'jobId' })

export type JobId = Schema.Schema.Type<typeof JobIdSchema>

export const LicenseInfoResultSchema = Schema.Struct({
  end: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({ description: 'End of returned block from a list. Default 100.' }),
  licenses: Schema.Array(
    Schema.Struct({
      appId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ).annotate({ description: 'A project application id.' }),
      ),
      expired: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'True if a license has expired.' }),
      ),
      expiryDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'A license expiration date.' }),
      ),
      features: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Features supported by the license plan.',
        }),
      ),
      projectDescription: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ).annotate({ description: 'Project description' }),
      ),
      projectHrn: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^hrn:here.*$/)).annotate({
          description: 'Project HRN',
        }),
      ),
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
      projectName: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Project name' }),
      ),
      quota: Schema.optionalKey(
        Schema.Struct({
          provisioning: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of devices that can still be provisioned.',
            }),
          ),
        }),
      ),
      realm: Schema.optionalKey(
        Schema.String.annotate({ description: 'Platform application realm.' }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['evaluation', 'commercial', 'platformApp', 'platform']).annotate({
          description: 'A license type.',
        }),
      ),
    }),
  ).annotate({ description: 'Developer plan licenses for HERE Tracking' }),
  start: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Start of returned block from a list. Default 0.' }),
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Total number of elements that can be received with current query.' }),
}).annotate({ identifier: 'licenseInfoResult' })

export type LicenseInfoResult = Schema.Schema.Type<typeof LicenseInfoResultSchema>

export const ListMetadatasResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.Struct({
        completedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Time when data upload was completed' }),
        ),
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'Time when data upload was created' }),
        dataId: Schema.String.check(
          Schema.isPattern(
            /^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
          ),
        ).annotate({ description: 'Large data object identifier' }),
        description: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({ description: 'Large data object description' }),
        ),
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Large data object name' }),
        ),
        numberOfParts: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of parts',
        }),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'Total size of the data in bytes',
          }),
        ),
        status: Schema.Literals([
          'preparing',
          'pending',
          'ongoing',
          'completed',
          'failed',
        ]).annotate({ description: 'State of the data upload' }),
        trackingId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'ID of the device that produced this data' }),
      }).annotate({
        description: 'Metadata for a large data object',
        jsonSchemaExamples: [
          {
            completedAt: '2021-05-28T12:10:00Z',
            createdAt: '2021-05-28T11:40:00Z',
            dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991',
            description: 'Description for my large data',
            name: 'My large data',
            numberOfParts: 5,
            size: 10000,
            status: 'completed',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
          },
        ],
      }),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['count', 'items', 'limit', 'nextPageToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'listMetadatasResponse' })

export type ListMetadatasResponse = Schema.Schema.Type<typeof ListMetadatasResponseSchema>

export const ListOfPeriodsSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the beginning of the event\n' }),
  trackingId: Schema.String.check(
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
  value: Schema.Number.annotate({ description: 'Duration of the event in seconds' }),
}).annotate({ identifier: 'listOfPeriods' })

export type ListOfPeriods = Schema.Schema.Type<typeof ListOfPeriodsSchema>

export const ListPartsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.Struct({
        md5: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 32, {
              expected: 'a string of 32 characters',
            }),
          ).annotate({ description: 'MD5 digest of the data (hexadecimal representation)' }),
        ),
        partNumber: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).annotate({ description: 'Part number for a large data object' }),
        ),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'Part size in bytes',
          }),
        ),
        status: Schema.optionalKey(
          Schema.Literals(['pending', 'ongoing', 'completed', 'failed']).annotate({
            description: 'State of the data part upload',
          }),
        ),
      }).annotate({
        description: 'Information about uploaded part',
        jsonSchemaExamples: [
          { md5: 'b026324c6904b2a9cb4b88d6d61c81d1', partNumber: 1, size: 1, status: 'completed' },
        ],
      }),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['count', 'items', 'limit', 'nextPageToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'listPartsResponse' })

export type ListPartsResponse = Schema.Schema.Type<typeof ListPartsResponseSchema>

export const ListProjectsJobsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          jobId: Schema.String.check(
            Schema.isPattern(
              /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Bulk upload job ID' }),
          status: Schema.Literals([
            'pending',
            'ongoing',
            'completed',
            'failed',
            'cancelled',
            'acknowledged',
          ]).annotate({ description: 'Status of the bulk upload.' }),
          type: Schema.optionalKey(
            Schema.Literals(['create', 'delete']).annotate({
              description: 'Type of bulk job (either `create` or `delete`)',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['jobId', 'status', 'type'].includes(key)),
        ),
      ),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['count', 'items', 'limit', 'nextPageToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'listProjectsJobsResponse' })

export type ListProjectsJobsResponse = Schema.Schema.Type<typeof ListProjectsJobsResponseSchema>

export const LocalDeviceIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'Device id in TC. Either trackingId or shipmentId.' })
  .annotate({ identifier: 'localDeviceId' })

export type LocalDeviceId = Schema.Schema.Type<typeof LocalDeviceIdSchema>

export const ManagerIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'Identifier of the manager.' })
  .annotate({ identifier: 'managerId' })

export type ManagerId = Schema.Schema.Type<typeof ManagerIdSchema>

export const Md5DigestSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 32, { expected: 'a string of 32 characters' }),
)
  .annotate({ description: 'MD5 digest of the data (hexadecimal representation)' })
  .annotate({ identifier: 'md5Digest' })

export type Md5Digest = Schema.Schema.Type<typeof Md5DigestSchema>

export const MediatekEpoConfigSchema = Schema.Struct({
  epoSlice: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10),
  ).annotate({
    description:
      'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
  }),
  epoType: Schema.Literal('epo').annotate({
    description: '3-30 days prediction orbit (ephemeris)',
  }),
  gnssType: Schema.Literals(['gps', 'gpsAndGlonass']).annotate({
    description:
      'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
  }),
  provider: Schema.Literal('mediatek').annotate({
    description: 'Assistance data provider MediaTek',
  }),
}).annotate({ identifier: 'mediatekEpoConfig' })

export type MediatekEpoConfig = Schema.Schema.Type<typeof MediatekEpoConfigSchema>

export const MediatekQepoConfigSchema = Schema.Struct({
  epoType: Schema.Literal('qepo').annotate({ description: '6-hour prediction orbit (ephemeris)' }),
  gnssType: Schema.Literals(['gps', 'gpsAndGlonass']).annotate({
    description:
      'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
  }),
  provider: Schema.Literal('mediatek').annotate({
    description: 'Assistance data provider MediaTek',
  }),
}).annotate({ identifier: 'mediatekQepoConfig' })

export type MediatekQepoConfig = Schema.Schema.Type<typeof MediatekQepoConfigSchema>

export const MetadataItemSchema = Schema.Struct({
  completedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time when data upload was completed' }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Time when data upload was created' }),
  dataId: Schema.String.check(
    Schema.isPattern(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
  ).annotate({ description: 'Large data object identifier' }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'Large data object description' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Large data object name' }),
  ),
  numberOfParts: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of parts' }),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Total size of the data in bytes',
    }),
  ),
  status: Schema.Literals(['preparing', 'pending', 'ongoing', 'completed', 'failed']).annotate({
    description: 'State of the data upload',
  }),
  trackingId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'ID of the device that produced this data' }),
})
  .annotate({
    description: 'Metadata for a large data object',
    jsonSchemaExamples: [
      {
        completedAt: '2021-05-28T12:10:00Z',
        createdAt: '2021-05-28T11:40:00Z',
        dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991',
        description: 'Description for my large data',
        name: 'My large data',
        numberOfParts: 5,
        size: 10000,
        status: 'completed',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
      },
    ],
  })
  .annotate({ identifier: 'metadataItem' })

export type MetadataItem = Schema.Schema.Type<typeof MetadataItemSchema>

export const MetricSchema = Schema.Literals([
  'shipmentPlanPunctualityAtOrigin',
  'shipmentPlanPunctualityAtDestination',
  'segmentPlanPunctualityAtOrigin',
  'segmentPlanPunctualityAtDestination',
  'shipmentPunctualityAtOrigin',
  'shipmentPunctualityAtDestination',
  'segmentPunctualityAtOrigin',
  'segmentPunctualityAtDestination',
  'locationDwelling',
]).annotate({ identifier: 'metric' })

export type Metric = Schema.Schema.Type<typeof MetricSchema>

export const MetricStatisticsSchema = Schema.StructWithRest(
  Schema.Struct({
    avg: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Average value taken over metric values.\n' }),
    ),
    val: Schema.optionalKey(Schema.Number.annotate({ description: 'Value of a metric.\n' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['avg', 'val'].includes(key))),
  )
  .annotate({ identifier: 'metricStatistics' })

export type MetricStatistics = Schema.Schema.Type<typeof MetricStatisticsSchema>

export const NameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
).annotate({ identifier: 'name' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const NumberOfPartsSchema = Schema.Number.check(Schema.isInt())
  .annotate({ description: 'Number of parts' })
  .annotate({ identifier: 'numberOfParts' })

export type NumberOfParts = Schema.Schema.Type<typeof NumberOfPartsSchema>

export const OriginSchema = Schema.String.check(
  Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
)
  .annotate({ description: 'Origin location of this segment' })
  .annotate({ identifier: 'origin' })

export type Origin = Schema.Schema.Type<typeof OriginSchema>

export const Paginated1000ResponseCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1000),
)
  .annotate({ description: 'Number of items returned in the response' })
  .annotate({ identifier: 'paginated1000ResponseCount' })

export type Paginated1000ResponseCount = Schema.Schema.Type<typeof Paginated1000ResponseCountSchema>

export const Paginated1000ResponseLimitSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(1000),
)
  .annotate({ description: 'Maximum number of items as specified in request' })
  .annotate({ identifier: 'paginated1000ResponseLimit' })

export type Paginated1000ResponseLimit = Schema.Schema.Type<typeof Paginated1000ResponseLimitSchema>

export const PaginatedResponseTotalSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)
  .annotate({ description: 'Total number of items' })
  .annotate({ identifier: 'paginatedResponseTotal' })

export type PaginatedResponseTotal = Schema.Schema.Type<typeof PaginatedResponseTotalSchema>

export const PartItemSchema = Schema.Struct({
  md5: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 32, {
        expected: 'a string of 32 characters',
      }),
    ).annotate({ description: 'MD5 digest of the data (hexadecimal representation)' }),
  ),
  partNumber: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ).annotate({ description: 'Part number for a large data object' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Part size in bytes',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'ongoing', 'completed', 'failed']).annotate({
      description: 'State of the data part upload',
    }),
  ),
})
  .annotate({
    description: 'Information about uploaded part',
    jsonSchemaExamples: [
      { md5: 'b026324c6904b2a9cb4b88d6d61c81d1', partNumber: 1, size: 1, status: 'completed' },
    ],
  })
  .annotate({ identifier: 'partItem' })

export type PartItem = Schema.Schema.Type<typeof PartItemSchema>

export const PartNumberSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(10000),
)
  .annotate({ description: 'Part number for a large data object' })
  .annotate({ identifier: 'partNumber' })

export type PartNumber = Schema.Schema.Type<typeof PartNumberSchema>

export const PartSizeSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
  .annotate({ description: 'Part size in bytes' })
  .annotate({ identifier: 'partSize' })

export type PartSize = Schema.Schema.Type<typeof PartSizeSchema>

export const PartStatusSchema = Schema.Literals(['pending', 'ongoing', 'completed', 'failed'])
  .annotate({ description: 'State of the data part upload' })
  .annotate({ identifier: 'partStatus' })

export type PartStatus = Schema.Schema.Type<typeof PartStatusSchema>

export const PartiallySucceededSchema = Schema.Number.check(Schema.isInt())
  .annotate({ description: 'The number of devices for which some upload operations succeeded.' })
  .annotate({ identifier: 'partiallySucceeded' })

export type PartiallySucceeded = Schema.Schema.Type<typeof PartiallySucceededSchema>

export const PendingSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description: 'The number of devices that are still waiting upload operations to be done.',
  })
  .annotate({ identifier: 'pending' })

export type Pending = Schema.Schema.Type<typeof PendingSchema>

export const PlanFromBodySchema = Schema.StructWithRest(
  Schema.Struct({
    autoStart: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description:
        'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the shipment' }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the shipment' }),
    ),
    ruleIds: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
    ),
    segments: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the segment' }),
          ),
          destination: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Destination location of this segment' }),
          durationS: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Segment duration in seconds.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the segment' }),
          ),
          origin: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Origin location of this segment' }),
          trackingId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'ID of the tracking device that produces data for this segment',
            }),
          ),
          transportMode: Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
            description: 'Transport mode of the segment',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'description',
                'destination',
                'durationS',
                'name',
                'origin',
                'trackingId',
                'transportMode',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          description: 'A segment of a shipment.',
          jsonSchemaExamples: [
            {
              description: 'From factory to port',
              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              durationS: 28800,
              name: 'Truck transport',
              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
        }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(20))
      .annotate({
        description: 'Array of objects each defining the origin and destination of the segment',
      }),
    subShipment: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Flag telling if shipment is a subShipment.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['autoStart', 'description', 'name', 'ruleIds', 'segments', 'subShipment'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        autoStart: true,
        description: 'A shipment consisting of four segments',
        name: 'From Portugal to Panama',
        segments: [
          {
            description: 'From factory to port',
            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            durationS: 10800,
            name: 'Truck transport',
            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
          {
            description: 'From port to another port',
            destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
            durationS: 129600,
            name: 'Marine transport',
            origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
            transportMode: 'sea',
          },
          {
            description: 'From port to storage',
            destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
            durationS: 7200,
            name: 'Truck transport',
            origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
        ],
        subShipment: false,
      },
    ],
  })
  .annotate({ identifier: 'planFromBody' })

export type PlanFromBody = Schema.Schema.Type<typeof PlanFromBodySchema>

export const PlanFromShipmentIdSchema = Schema.StructWithRest(
  Schema.Struct({
    options: Schema.Struct({
      calculateDurationsFrom: Schema.optionalKey(
        Schema.Literals(['actuals', 'providedEstimate', 'calculatedEstimate']).annotate({
          description:
            'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
        }),
      ),
      copyTrackingIds: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
      }),
    }).annotate({ description: 'Optional parameters for plan creation' }),
    shipmentId: Schema.String.check(
      Schema.isPattern(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Shipment ID' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['options', 'shipmentId'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
        shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
      },
    ],
  })
  .annotate({ identifier: 'planFromShipmentId' })

export type PlanFromShipmentId = Schema.Schema.Type<typeof PlanFromShipmentIdSchema>

export const PolygonSchema = Schema.Struct({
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
        description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
      }),
      lng: Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-180),
        Schema.isLessThanOrEqualTo(180),
      ).annotate({
        description: 'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
      }),
    }),
  )
    .check(Schema.isMinLength(3), Schema.isMaxLength(10))
    .annotate({
      description:
        'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
    }),
})
  .annotate({ description: 'An object that defines the area of a polygonal geofence.' })
  .annotate({ identifier: 'polygon' })

export type Polygon = Schema.Schema.Type<typeof PolygonSchema>

export const PostRequestBodySchema = Schema.Struct({
  end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'End date of the report period. The end date should be greater than the start date.',
  }),
  ruleId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Rule ID of a dwelling or detention rule.',
  }),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Start date and time of the report period. When getting reports per interval, this timestamp\ndefines the start of the interval day, week or month.\n\nFor example, to make the report week start on Monday midnight 1st March 2021 in timezone UTC+1:00,\nset the `start` parameter to be `2021-02-28T23:00:00.000Z` (GMT). Now when getting interval reports,\nthe first week would contain data between `2021-02-28T23:00:00.000Z` and `2021-03-07T23:00:00.000Z` (GMT).\n',
  }),
}).annotate({ identifier: 'postRequestBody' })

export type PostRequestBody = Schema.Schema.Type<typeof PostRequestBodySchema>

export const PostResponseBodySchema = Schema.Struct({
  reportId: Schema.String.check(
    Schema.isPattern(/^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'Report ID' }),
}).annotate({ identifier: 'postResponseBody' })

export type PostResponseBody = Schema.Schema.Type<typeof PostResponseBodySchema>

export const ProgressSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
)
  .annotate({
    description: 'The percentage of the job that was completed at the time of the request.',
  })
  .annotate({ identifier: 'progress' })

export type Progress = Schema.Schema.Type<typeof ProgressSchema>

export const ProjectIdsSchema = Schema.Array(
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
)
  .check(Schema.isMinLength(1), Schema.isMaxLength(20), Schema.isUnique())
  .annotate({ description: 'Project id list' })
  .annotate({ identifier: 'projectIds' })

export type ProjectIds = Schema.Schema.Type<typeof ProjectIdsSchema>

export const ProjectTypeSchema = Schema.Literals([
  'indoor',
  'tracking',
  'trackingAzure',
  'lastmile',
])
  .annotate({ description: 'Project type' })
  .annotate({ identifier: 'projectType' })

export type ProjectType = Schema.Schema.Type<typeof ProjectTypeSchema>

export const ProjectTypesSchema = Schema.Array(
  Schema.Literals(['indoor', 'tracking', 'trackingAzure', 'lastmile']).annotate({
    description: 'Project type',
  }),
)
  .check(Schema.isMinLength(1), Schema.isMaxLength(4), Schema.isUnique())
  .annotate({ description: 'Project types array' })
  .annotate({ identifier: 'projectTypes' })

export type ProjectTypes = Schema.Schema.Type<typeof ProjectTypesSchema>

export const ProviderMediatekSchema = Schema.Literal('mediatek')
  .annotate({ description: 'Assistance data provider MediaTek' })
  .annotate({ identifier: 'providerMediatek' })

export type ProviderMediatek = Schema.Schema.Type<typeof ProviderMediatekSchema>

export const ProvisionedAndClaimedDeviceSchema = Schema.StructWithRest(
  Schema.Struct({
    deviceId: Schema.String.annotate({ description: 'A newly created device ID.' }),
    deviceSecret: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      }),
    ),
    trackingId: Schema.optionalKey(
      Schema.String.check(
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
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['deviceId', 'deviceSecret', 'trackingId'].includes(key)),
    ),
  )
  .annotate({
    description: 'A JSON object containing the newly created device credentials',
    jsonSchemaExamples: [
      {
        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
        trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
      },
    ],
  })
  .annotate({ identifier: 'provisionedAndClaimedDevice' })

export type ProvisionedAndClaimedDevice = Schema.Schema.Type<
  typeof ProvisionedAndClaimedDeviceSchema
>

export const ProvisionedDeviceSchema = Schema.StructWithRest(
  Schema.Struct({
    deviceId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'A newly created device ID. A physical device license is a pair of `deviceId` and `deviceSecret` credentials.',
    }),
    deviceSecret: Schema.String.annotate({
      description:
        'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['deviceId', 'deviceSecret'].includes(key)),
    ),
  )
  .annotate({
    description: 'A JSON object containing the newly created device credentials',
    jsonSchemaExamples: [
      {
        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
      },
    ],
  })
  .annotate({ identifier: 'provisionedDevice' })

export type ProvisionedDevice = Schema.Schema.Type<typeof ProvisionedDeviceSchema>

export const ProvisionedDevicesResultsSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Virtual device application ID, only present when the device is virtual',
            }),
          ),
          deviceId: Schema.String.annotate({ description: 'The provisioned device ID' }),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Virtual device external ID, only present when the device is virtual',
            }),
          ),
          timestamp: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['appId', 'deviceId', 'externalId', 'timestamp'].includes(key),
          ),
        ),
      ),
    ),
  }).fields,
})
  .annotate({
    jsonSchemaExamples: [
      {
        count: 2,
        data: [
          { deviceId: 'd34d8c7f-6bd5-496a-adef-7bf2395aa456', timestamp: 1548143359339 },
          {
            appId: 'jJHUjhytyGJHJFtftgHG',
            deviceId: 'VRDE-40e87f34-59b9-4bd9-827f-f8ff5a8210e8',
            externalId: 'my-device-1',
            timestamp: 1548143359340,
          },
        ],
        pageToken: '027ffffea253d79fc',
      },
    ],
  })
  .annotate({ identifier: 'provisionedDevicesResults' })

export type ProvisionedDevicesResults = Schema.Schema.Type<typeof ProvisionedDevicesResultsSchema>

export const RangeCountSchema = Schema.Struct({
  ...Schema.Struct({
    ABOVE_RANGE: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    BELOW_RANGE: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    IN_RANGE: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    eventSource: Schema.Literals(['battery', 'humidity', 'pressure', 'temperature']),
  }).fields,
  ...Schema.Struct({
    ruleId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    ),
    total: Schema.Number.annotate({
      description: 'Number of devices associated to the respective rule or rules.',
    }),
  }).fields,
}).annotate({ identifier: 'rangeCount' })

export type RangeCount = Schema.Schema.Type<typeof RangeCountSchema>

export const RegisterRequestBodyV3Schema = Schema.Struct({
  channelType: Schema.Literals(['webhook', 'email', 'browserPull']).annotate({
    description: 'The type of notification channel.',
  }),
  eventSource: Schema.optionalKey(
    Schema.Literals([
      'attach',
      'battery',
      'geofence',
      'humidity',
      'pressure',
      'tamper',
      'temperature',
      'acceleration',
      'dwelling',
      'stock',
      'detention',
      'utilization',
      'online',
      'shipmentSchedule',
    ]).annotate({ description: 'The event source rule type.\n' }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
      'BELOW_RANGE',
      'IN_RANGE',
      'ABOVE_RANGE',
      'FALSE_TO_TRUE',
      'TRUE_TO_FALSE',
      'EVENT',
      'INSIDE_GEOFENCE',
      'OUTSIDE_GEOFENCE',
      'OVERSTOCK',
      'NORMAL_VOLUME',
      'UNDERSTOCK',
      'DWELLING_STARTED',
      'DWELLING_ENDED',
      'DETENTION_STARTED',
      'DETENTION_ENDED',
      'UTILIZED',
      'UNUTILIZED',
      'SHIPMENT_EARLY',
      'SHIPMENT_ON_TIME',
      'SHIPMENT_DELAYED',
    ]).annotate({
      description:
        'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
    }),
  ),
  initialState: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
    }),
  ),
  ruleId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A webhook URL that will receive notifications POST requests.\n',
    }),
  ),
}).annotate({ identifier: 'registerRequestBodyV3' })

export type RegisterRequestBodyV3 = Schema.Schema.Type<typeof RegisterRequestBodyV3Schema>

export const RegisterResponseBodyV3Schema = Schema.Struct({
  registration: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        channelId: Schema.String.check(Schema.isUUID()).annotate({ description: 'channel ID\n' }),
        channelType: Schema.Literal('webhook'),
        eventSource: Schema.optionalKey(
          Schema.Literals([
            'attach',
            'battery',
            'geofence',
            'humidity',
            'pressure',
            'tamper',
            'temperature',
            'acceleration',
            'dwelling',
            'stock',
            'detention',
            'utilization',
            'online',
            'shipmentSchedule',
          ]).annotate({ description: 'The event source rule type.\n' }),
        ),
        eventType: Schema.optionalKey(
          Schema.Literals([
            'BELOW_RANGE',
            'IN_RANGE',
            'ABOVE_RANGE',
            'FALSE_TO_TRUE',
            'TRUE_TO_FALSE',
            'EVENT',
            'INSIDE_GEOFENCE',
            'OUTSIDE_GEOFENCE',
            'OVERSTOCK',
            'NORMAL_VOLUME',
            'UNDERSTOCK',
            'DWELLING_STARTED',
            'DWELLING_ENDED',
            'DETENTION_STARTED',
            'DETENTION_ENDED',
            'UTILIZED',
            'UNUTILIZED',
            'SHIPMENT_EARLY',
            'SHIPMENT_ON_TIME',
            'SHIPMENT_DELAYED',
          ]).annotate({
            description:
              'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
          }),
        ),
        initialState: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
          }),
        ),
        ruleId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        ),
        url: Schema.String.annotate({
          description: 'A URL for webhook notifications capable of receiving POST requests.\n',
        }),
      }),
      Schema.Struct({
        channelId: Schema.String.check(Schema.isUUID()).annotate({ description: 'channel ID\n' }),
        channelType: Schema.Literal('email'),
        emailBounce: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
          }),
        ),
        eventSource: Schema.optionalKey(
          Schema.Literals([
            'attach',
            'battery',
            'geofence',
            'humidity',
            'pressure',
            'tamper',
            'temperature',
            'acceleration',
            'dwelling',
            'stock',
            'detention',
            'utilization',
            'online',
            'shipmentSchedule',
          ]).annotate({ description: 'The event source rule type.\n' }),
        ),
        eventType: Schema.optionalKey(
          Schema.Literals([
            'BELOW_RANGE',
            'IN_RANGE',
            'ABOVE_RANGE',
            'FALSE_TO_TRUE',
            'TRUE_TO_FALSE',
            'EVENT',
            'INSIDE_GEOFENCE',
            'OUTSIDE_GEOFENCE',
            'OVERSTOCK',
            'NORMAL_VOLUME',
            'UNDERSTOCK',
            'DWELLING_STARTED',
            'DWELLING_ENDED',
            'DETENTION_STARTED',
            'DETENTION_ENDED',
            'UTILIZED',
            'UNUTILIZED',
            'SHIPMENT_EARLY',
            'SHIPMENT_ON_TIME',
            'SHIPMENT_DELAYED',
          ]).annotate({
            description:
              'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
          }),
        ),
        initialState: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
          }),
        ),
        ruleId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        ),
        userId: Schema.String.check(
          Schema.isPattern(
            /^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
          ),
        ).annotate({ description: 'User Id.\n' }),
      }),
      Schema.Struct({
        channelId: Schema.String.check(Schema.isUUID()).annotate({ description: 'channel ID\n' }),
        channelType: Schema.Literal('browserPull'),
        eventSource: Schema.optionalKey(
          Schema.Literals([
            'attach',
            'battery',
            'geofence',
            'humidity',
            'pressure',
            'tamper',
            'temperature',
            'acceleration',
            'dwelling',
            'stock',
            'detention',
            'utilization',
            'online',
            'shipmentSchedule',
          ]).annotate({ description: 'The event source rule type.\n' }),
        ),
        eventType: Schema.optionalKey(
          Schema.Literals([
            'BELOW_RANGE',
            'IN_RANGE',
            'ABOVE_RANGE',
            'FALSE_TO_TRUE',
            'TRUE_TO_FALSE',
            'EVENT',
            'INSIDE_GEOFENCE',
            'OUTSIDE_GEOFENCE',
            'OVERSTOCK',
            'NORMAL_VOLUME',
            'UNDERSTOCK',
            'DWELLING_STARTED',
            'DWELLING_ENDED',
            'DETENTION_STARTED',
            'DETENTION_ENDED',
            'UTILIZED',
            'UNUTILIZED',
            'SHIPMENT_EARLY',
            'SHIPMENT_ON_TIME',
            'SHIPMENT_DELAYED',
          ]).annotate({
            description:
              'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
          }),
        ),
        initialState: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
          }),
        ),
        ruleId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        ),
        userId: Schema.String.check(
          Schema.isPattern(
            /^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
          ),
        ).annotate({ description: 'User Id.\n' }),
      }),
    ]),
  ),
}).annotate({ identifier: 'registerResponseBodyV3' })

export type RegisterResponseBodyV3 = Schema.Schema.Type<typeof RegisterResponseBodyV3Schema>

export const RegistrationInfoSchema = Schema.Union([
  Schema.Struct({
    channelId: Schema.String.check(Schema.isUUID()).annotate({ description: 'channel ID\n' }),
    channelType: Schema.Literal('webhook'),
    eventSource: Schema.optionalKey(
      Schema.Literals([
        'attach',
        'battery',
        'geofence',
        'humidity',
        'pressure',
        'tamper',
        'temperature',
        'acceleration',
        'dwelling',
        'stock',
        'detention',
        'utilization',
        'online',
        'shipmentSchedule',
      ]).annotate({ description: 'The event source rule type.\n' }),
    ),
    eventType: Schema.optionalKey(
      Schema.Literals([
        'BELOW_RANGE',
        'IN_RANGE',
        'ABOVE_RANGE',
        'FALSE_TO_TRUE',
        'TRUE_TO_FALSE',
        'EVENT',
        'INSIDE_GEOFENCE',
        'OUTSIDE_GEOFENCE',
        'OVERSTOCK',
        'NORMAL_VOLUME',
        'UNDERSTOCK',
        'DWELLING_STARTED',
        'DWELLING_ENDED',
        'DETENTION_STARTED',
        'DETENTION_ENDED',
        'UTILIZED',
        'UNUTILIZED',
        'SHIPMENT_EARLY',
        'SHIPMENT_ON_TIME',
        'SHIPMENT_DELAYED',
      ]).annotate({
        description:
          'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
      }),
    ),
    initialState: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
      }),
    ),
    ruleId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    ),
    url: Schema.String.annotate({
      description: 'A URL for webhook notifications capable of receiving POST requests.\n',
    }),
  }),
  Schema.Struct({
    channelId: Schema.String.check(Schema.isUUID()).annotate({ description: 'channel ID\n' }),
    channelType: Schema.Literal('email'),
    emailBounce: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
      }),
    ),
    eventSource: Schema.optionalKey(
      Schema.Literals([
        'attach',
        'battery',
        'geofence',
        'humidity',
        'pressure',
        'tamper',
        'temperature',
        'acceleration',
        'dwelling',
        'stock',
        'detention',
        'utilization',
        'online',
        'shipmentSchedule',
      ]).annotate({ description: 'The event source rule type.\n' }),
    ),
    eventType: Schema.optionalKey(
      Schema.Literals([
        'BELOW_RANGE',
        'IN_RANGE',
        'ABOVE_RANGE',
        'FALSE_TO_TRUE',
        'TRUE_TO_FALSE',
        'EVENT',
        'INSIDE_GEOFENCE',
        'OUTSIDE_GEOFENCE',
        'OVERSTOCK',
        'NORMAL_VOLUME',
        'UNDERSTOCK',
        'DWELLING_STARTED',
        'DWELLING_ENDED',
        'DETENTION_STARTED',
        'DETENTION_ENDED',
        'UTILIZED',
        'UNUTILIZED',
        'SHIPMENT_EARLY',
        'SHIPMENT_ON_TIME',
        'SHIPMENT_DELAYED',
      ]).annotate({
        description:
          'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
      }),
    ),
    initialState: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
      }),
    ),
    ruleId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    ),
    userId: Schema.String.check(
      Schema.isPattern(
        /^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    ).annotate({ description: 'User Id.\n' }),
  }),
  Schema.Struct({
    channelId: Schema.String.check(Schema.isUUID()).annotate({ description: 'channel ID\n' }),
    channelType: Schema.Literal('browserPull'),
    eventSource: Schema.optionalKey(
      Schema.Literals([
        'attach',
        'battery',
        'geofence',
        'humidity',
        'pressure',
        'tamper',
        'temperature',
        'acceleration',
        'dwelling',
        'stock',
        'detention',
        'utilization',
        'online',
        'shipmentSchedule',
      ]).annotate({ description: 'The event source rule type.\n' }),
    ),
    eventType: Schema.optionalKey(
      Schema.Literals([
        'BELOW_RANGE',
        'IN_RANGE',
        'ABOVE_RANGE',
        'FALSE_TO_TRUE',
        'TRUE_TO_FALSE',
        'EVENT',
        'INSIDE_GEOFENCE',
        'OUTSIDE_GEOFENCE',
        'OVERSTOCK',
        'NORMAL_VOLUME',
        'UNDERSTOCK',
        'DWELLING_STARTED',
        'DWELLING_ENDED',
        'DETENTION_STARTED',
        'DETENTION_ENDED',
        'UTILIZED',
        'UNUTILIZED',
        'SHIPMENT_EARLY',
        'SHIPMENT_ON_TIME',
        'SHIPMENT_DELAYED',
      ]).annotate({
        description:
          'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
      }),
    ),
    initialState: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
      }),
    ),
    ruleId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    ),
    userId: Schema.String.check(
      Schema.isPattern(
        /^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    ).annotate({ description: 'User Id.\n' }),
  }),
]).annotate({ identifier: 'registrationInfo' })

export type RegistrationInfo = Schema.Schema.Type<typeof RegistrationInfoSchema>

export const RemoveExternalDeviceBatchSchema = Schema.Struct({
  externalDeviceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Identifier of the device on the external cloud.' }),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  ),
}).annotate({ identifier: 'removeExternalDeviceBatch' })

export type RemoveExternalDeviceBatch = Schema.Schema.Type<typeof RemoveExternalDeviceBatchSchema>

export const RemoveFromConnectorOnlySchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)
  .annotate({
    description:
      'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
  })
  .annotate({ identifier: 'removeFromConnectorOnly' })

export type RemoveFromConnectorOnly = Schema.Schema.Type<typeof RemoveFromConnectorOnlySchema>

export const ReportIdSchema = Schema.String.check(
  Schema.isPattern(/^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'Report ID' })
  .annotate({ identifier: 'reportId' })

export type ReportId = Schema.Schema.Type<typeof ReportIdSchema>

export const ReportItemsSchema = Schema.Union([
  Schema.Struct({
    timestamp: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the beginning of the interval\n' }),
    value: Schema.Number.annotate({
      description:
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
    }),
  }),
  Schema.Struct({
    trackingId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Tracking ID on which the `value` is calculated\n' }),
    value: Schema.Number.annotate({
      description:
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
    }),
  }),
  Schema.Struct({
    geofenceId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Geofence ID on which the `value` is calculated\n',
    }),
    value: Schema.Number.annotate({
      description:
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
    }),
  }),
  Schema.Struct({
    timestamp: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the beginning of the event\n' }),
    trackingId: Schema.String.check(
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
    value: Schema.Number.annotate({ description: 'Duration of the event in seconds' }),
  }),
]).annotate({ identifier: 'reportItems' })

export type ReportItems = Schema.Schema.Type<typeof ReportItemsSchema>

export const RequestBodyProjectFeaturesSchema = Schema.Union([
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'Object describing project features' }),
    ),
  }),
  Schema.Struct({
    indoorPositioning: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Flag telling if indoor positioning is enabled. Can be updated only by a HITA user.',
      }),
    ),
  }),
]).annotate({ identifier: 'requestBodyProjectFeatures' })

export type RequestBodyProjectFeatures = Schema.Schema.Type<typeof RequestBodyProjectFeaturesSchema>

export const RequestBodyResourcesSchema = Schema.StructWithRest(
  Schema.Struct({
    filters: Schema.Array(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({ key: Schema.Literals(['onlyShipments', 'onlyShipmentPlans']) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['key'].includes(key))),
        ),
        Schema.StructWithRest(
          Schema.Struct({
            key: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'aliasType|labelKey' }),
            storage: Schema.Literals(['aliases', 'labels']),
            value: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'value with wildcards' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['key', 'storage', 'value'].includes(key)),
          ),
        ),
      ]),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['filters'].includes(key))))
  .annotate({ identifier: 'requestBodyResources' })

export type RequestBodyResources = Schema.Schema.Type<typeof RequestBodyResourcesSchema>

export const RequestLoginSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The email address of the user' }),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The password of the user' }),
  realm: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'A case-insensitive requested realm ID' }),
  ),
})
  .annotate({
    description:
      "An object containing user's email address, password and (optionally) requested realm ID.",
  })
  .annotate({ identifier: 'requestLogin' })

export type RequestLogin = Schema.Schema.Type<typeof RequestLoginSchema>

export const RequestRefreshSchema = Schema.Struct({
  accessToken: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The access token obtained in a previous login' }),
  refreshToken: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The refresh token obtained in a previous login' }),
})
  .annotate({ description: 'An object containing an accessToken and a refreshToken' })
  .annotate({ identifier: 'requestRefresh' })

export type RequestRefresh = Schema.Schema.Type<typeof RequestRefreshSchema>

export const RequestRetrieveBatchSchema = Schema.Array(
  Schema.String.check(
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
)
  .check(Schema.isMinLength(1), Schema.isMaxLength(100))
  .annotate({
    description: 'An array of trackingIds of devices',
    jsonSchemaExamples: [
      ['HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6', 'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85'],
    ],
  })
  .annotate({ identifier: 'requestRetrieveBatch' })

export type RequestRetrieveBatch = Schema.Schema.Type<typeof RequestRetrieveBatchSchema>

export const RequestTokenExchangeSchema = Schema.Struct({
  accessToken: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'HERE Account user access token, obtained from login endpoint.' }),
  scope: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
  }),
})
  .annotate({
    description: 'An object containing user access token and requested scope of the access token.',
    jsonSchemaExamples: [
      {
        accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
        scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
      },
    ],
  })
  .annotate({ identifier: 'requestTokenExchange' })

export type RequestTokenExchange = Schema.Schema.Type<typeof RequestTokenExchangeSchema>

export const ResourceIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({
    description: 'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
  })
  .annotate({ identifier: 'resourceId' })

export type ResourceId = Schema.Schema.Type<typeof ResourceIdSchema>

export const ResourceTypeSchema = Schema.Literals([
  'device',
  'geofence',
  'location',
  'rule',
  'sensorRule',
  'shipment',
])
  .annotate({ description: 'The resource type, for example "device", "geofence".' })
  .annotate({ identifier: 'resourceType' })

export type ResourceType = Schema.Schema.Type<typeof ResourceTypeSchema>

export const ResponseAliasesSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
      }),
    ),
  }).fields,
})
  .annotate({
    jsonSchemaExamples: [
      {
        data: {
          cargoId: ['123-456'],
          engines: ['de7a0e9a-2e86-11e8-b20f-6c400892e894', 'dfee3968-2e86-11e8-b4e0-6c400892e894'],
        },
      },
    ],
  })
  .annotate({ identifier: 'responseAliases' })

export type ResponseAliases = Schema.Schema.Type<typeof ResponseAliasesSchema>

export const ResponseAllAliasesSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          aliases: Schema.Struct({}).annotate({
            description:
              'A map of key-value pairs where the key is the type of the alias\nand the value is an array of externalIds.\n',
          }),
          trackingId: Schema.String,
        }),
      ),
    ),
  }).fields,
})
  .annotate({
    jsonSchemaExamples: [
      {
        data: [
          {
            aliases: {
              cargoId: ['123-456'],
              engines: [
                'de7a0e9a-2e86-11e8-b20f-6c400892e894',
                'dfee3968-2e86-11e8-b4e0-6c400892e894',
              ],
            },
            trackingId: 'HERE-c47c0d1d-89fd-4961-b341-3eb109f58d19',
          },
          {
            aliases: { engines: ['5219bfc6-9779-4901-922a-e53a7c01037e'] },
            trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'responseAllAliases' })

export type ResponseAllAliases = Schema.Schema.Type<typeof ResponseAllAliasesSchema>

export const ResponseAllLocationsSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Struct({
              city: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'City' }),
              ),
              country: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'Country' }),
              ),
              postalCode: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 10, {
                    expected: 'a string of at most 10 characters',
                  }),
                ).annotate({ description: 'Postal code' }),
              ),
              state: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'State' }),
              ),
              street: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'Street address' }),
              ),
            }).annotate({ description: 'Location address.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the location.' }),
          ),
          externalLocationId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'External location id in external cloud' }),
          ),
          geofenceId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
            }),
          ),
          location: Schema.optionalKey(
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
            }).annotate({ description: 'Location coordinates.' }),
          ),
          locationId: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Location ID' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the location.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'address',
                'description',
                'externalLocationId',
                'geofenceId',
                'location',
                'locationId',
                'name',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          description: 'Location object body.',
          jsonSchemaExamples: [
            {
              description: 'Rostock Port Hafenbecken C',
              geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
              location: { lat: 54.155147, lng: 12.12204 },
              locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
              name: 'Rostock Port',
            },
          ],
        }),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
    total: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total number of locations for query',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'items', 'limit', 'nextPageToken', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'responseAllLocations' })

export type ResponseAllLocations = Schema.Schema.Type<typeof ResponseAllLocationsSchema>

export const ResponseAllShadowsV4Schema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.Struct({
        appId: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ).annotate({
            description: 'Virtual device application ID, only present when the device is virtual',
          }),
        ),
        externalId: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description: 'Virtual device external ID, only present when the device is virtual',
          }),
        ),
        shadow: Schema.Struct({
          desired: Schema.Struct({
            payload: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
              }),
            ),
            system: Schema.Struct({
              detectOutliers: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets outlier detection on or off',
                }),
              ),
              disableTracking: Schema.optionalKey(
                Schema.Struct({
                  periods: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        begin: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                          }),
                        ),
                        end: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                          }),
                        ),
                      }),
                    )
                      .check(Schema.isMinLength(0), Schema.isMaxLength(1))
                      .annotate({
                        description:
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                      }),
                  ),
                  position: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
                          'bt',
                          'country',
                          'gsm',
                          'wcdma',
                          'tdscdma',
                          'lte',
                          'cdma',
                          'wlan',
                          'gps',
                        ]).annotate({
                          description:
                            'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define position methods to be disabled' }),
                  ),
                  sensors: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
                          'accelerationG',
                          'deviceIsAttached',
                          'deviceIsStationary',
                          'batteryIsCharging',
                          'batteryLevel',
                          'pressureHpa',
                          'relativeHumidity',
                          'deviceIsTampered',
                          'temperatureC',
                          'tiltDegree',
                        ]).annotate({
                          description:
                            'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define sensors to be disabled' }),
                  ),
                }).annotate({
                  description:
                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                }),
              ),
              lastModifiedGeofenceTimestamp: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
              }),
              rate: Schema.optionalKey(
                Schema.Struct({
                  distanceM: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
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
                }).annotate({
                  description:
                    'This can be used to specify the rates at which the device performs certain tasks.',
                }),
              ),
              sensorAlarmConfig: Schema.Struct({
                alertAccelerationGMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for acceleration in g-forces.',
                  }),
                ),
                alertAccelerationGMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for acceleration in g-forces.',
                  }),
                ),
                alertBatteryLevelPMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for battery level percentage.',
                  }),
                ),
                alertBatteryLevelPMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for battery level percentage.',
                  }),
                ),
                alertPressureHpaMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for pressure in hectopascals.',
                  }),
                ),
                alertPressureHpaMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for pressure in hectopascals.',
                  }),
                ),
                alertRelativeHumidityMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for relative humidity percentage.',
                  }),
                ),
                alertRelativeHumidityMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for relative humidity percentage.',
                  }),
                ),
                alertTemperatureCMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTemperatureCMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTiltDegreeMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for tilt in degrees.',
                  }),
                ),
                alertTiltDegreeMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for tilt in degrees.',
                  }),
                ),
                isAttachAlertEnabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'True if attach sensor alert in device is enabled.' }),
                isTamperAlertEnabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'True if tamper sensor alert in device is enabled.' }),
              }).annotate({ description: 'The device sensors alarm configuration.\n' }),
              sensorLoggingConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      samplingFrequency: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        }),
                      ),
                      type: Schema.Literals([
                        'acceleration',
                        'pressure',
                        'temperature',
                        'humidity',
                        'gnss',
                      ]).annotate({ description: 'Type of single sensor logging configuration' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['samplingFrequency', 'type'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
                  .annotate({
                    description: 'An array of objects that holds sensor logging configurations',
                  }),
              ),
              sensorLoggingEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Flag that sets sensor logging on or off' }),
              ),
              stateVersion: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
              ).annotate({
                description:
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              }),
              syncGeofences: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets efficient geofencing on or off',
                }),
              ),
              wlanConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      password: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 8, {
                            expected: 'a string of at least 8 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 63, {
                            expected: 'a string of at most 63 characters',
                          }),
                        ).annotate({
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        }),
                      ),
                      securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                        description: 'Selected security mode',
                      }),
                      ssid: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 32, {
                          expected: 'a string of at most 32 characters',
                        }),
                      ).annotate({
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                      ssidIsHidden: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Flag that informs if SSID is hidden',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of objects that holds wlan configurations' }),
              ),
              wlanConnectivityEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets wlan connectivity on or off',
                }),
              ),
            }).annotate({ description: 'Contains device configuration settings.\n' }),
            timestamp: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The time of the last update to the desired shadow.\n' }),
            ),
          }).annotate({ description: 'The desired shadow of the device.\n' }),
          reported: Schema.Struct({
            payload: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
              }),
            ),
            position: Schema.optionalKey(
              Schema.Struct({
                accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                }),
                alt: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                  }),
                ),
                altaccuracy: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                  }),
                ),
                confidence: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(50),
                    Schema.isLessThanOrEqualTo(95),
                  ).annotate({
                    description:
                      'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                  }),
                ),
                floor: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.String.annotate({ description: 'The building id' }),
                    level: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-999),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'The floor in the building in integer format' }),
                    name: Schema.String.annotate({ description: 'The building name' }),
                  }).annotate({ description: 'The building where the measurements were taken' }),
                ),
                heading: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(359),
                  ).annotate({
                    description:
                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                  }),
                ),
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
                satellitecount: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(50),
                  ).annotate({
                    description:
                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                  }),
                ),
                speed: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                  }),
                ),
                timestamp: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Timestamp of the position' }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                  }),
                ),
                wlancount: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(254),
                  ).annotate({
                    description:
                      "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                  }),
                ),
              }).annotate({ description: 'The device location' }),
            ),
            system: Schema.optionalKey(
              Schema.Struct({
                client: Schema.optionalKey(
                  Schema.Struct({
                    accelerometerSensorRange: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(-1000),
                          Schema.isLessThanOrEqualTo(1000),
                        ),
                      )
                        .check(Schema.isMaxLength(5))
                        .annotate({
                          description:
                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                        }),
                    ),
                    diagnosticscode: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Device diagnostics code.' }),
                    ),
                    diskquota: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description: 'Available disk quota in kilobytes.',
                      }),
                    ),
                    firmware: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 150, {
                          expected: 'a string of at most 150 characters',
                        }),
                      ).annotate({ description: 'Device firmware version information' }),
                    ),
                    hasAccelerometerSensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if a device has a sensor to measure acceleration.',
                      }),
                    ),
                    hasAttachSensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                      }),
                    ),
                    hasHumiditySensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if a device has a sensor to measure humidity.',
                      }),
                    ),
                    hasNoBattery: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'False if a device has a battery.' }),
                    ),
                    hasPressureSensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if a device has a sensor to measure pressure.',
                      }),
                    ),
                    hasTamperSensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'True if a device has a sensor to detect if device is disassembled.',
                      }),
                    ),
                    hasTemperatureSensor: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if a device has a sensor to measure temperature.',
                      }),
                    ),
                    homenetwork: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          mcc: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(200),
                              Schema.isLessThanOrEqualTo(999),
                            ).annotate({ description: 'Mobile Country Code' }),
                          ),
                          mnc: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(999),
                            ).annotate({ description: 'Mobile Network Code' }),
                          ),
                          nid: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(65535),
                            ).annotate({ description: 'Network Id, NID' }),
                          ),
                          sid: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1),
                              Schema.isLessThanOrEqualTo(32767),
                            ).annotate({ description: 'System Id, SID' }),
                          ),
                        }).annotate({
                          description:
                            'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                        }),
                      )
                        .check(Schema.isMaxLength(2))
                        .annotate({
                          description:
                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                        }),
                    ),
                    manufacturer: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 2, {
                          expected: 'a string of at least 2 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ description: 'Manufacturer of the device (hardware)' }),
                    ),
                    model: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ description: 'Model of the device (hardware)' }),
                    ),
                    modules: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          firmwareVersion: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 3, {
                                expected: 'a string of at least 3 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 60, {
                                expected: 'a string of at most 60 characters',
                              }),
                            ).annotate({ description: 'Installed firmware version' }),
                          ),
                          manufacturer: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 2, {
                                expected: 'a string of at least 2 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({ description: 'Manufacturer name' }),
                          ),
                          model: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({ description: 'Model or chip name' }),
                          ),
                        }).annotate({ description: 'Software information of an updateable chip.' }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({ description: 'Software information of all updateable chips.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description: 'Name of the client software accessing the HERE API',
                      }),
                    ),
                    platform: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description:
                          'Software platform information of the device, for example operating system name and version.',
                      }),
                    ),
                    version: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 60, {
                          expected: 'a string of at most 60 characters',
                        }),
                      ).annotate({
                        description:
                          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                      }),
                    ),
                  }).annotate({
                    description: 'Information about the client device.\n',
                    jsonSchemaExamples: [
                      {
                        accelerometerSensorRange: [2],
                        diagnosticscode: 0,
                        diskquota: 256,
                        firmware: 'heroltexx...',
                        hasAccelerometerSensor: true,
                        hasAttachSensor: true,
                        hasHumiditySensor: true,
                        hasNoBattery: false,
                        hasPressureSensor: true,
                        hasTamperSensor: true,
                        hasTemperatureSensor: true,
                        homenetwork: [],
                        manufacturer: 'Samsung',
                        model: 'SM-G930F',
                        name: 'HERE Tracker',
                        platform: 'Android',
                        version: '1.6.1',
                      },
                    ],
                  }),
                ),
                computed: Schema.optionalKey(
                  Schema.Struct({
                    lastMovedTimestamp: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                      }),
                    ),
                    moving: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                      }),
                    ),
                    online: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                      }),
                    ),
                    outlier: Schema.optionalKey(
                      Schema.Struct({
                        correctedPosition: Schema.optionalKey(
                          Schema.Struct({
                            accuracy: Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(0),
                            ).annotate({
                              description:
                                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                            }),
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
                            timestamp: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Timestamp for the corrected position' }),
                            ),
                          }).annotate({
                            description: 'HERE Tracking estimate of more correct position.',
                          }),
                        ),
                        reason: Schema.String.annotate({
                          description: 'Reason why position was considered to be an outlier.',
                        }),
                      }).annotate({
                        description:
                          'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                      }),
                    ),
                  }).annotate({
                    description: 'Values computed by HERE Tracking based on other data available.',
                  }),
                ),
                iccid: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 18, {
                      expected: 'a string of at least 18 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 22, {
                      expected: 'a string of at most 22 characters',
                    }),
                  ).annotate({
                    description: 'SIM card integrated circuit card identifier (ICCID)',
                  }),
                ),
                imsi: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
                    description: "The IMSI of the device's SIM card.\n",
                    jsonSchemaExamples: ['123456789012345'],
                  }),
                ),
                mode: Schema.optionalKey(
                  Schema.Literals(['unknown', 'normal', 'flight', 'transport', 'sleep']).annotate({
                    description:
                      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                  }),
                ),
                phoneNumber: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
                    description:
                      'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                    jsonSchemaExamples: ['+491234567890'],
                  }),
                ),
                reportedSensorData: Schema.optionalKey(
                  Schema.Struct({
                    accelerationG: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-100),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({ description: 'A g-force value of acceleration.' }),
                    ),
                    batteryIsCharging: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if device battery is charging.',
                      }),
                    ),
                    batteryLevel: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({ description: 'A value of percentage battery level.' }),
                    ),
                    deviceIsAttached: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if device is attached to an object.',
                      }),
                    ),
                    deviceIsStationary: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: "True if device hasn't detected movement.",
                      }),
                    ),
                    deviceIsTampered: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'True if device is tampered.' }),
                    ),
                    pressureHpa: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(300),
                        Schema.isLessThanOrEqualTo(1500),
                      ).annotate({ description: 'A value of pressure in hectopascal.' }),
                    ),
                    relativeHumidity: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({ description: 'A value of relative humidity in percent.' }),
                    ),
                    temperatureC: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-70),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({ description: 'A value of temperature in celcius.' }),
                    ),
                    tiltDegree: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'A value of tilt in degrees.' }),
                    ),
                  }).annotate({
                    description: 'The last known device sensor data reported by the device.\n',
                  }),
                ),
                stateVersion: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                  }),
                ),
              }).annotate({
                description:
                  'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
              }),
            ),
            timestamp: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'This describes when the reported measurements were taken.\n',
              }),
            ),
          }).annotate({
            description:
              'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
          }),
        }),
        trackingId: Schema.optionalKey(
          Schema.String.check(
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
        ),
      }),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['count', 'items', 'limit', 'nextPageToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'responseAllShadowsV4' })

export type ResponseAllShadowsV4 = Schema.Schema.Type<typeof ResponseAllShadowsV4Schema>

export const ResponseAllShipmentPlansSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          autoStart: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
            {
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            },
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Timestamp indicating when the shipment plan has been created',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the shipment' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the shipment' }),
          ),
          ruleIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
          ),
          segments: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1000, {
                      expected: 'a string of at most 1000 characters',
                    }),
                  ).annotate({ description: 'Description of the segment' }),
                ),
                destination: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Destination location of this segment' }),
                ),
                durationS: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description: 'Segment duration in seconds.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Name of the segment' }),
                ),
                origin: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Origin location of this segment' }),
                ),
                segmentPlanId: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Segment plan ID' }),
                ),
                trackingId: Schema.optionalKey(
                  Schema.String.check(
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
                ),
                transportMode: Schema.optionalKey(
                  Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
                    description: 'Transport mode of the segment',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'description',
                      'destination',
                      'durationS',
                      'name',
                      'origin',
                      'segmentPlanId',
                      'trackingId',
                      'transportMode',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description: 'Segment plan details',
                jsonSchemaExamples: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    durationS: 28800,
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
              }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(20))
            .annotate({
              description:
                'Array of objects each defining the origin and destination of the segment',
            }),
          shipmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment plan ID' }),
          subShipment: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Flag telling if shipment is a subShipment.' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'autoStart',
                'createdAt',
                'description',
                'name',
                'ruleIds',
                'segments',
                'shipmentPlanId',
                'subShipment',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          jsonSchemaExamples: [
            {
              autoStart: true,
              createdAt: '2020-05-27T11:40:01Z',
              description: 'A shipment consisting of four segments',
              name: 'From Portugal to Panama',
              ruleIds: [
                '49716c18-9858-40bb-842a-15bf2ed02c64',
                'ccc540b3-b2c8-4914-b00f-de518cb56e75',
              ],
              segments: [
                {
                  description: 'From factory to port',
                  destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                  durationS: 10800,
                  name: 'Truck transport',
                  origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                  segmentPlanId: 'e19cec4f-445e-41d0-9f0e-d1304ea707d1',
                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                  transportMode: 'truck',
                },
                {
                  description: 'From port to another port',
                  destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                  durationS: 129600,
                  name: 'Marine transport',
                  origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                  segmentPlanId: '6c668d6b-1eeb-46c2-ba12-31265c346c04',
                  trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                  transportMode: 'sea',
                },
                {
                  description: 'From port to storage',
                  destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                  durationS: 7200,
                  name: 'Truck transport',
                  origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                  segmentPlanId: 'b331cc64-0c83-4347-8a08-bf984675832f',
                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                  transportMode: 'truck',
                },
              ],
              shipmentPlanId: 'SHPP-730b08fe-ec44-4e6f-b2b0-1d3cc264981c',
              subShipment: false,
            },
          ],
        }),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
    total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Total count of matching results',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'items', 'limit', 'nextPageToken', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'responseAllShipmentPlans' })

export type ResponseAllShipmentPlans = Schema.Schema.Type<typeof ResponseAllShipmentPlansSchema>

export const ResponseAllShipmentsSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          autoStart: Schema.Boolean.annotate({
            description:
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          }),
          calculatedEta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Calculated  ETA for the shipment' }),
          ),
          calculatedEtd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Calculated ETD for the shipment' }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Timestamp indicating when the shipment has been created' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the shipment' }),
          ),
          endedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Timestamp indicating when the shipment ended' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the shipment' }),
          ),
          providedEta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'User provided ETA for the shipment' }),
          ),
          providedEtd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'User provided ETD for the shipment' }),
          ),
          ruleIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
          ),
          segments: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                calculatedEta: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Calculated  ETA for the segment' }),
                ),
                calculatedEtd: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Calculated ETD for the segment' }),
                ),
                createdAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Timestamp indicating when this segment created' }),
                ),
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1000, {
                      expected: 'a string of at most 1000 characters',
                    }),
                  ).annotate({ description: 'Description of the segment' }),
                ),
                destination: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Destination location of this segment' }),
                ),
                endedAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Timestamp indicating when this segment ended' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Name of the segment' }),
                ),
                origin: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Origin location of this segment' }),
                ),
                providedEta: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'User provided ETA for the segment' }),
                ),
                providedEtd: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'User provided ETD for the segment' }),
                ),
                segmentId: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Segment ID' }),
                ),
                startedAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Timestamp indicating when this segment started' }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
                    description: 'Status of the segment',
                  }),
                ),
                trackingId: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
                ),
                transportMode: Schema.optionalKey(
                  Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
                    description: 'Transport mode of the segment',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'calculatedEta',
                      'calculatedEtd',
                      'createdAt',
                      'description',
                      'destination',
                      'endedAt',
                      'name',
                      'origin',
                      'providedEta',
                      'providedEtd',
                      'segmentId',
                      'startedAt',
                      'status',
                      'trackingId',
                      'transportMode',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description: 'Segment details',
                jsonSchemaExamples: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    endedAt: '2020-05-27T11:40:01Z',
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                    startedAt: '2020-05-27T11:40:01Z',
                    status: 'pending',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
              }),
          ).annotate({ description: 'Array containing the segment details' }),
          shipmentId: Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
          shipmentPlanId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({
              description: "A shipment plan's id that the shipment was generated from.",
            }),
          ),
          startedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Timestamp indicating when the shipment started' }),
          ),
          status: Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
            description: 'Status of the shipment',
          }),
          subShipment: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Flag telling if shipment is a subShipment.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'autoStart',
                'calculatedEta',
                'calculatedEtd',
                'createdAt',
                'description',
                'endedAt',
                'name',
                'providedEta',
                'providedEtd',
                'ruleIds',
                'segments',
                'shipmentId',
                'shipmentPlanId',
                'startedAt',
                'status',
                'subShipment',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          description: 'Shipment details',
          jsonSchemaExamples: [
            {
              autoStart: true,
              description: 'A shipment consisting of one segment',
              name: 'From Portugal to Panama',
              ruleIds: [
                '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
              ],
              segments: [
                {
                  description: 'From factory to port',
                  destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                  endedAt: '2020-05-27T11:40:01Z',
                  name: 'Truck transport',
                  origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                  segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                  startedAt: '2020-05-27T11:40:01Z',
                  status: 'pending',
                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                  transportMode: 'truck',
                },
              ],
              shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
              shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a',
              status: 'pending',
              subShipment: false,
            },
          ],
        }),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
    total: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total number of shipments for query',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'items', 'limit', 'nextPageToken', 'total'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        count: 1,
        items: [
          {
            autoStart: true,
            description: 'A shipment consisting of one segment',
            name: 'From Portugal to Panama',
            segments: [
              {
                description: 'From factory to port',
                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                endedAt: '2020-05-27T11:40:01Z',
                name: 'Truck transport',
                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                startedAt: '2020-05-27T11:40:01Z',
                status: 'pending',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
            ],
            shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
            status: 'pending',
            subShipment: false,
          },
        ],
        limit: 100,
      },
    ],
  })
  .annotate({ identifier: 'responseAllShipments' })

export type ResponseAllShipments = Schema.Schema.Type<typeof ResponseAllShipmentsSchema>

export const ResponseAssociationRuleSchema = Schema.Struct({
  rule: Schema.Union([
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
        type: Schema.Literal('online').annotate({ description: 'The rule type' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['description', 'name', 'type'].includes(key)),
      ),
    ),
  ]),
  ruleId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Must be a valid UUIDv4.\n',
  }),
}).annotate({ identifier: 'responseAssociationRule' })

export type ResponseAssociationRule = Schema.Schema.Type<typeof ResponseAssociationRuleSchema>

export const ResponseCountSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of created device licenses for given `appId`',
    }),
    updatedAt: Schema.String.annotate({ description: 'Timestamp of the last `count` update' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['count', 'updatedAt'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ count: 1337, updatedAt: '2018-04-03T12:08:56.501Z' }] })
  .annotate({ identifier: 'responseCount' })

export type ResponseCount = Schema.Schema.Type<typeof ResponseCountSchema>

export const ResponseCreateDeviceLicensesSchema = Schema.StructWithRest(
  Schema.Struct({
    jobId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The batch job ID, needed for subsequent requests. Valid for 24 hours.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['jobId'].includes(key))))
  .annotate({ jsonSchemaExamples: [{ jobId: '344a17a4-1b19-4420-bb6f-8400b87071fd' }] })
  .annotate({ identifier: 'responseCreateDeviceLicenses' })

export type ResponseCreateDeviceLicenses = Schema.Schema.Type<
  typeof ResponseCreateDeviceLicensesSchema
>

export const ResponseCreateGeofenceSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'responseCreateGeofence' })

export type ResponseCreateGeofence = Schema.Schema.Type<typeof ResponseCreateGeofenceSchema>

export const ResponseCreateLocationSchema = Schema.Struct({
  locationId: Schema.String.check(
    Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
  ).annotate({ description: 'Location ID' }),
}).annotate({ identifier: 'responseCreateLocation' })

export type ResponseCreateLocation = Schema.Schema.Type<typeof ResponseCreateLocationSchema>

export const ResponseCreateRuleSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Set to `created` if the sensor rule creation was successful.',
    }),
  ),
}).annotate({ identifier: 'responseCreateRule' })

export type ResponseCreateRule = Schema.Schema.Type<typeof ResponseCreateRuleSchema>

export const ResponseCreateShipmentSchema = Schema.StructWithRest(
  Schema.Struct({
    shipmentId: Schema.String.check(
      Schema.isPattern(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Shipment ID' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['shipmentId'].includes(key))),
  )
  .annotate({ jsonSchemaExamples: [{ shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001' }] })
  .annotate({ identifier: 'responseCreateShipment' })

export type ResponseCreateShipment = Schema.Schema.Type<typeof ResponseCreateShipmentSchema>

export const ResponseCreateShipmentPlanSchema = Schema.StructWithRest(
  Schema.Struct({
    shipmentPlanId: Schema.String.check(
      Schema.isPattern(
        /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    ).annotate({ description: 'Shipment plan ID' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['shipmentPlanId'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [{ shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a' }],
  })
  .annotate({ identifier: 'responseCreateShipmentPlan' })

export type ResponseCreateShipmentPlan = Schema.Schema.Type<typeof ResponseCreateShipmentPlanSchema>

export const ResponseDevicesAssociatedWithRuleSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).annotate({
              description: 'Virtual device application ID, only present when the device is virtual',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'Virtual device external ID, only present when the device is virtual',
            }),
          ),
          trackingId: Schema.String.check(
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
        }).annotate({ description: 'Response body contains a single device object.\n' }),
      ),
    ),
  }).fields,
})
  .annotate({
    description:
      'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
  })
  .annotate({ identifier: 'responseDevicesAssociatedWithRule' })

export type ResponseDevicesAssociatedWithRule = Schema.Schema.Type<
  typeof ResponseDevicesAssociatedWithRuleSchema
>

export const ResponseGetMetadataBatchDevicesSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          data: Schema.Struct({}).annotate({
            description: 'Metadata JSON object\n',
            jsonSchemaExamples: [{ priority: 'high' }],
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
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['data', 'id'].includes(key)),
        ),
      ),
    ),
  }).fields,
}).annotate({ identifier: 'responseGetMetadataBatchDevices' })

export type ResponseGetMetadataBatchDevices = Schema.Schema.Type<
  typeof ResponseGetMetadataBatchDevicesSchema
>

export const ResponseGetMetadataBatchGeofencesSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          data: Schema.Struct({}).annotate({
            description: 'Metadata JSON object\n',
            jsonSchemaExamples: [{ priority: 'high' }],
          }),
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['data', 'id'].includes(key)),
        ),
      ),
    ),
  }).fields,
}).annotate({ identifier: 'responseGetMetadataBatchGeofences' })

export type ResponseGetMetadataBatchGeofences = Schema.Schema.Type<
  typeof ResponseGetMetadataBatchGeofencesSchema
>

export const ResponseGetMetadataBatchSensorRulesSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          data: Schema.Struct({}).annotate({
            description: 'Metadata JSON object\n',
            jsonSchemaExamples: [{ priority: 'high' }],
          }),
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Sensor rule ID' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['data', 'id'].includes(key)),
        ),
      ),
    ),
  }).fields,
})
  .annotate({
    jsonSchemaExamples: [
      {
        count: 2,
        data: [
          { data: { blob: 'SEVSRSBUcmFja2luZw==' }, id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3' },
          { data: { externalId: 'EXT-1234' }, id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3' },
        ],
        pageToken: '018ffffea253d64ba',
      },
    ],
  })
  .annotate({ identifier: 'responseGetMetadataBatchSensorRules' })

export type ResponseGetMetadataBatchSensorRules = Schema.Schema.Type<
  typeof ResponseGetMetadataBatchSensorRulesSchema
>

export const ResponseGetMetadataDevicesSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Struct({}).annotate({
      description: 'Metadata JSON object\n',
      jsonSchemaExamples: [{ priority: 'high' }],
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
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['data', 'id'].includes(key))),
  )
  .annotate({ identifier: 'responseGetMetadataDevices' })

export type ResponseGetMetadataDevices = Schema.Schema.Type<typeof ResponseGetMetadataDevicesSchema>

export const ResponseGetMetadataGeofencesSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Struct({}).annotate({
      description: 'Metadata JSON object\n',
      jsonSchemaExamples: [{ priority: 'high' }],
    }),
    id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['data', 'id'].includes(key))),
  )
  .annotate({ identifier: 'responseGetMetadataGeofences' })

export type ResponseGetMetadataGeofences = Schema.Schema.Type<
  typeof ResponseGetMetadataGeofencesSchema
>

export const ResponseGetMetadataSensorRulesSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Struct({}).annotate({
      description: 'Metadata JSON object\n',
      jsonSchemaExamples: [{ priority: 'high' }],
    }),
    id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Sensor rule ID' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['data', 'id'].includes(key))),
  )
  .annotate({ identifier: 'responseGetMetadataSensorRules' })

export type ResponseGetMetadataSensorRules = Schema.Schema.Type<
  typeof ResponseGetMetadataSensorRulesSchema
>

export const ResponseGetMetadataUserSchema = Schema.Struct({
  data: Schema.Struct({}).annotate({
    description: 'Metadata JSON object\n',
    jsonSchemaExamples: [{ priority: 'high' }],
  }),
  id: Schema.String.check(
    Schema.isPattern(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
  ).annotate({ description: 'The HERE Account ID of a user.' }),
}).annotate({ identifier: 'responseGetMetadataUser' })

export type ResponseGetMetadataUser = Schema.Schema.Type<typeof ResponseGetMetadataUserSchema>

export const ResponseGetconnectorsSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          connectorId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Identifier of the connector.' }),
          ),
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
        }).fields,
        ...Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'Brief description of the connector.' }),
          ),
          driverId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Identifier of the driver to be used with this connector.' }),
          enabled: Schema.Boolean.annotate({
            description:
              'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
          }),
          externalCloudInfo: Schema.Struct({}).annotate({
            description:
              "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Name of the connector.' }),
          refreshIntervalS: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(60)).annotate({
              description:
                "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              driverId: 'my-driver-1-id',
              enabled: true,
              externalCloudInfo: {
                extAppId: 'ext-app-id',
                extUserId: 'ext-user-id',
                extUserPassword: 'ext-user-password',
              },
              name: 'driver-name',
              refreshIntervalS: 3600,
            },
          ],
        }).fields,
        ...Schema.Struct({
          lastExecTs: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Timestamp of the last connection execution.' }),
          ),
        }).fields,
        ...Schema.Struct({
          totalAddedDevices: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({ description: 'Number of external devices added to the connector.' }),
        }).fields,
        ...Schema.Struct({
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Timestamp of the connector creation.' }),
        }).fields,
      }),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['count', 'items', 'limit', 'nextPageToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'responseGetconnectors' })

export type ResponseGetconnectors = Schema.Schema.Type<typeof ResponseGetconnectorsSchema>

export const ResponseJobResultsSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            deviceId: Schema.String.annotate({
              description:
                'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
            }),
            deviceSecret: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
              }),
            ),
            externalId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Virtual device external ID, only present when provisioning virtual devices.',
              }),
            ),
            trackingId: Schema.optionalKey(
              Schema.String.check(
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
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['deviceId', 'deviceSecret', 'externalId', 'trackingId'].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'A JSON object containing the newly created device credentials',
            jsonSchemaExamples: [
              {
                deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
                deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
                trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
              },
            ],
          }),
      ),
    ),
    errors: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          error: Schema.optionalKey(
            Schema.Struct({
              code: Schema.Number.check(Schema.isInt()).annotate({
                description: 'An HTTP status code',
              }),
              details: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'An optional object containing more information about the error',
                }),
              ),
              error: Schema.String.annotate({ description: 'An HTTP error description' }),
              id: Schema.String.check(Schema.isUUID()).annotate({
                description: 'An error ID that allows you to trace the error details',
              }),
              message: Schema.optionalKey(
                Schema.String.annotate({ description: 'Descriptive text that explains the error' }),
              ),
            }).annotate({
              jsonSchemaExamples: [
                [
                  {
                    code: 401,
                    details: { hereErrorCode: 401306 },
                    error: 'Unauthorized',
                    id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                    message:
                      'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
                  },
                ],
              ],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID for the device to which error occurred' }),
          ),
        }),
      ),
    ),
  }).fields,
})
  .annotate({
    jsonSchemaExamples: [
      {
        count: 3,
        data: [
          {
            deviceId: 'd34d8c7f-6bd5-496a-adef-7bf2395aa456',
            deviceSecret: 'qerjpsdujnewppqnqefvli',
          },
          {
            deviceId: 'c6a22c91-c185-474c-9970-5eea445d92ac',
            deviceSecret: 'xvbnm,do0e,md;ffgdsle,d',
          },
        ],
        errors: [
          {
            error: {
              code: 500,
              error: 'Internal Server Error',
              id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
            },
            id: 'my-device',
          },
        ],
        pageToken: '027ffffea253d79fc',
      },
    ],
  })
  .annotate({ identifier: 'responseJobResults' })

export type ResponseJobResults = Schema.Schema.Type<typeof ResponseJobResultsSchema>

export const ResponseJobStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    percent: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description: 'The percentage of the job that was completed at the time of the request.',
    }),
    status: Schema.Literals(['started', 'complete']).annotate({
      description:
        'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['percent', 'status'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ percent: 10, status: 'started' }] })
  .annotate({ identifier: 'responseJobStatus' })

export type ResponseJobStatus = Schema.Schema.Type<typeof ResponseJobStatusSchema>

export const ResponseLabelByJsonSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'An object containing label key-value pairs.' }),
  ),
  resourceId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description: 'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
  }),
  resourceType: Schema.optionalKey(
    Schema.Literals(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']).annotate({
      description: 'The resource type, for example "device", "geofence".',
    }),
  ),
}).annotate({ identifier: 'responseLabelByJson' })

export type ResponseLabelByJson = Schema.Schema.Type<typeof ResponseLabelByJsonSchema>

export const ResponseLabelsByJsonSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.Struct({
        labels: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'An object containing label key-value pairs.',
          }),
        ),
        resourceId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({
          description:
            'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
        }),
        resourceType: Schema.optionalKey(
          Schema.Literals([
            'device',
            'geofence',
            'location',
            'rule',
            'sensorRule',
            'shipment',
          ]).annotate({ description: 'The resource type, for example "device", "geofence".' }),
        ),
      }),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['count', 'items', 'limit', 'nextPageToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'responseLabelsByJson' })

export type ResponseLabelsByJson = Schema.Schema.Type<typeof ResponseLabelsByJsonSchema>

export const ResponseListDevicesSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.Array(
      Schema.Struct({
        appId: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ).annotate({
            description: 'Virtual device application ID, only present when the device is virtual',
          }),
        ),
        externalId: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description: 'Virtual device external ID, only present when the device is virtual',
          }),
        ),
        shadow: Schema.Struct({
          desired: Schema.Struct({
            payload: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
              }),
            ),
            system: Schema.Struct({
              detectOutliers: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets outlier detection on or off',
                }),
              ),
              disableTracking: Schema.optionalKey(
                Schema.Struct({
                  periods: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        begin: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(2),
                            Schema.isLessThanOrEqualTo(4102448400000),
                          ).annotate({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                          }),
                        ),
                        end: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(2),
                            Schema.isLessThanOrEqualTo(4102448400000),
                          ).annotate({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                          }),
                        ),
                      }),
                    )
                      .check(Schema.isMinLength(0), Schema.isMaxLength(1))
                      .annotate({
                        description:
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                      }),
                  ),
                  position: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
                          'bt',
                          'country',
                          'gsm',
                          'wcdma',
                          'tdscdma',
                          'lte',
                          'cdma',
                          'wlan',
                          'gps',
                        ]).annotate({
                          description:
                            'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define position methods to be disabled' }),
                  ),
                  sensors: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
                          'accelerationG',
                          'deviceIsAttached',
                          'deviceIsStationary',
                          'batteryIsCharging',
                          'batteryLevel',
                          'pressureHpa',
                          'relativeHumidity',
                          'deviceIsTampered',
                          'temperatureC',
                          'tiltDegree',
                        ]).annotate({
                          description:
                            'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define sensors to be disabled' }),
                  ),
                }).annotate({
                  description:
                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                }),
              ),
              lastModifiedGeofenceTimestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description:
                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
              }),
              rate: Schema.optionalKey(
                Schema.Struct({
                  distanceM: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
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
                }).annotate({
                  description:
                    'This can be used to specify the rates at which the device performs certain tasks.',
                }),
              ),
              sensorAlarmConfig: Schema.Struct({
                alertAccelerationGMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for acceleration in g-forces.',
                  }),
                ),
                alertAccelerationGMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for acceleration in g-forces.',
                  }),
                ),
                alertBatteryLevelPMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for battery level percentage.',
                  }),
                ),
                alertBatteryLevelPMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for battery level percentage.',
                  }),
                ),
                alertPressureHpaMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for pressure in hectopascals.',
                  }),
                ),
                alertPressureHpaMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for pressure in hectopascals.',
                  }),
                ),
                alertRelativeHumidityMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for relative humidity percentage.',
                  }),
                ),
                alertRelativeHumidityMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for relative humidity percentage.',
                  }),
                ),
                alertTemperatureCMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTemperatureCMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTiltDegreeMax: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'An upper threshold value for tilt in degrees.',
                  }),
                ),
                alertTiltDegreeMin: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'A lower threshold value for tilt in degrees.',
                  }),
                ),
                isAttachAlertEnabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'True if attach sensor alert in device is enabled.' }),
                isTamperAlertEnabled: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'True if tamper sensor alert in device is enabled.' }),
              }).annotate({ description: 'The device sensors alarm configuration.\n' }),
              sensorLoggingConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      samplingFrequency: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        }),
                      ),
                      type: Schema.Literals([
                        'acceleration',
                        'pressure',
                        'temperature',
                        'humidity',
                        'gnss',
                      ]).annotate({ description: 'Type of single sensor logging configuration' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['samplingFrequency', 'type'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
                  .annotate({
                    description: 'An array of objects that holds sensor logging configurations',
                  }),
              ),
              sensorLoggingEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Flag that sets sensor logging on or off' }),
              ),
              stateVersion: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
              ).annotate({
                description:
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              }),
              syncGeofences: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets efficient geofencing on or off',
                }),
              ),
              wlanConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      password: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 8, {
                            expected: 'a string of at least 8 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 63, {
                            expected: 'a string of at most 63 characters',
                          }),
                        ).annotate({
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        }),
                      ),
                      securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                        description: 'Selected security mode',
                      }),
                      ssid: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 32, {
                          expected: 'a string of at most 32 characters',
                        }),
                      ).annotate({
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                      ssidIsHidden: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Flag that informs if SSID is hidden',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of objects that holds wlan configurations' }),
              ),
              wlanConnectivityEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets wlan connectivity on or off',
                }),
              ),
            }).annotate({ description: 'Contains device configuration settings.\n' }),
            timestamp: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
              }),
            ),
          }).annotate({ description: 'The desired shadow of the device.\n' }),
          reported: Schema.optionalKey(
            Schema.Struct({
              payload: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                }),
              ),
              position: Schema.optionalKey(
                Schema.Struct({
                  accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                  }),
                  alt: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                    }),
                  ),
                  altaccuracy: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                  ),
                  confidence: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(50),
                      Schema.isLessThanOrEqualTo(95),
                    ).annotate({
                      description:
                        'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                    }),
                  ),
                  floor: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'The building id' }),
                      level: Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-999),
                        Schema.isLessThanOrEqualTo(999),
                      ).annotate({ description: 'The floor in the building in integer format' }),
                      name: Schema.String.annotate({ description: 'The building name' }),
                    }).annotate({ description: 'The building where the measurements were taken' }),
                  ),
                  heading: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(359),
                    ).annotate({
                      description:
                        'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                    }),
                  ),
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
                  satellitecount: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(50),
                    ).annotate({
                      description:
                        "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                    }),
                  ),
                  speed: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                    }),
                  ),
                  timestamp: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(2),
                      Schema.isLessThanOrEqualTo(4102448400000),
                    ).annotate({ description: 'Timestamp of the position' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                    }),
                  ),
                  wlancount: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(254),
                    ).annotate({
                      description:
                        "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                    }),
                  ),
                }).annotate({ description: 'The device location' }),
              ),
              system: Schema.optionalKey(
                Schema.Struct({
                  client: Schema.optionalKey(
                    Schema.Struct({
                      accelerometerSensorRange: Schema.optionalKey(
                        Schema.Array(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-1000),
                            Schema.isLessThanOrEqualTo(1000),
                          ),
                        )
                          .check(Schema.isMaxLength(5))
                          .annotate({
                            description:
                              'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                          }),
                      ),
                      diagnosticscode: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'Device diagnostics code.' }),
                      ),
                      diskquota: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                          description: 'Available disk quota in kilobytes.',
                        }),
                      ),
                      firmware: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 150, {
                            expected: 'a string of at most 150 characters',
                          }),
                        ).annotate({ description: 'Device firmware version information' }),
                      ),
                      hasAccelerometerSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure acceleration.',
                        }),
                      ),
                      hasAttachSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                        }),
                      ),
                      hasHumiditySensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure humidity.',
                        }),
                      ),
                      hasNoBattery: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'False if a device has a battery.',
                        }),
                      ),
                      hasPressureSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure pressure.',
                        }),
                      ),
                      hasTamperSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'True if a device has a sensor to detect if device is disassembled.',
                        }),
                      ),
                      hasTemperatureSensor: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if a device has a sensor to measure temperature.',
                        }),
                      ),
                      homenetwork: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            mcc: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(200),
                                Schema.isLessThanOrEqualTo(999),
                              ).annotate({ description: 'Mobile Country Code' }),
                            ),
                            mnc: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(999),
                              ).annotate({ description: 'Mobile Network Code' }),
                            ),
                            nid: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(65535),
                              ).annotate({ description: 'Network Id, NID' }),
                            ),
                            sid: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1),
                                Schema.isLessThanOrEqualTo(32767),
                              ).annotate({ description: 'System Id, SID' }),
                            ),
                          }).annotate({
                            description:
                              'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                          }),
                        )
                          .check(Schema.isMaxLength(2))
                          .annotate({
                            description:
                              'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                          }),
                      ),
                      manufacturer: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 2, {
                            expected: 'a string of at least 2 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'Manufacturer of the device (hardware)' }),
                      ),
                      model: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'Model of the device (hardware)' }),
                      ),
                      modules: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            firmwareVersion: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 3, {
                                  expected: 'a string of at least 3 characters',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 60, {
                                  expected: 'a string of at most 60 characters',
                                }),
                              ).annotate({ description: 'Installed firmware version' }),
                            ),
                            manufacturer: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 2, {
                                  expected: 'a string of at least 2 characters',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({ description: 'Manufacturer name' }),
                            ),
                            model: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({ description: 'Model or chip name' }),
                            ),
                          }).annotate({
                            description: 'Software information of an updateable chip.',
                          }),
                        )
                          .check(Schema.isMaxLength(10))
                          .annotate({
                            description: 'Software information of all updateable chips.',
                          }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 3, {
                            expected: 'a string of at least 3 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({
                          description: 'Name of the client software accessing the HERE API',
                        }),
                      ),
                      platform: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 3, {
                            expected: 'a string of at least 3 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({
                          description:
                            'Software platform information of the device, for example operating system name and version.',
                        }),
                      ),
                      version: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 3, {
                            expected: 'a string of at least 3 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 60, {
                            expected: 'a string of at most 60 characters',
                          }),
                        ).annotate({
                          description:
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                        }),
                      ),
                    }).annotate({
                      description: 'Information about the client device.\n',
                      jsonSchemaExamples: [
                        {
                          accelerometerSensorRange: [2],
                          diagnosticscode: 0,
                          diskquota: 256,
                          firmware: 'heroltexx...',
                          hasAccelerometerSensor: true,
                          hasAttachSensor: true,
                          hasHumiditySensor: true,
                          hasNoBattery: false,
                          hasPressureSensor: true,
                          hasTamperSensor: true,
                          hasTemperatureSensor: true,
                          homenetwork: [],
                          manufacturer: 'Samsung',
                          model: 'SM-G930F',
                          name: 'HERE Tracker',
                          platform: 'Android',
                          version: '1.6.1',
                        },
                      ],
                    }),
                  ),
                  computed: Schema.optionalKey(
                    Schema.Struct({
                      lastMovedTimestamp: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        }),
                      ),
                      moving: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        }),
                      ),
                      online: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                        }),
                      ),
                      outlier: Schema.optionalKey(
                        Schema.Struct({
                          correctedPosition: Schema.optionalKey(
                            Schema.Struct({
                              accuracy: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                              ).annotate({
                                description:
                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                              }),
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
                              timestamp: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(2),
                                  Schema.isLessThanOrEqualTo(4102448400000),
                                ).annotate({
                                  description:
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                }),
                              ),
                            }).annotate({
                              description: 'HERE Tracking estimate of more correct position.',
                            }),
                          ),
                          reason: Schema.String.annotate({
                            description: 'Reason why position was considered to be an outlier.',
                          }),
                        }).annotate({
                          description:
                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        }),
                      ),
                    }).annotate({
                      description:
                        'Values computed by HERE Tracking based on other data available.',
                    }),
                  ),
                  iccid: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 18, {
                        expected: 'a string of at least 18 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 22, {
                        expected: 'a string of at most 22 characters',
                      }),
                    ).annotate({
                      description: 'SIM card integrated circuit card identifier (ICCID)',
                    }),
                  ),
                  imsi: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
                      description: "The IMSI of the device's SIM card.\n",
                      jsonSchemaExamples: ['123456789012345'],
                    }),
                  ),
                  mode: Schema.optionalKey(
                    Schema.Literals(['unknown', 'normal', 'flight', 'transport', 'sleep']).annotate(
                      {
                        description:
                          "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                      },
                    ),
                  ),
                  phoneNumber: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
                      description:
                        'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                      jsonSchemaExamples: ['+491234567890'],
                    }),
                  ),
                  reportedSensorData: Schema.optionalKey(
                    Schema.Struct({
                      accelerationG: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-100),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A g-force value of acceleration.' }),
                      ),
                      batteryIsCharging: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if device battery is charging.',
                        }),
                      ),
                      batteryLevel: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A value of percentage battery level.' }),
                      ),
                      deviceIsAttached: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if device is attached to an object.',
                        }),
                      ),
                      deviceIsStationary: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: "True if device hasn't detected movement.",
                        }),
                      ),
                      deviceIsTampered: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'True if device is tampered.' }),
                      ),
                      pressureHpa: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(300),
                          Schema.isLessThanOrEqualTo(1500),
                        ).annotate({ description: 'A value of pressure in hectopascal.' }),
                      ),
                      relativeHumidity: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A value of relative humidity in percent.' }),
                      ),
                      temperatureC: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-70),
                          Schema.isLessThanOrEqualTo(100),
                        ).annotate({ description: 'A value of temperature in celcius.' }),
                      ),
                      tiltDegree: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'A value of tilt in degrees.' }),
                      ),
                    }).annotate({
                      description: 'The last known device sensor data reported by the device.\n',
                    }),
                  ),
                  stateVersion: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    }),
                  ),
                }).annotate({
                  description:
                    'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                }),
              ),
              timestamp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(2),
                  Schema.isLessThanOrEqualTo(4102448400000),
                ).annotate({
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                }),
              ),
            }).annotate({
              description:
                'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
            }),
          ),
        }).annotate({ description: 'The data that Shadows persists for each device.\n' }),
        trackingId: Schema.optionalKey(
          Schema.String.check(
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
        ),
      }),
    ),
  }).fields,
}).annotate({ identifier: 'responseListDevices' })

export type ResponseListDevices = Schema.Schema.Type<typeof ResponseListDevicesSchema>

export const ResponseLocationBodySchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      Schema.Struct({
        city: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'City' }),
        ),
        country: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Country' }),
        ),
        postalCode: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ).annotate({ description: 'Postal code' }),
        ),
        state: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'State' }),
        ),
        street: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Street address' }),
        ),
      }).annotate({ description: 'Location address.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the location.' }),
    ),
    externalLocationId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'External location id in external cloud' }),
    ),
    geofenceId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
      }),
    ),
    location: Schema.optionalKey(
      Schema.Struct({
        lat: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(-90),
          Schema.isLessThanOrEqualTo(90),
        ).annotate({
          description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        }),
        lng: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(-180),
          Schema.isLessThanOrEqualTo(180),
        ).annotate({
          description:
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        }),
      }).annotate({ description: 'Location coordinates.' }),
    ),
    locationId: Schema.String.check(
      Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Location ID' }),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the location.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'description',
          'externalLocationId',
          'geofenceId',
          'location',
          'locationId',
          'name',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Location object body.',
    jsonSchemaExamples: [
      {
        description: 'Rostock Port Hafenbecken C',
        geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
        location: { lat: 54.155147, lng: 12.12204 },
        locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
        name: 'Rostock Port',
      },
    ],
  })
  .annotate({ identifier: 'responseLocationBody' })

export type ResponseLocationBody = Schema.Schema.Type<typeof ResponseLocationBodySchema>

export const ResponseLoginSchema = Schema.Struct({
  accessToken: Schema.optionalKey(Schema.String),
  expiresIn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
    }),
  ),
  realm: Schema.optionalKey(Schema.String.annotate({ description: 'Current realm ID' })),
  refreshToken: Schema.optionalKey(Schema.String),
  tokenType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token type is bearer' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    ).annotate({ description: 'The HERE Account ID of a user.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
        expiresIn: 86400,
        realm: 'here',
        refreshToken: '5qlkthf8mgl5lsrn8br5vdisco',
        userId: 'HERE-12345678-9abc-4def-0123-456789abcdef',
      },
    ],
  })
  .annotate({ identifier: 'responseLogin' })

export type ResponseLogin = Schema.Schema.Type<typeof ResponseLoginSchema>

export const ResponseProjectFeaturesSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Project specific data that can be set by a project admin',
      }),
    ),
    indoorPositioning: Schema.Boolean.annotate({
      description: 'Flag telling if indoor positioning is enabled for the project.',
    }),
    licenseStatus: Schema.Struct({
      expired: Schema.Boolean.annotate({ description: 'True if a license has expired.' }),
      expiryDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'A license expiration date.' }),
      ),
    }).annotate({ description: 'License status of the project' }),
    licenseType: Schema.String.annotate({ description: 'License type of the project' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['data', 'indoorPositioning', 'licenseStatus', 'licenseType'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'responseProjectFeatures' })

export type ResponseProjectFeatures = Schema.Schema.Type<typeof ResponseProjectFeaturesSchema>

export const ResponseRegistrationsSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number),
  data: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({ jsonSchemaExamples: [{ count: 1, data: ['webhook'] }] })
  .annotate({ identifier: 'responseRegistrations' })

export type ResponseRegistrations = Schema.Schema.Type<typeof ResponseRegistrationsSchema>

export const ResponseRegistrationsV3Schema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Struct({
            channelId: Schema.String.check(Schema.isUUID()).annotate({
              description: 'channel ID\n',
            }),
            channelType: Schema.Literal('webhook'),
            eventSource: Schema.optionalKey(
              Schema.Literals([
                'attach',
                'battery',
                'geofence',
                'humidity',
                'pressure',
                'tamper',
                'temperature',
                'acceleration',
                'dwelling',
                'stock',
                'detention',
                'utilization',
                'online',
                'shipmentSchedule',
              ]).annotate({ description: 'The event source rule type.\n' }),
            ),
            eventType: Schema.optionalKey(
              Schema.Literals([
                'BELOW_RANGE',
                'IN_RANGE',
                'ABOVE_RANGE',
                'FALSE_TO_TRUE',
                'TRUE_TO_FALSE',
                'EVENT',
                'INSIDE_GEOFENCE',
                'OUTSIDE_GEOFENCE',
                'OVERSTOCK',
                'NORMAL_VOLUME',
                'UNDERSTOCK',
                'DWELLING_STARTED',
                'DWELLING_ENDED',
                'DETENTION_STARTED',
                'DETENTION_ENDED',
                'UTILIZED',
                'UNUTILIZED',
                'SHIPMENT_EARLY',
                'SHIPMENT_ON_TIME',
                'SHIPMENT_DELAYED',
              ]).annotate({
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              }),
            ),
            initialState: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
              }),
            ),
            ruleId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
            ),
            url: Schema.String.annotate({
              description: 'A URL for webhook notifications capable of receiving POST requests.\n',
            }),
          }),
          Schema.Struct({
            channelId: Schema.String.check(Schema.isUUID()).annotate({
              description: 'channel ID\n',
            }),
            channelType: Schema.Literal('email'),
            emailBounce: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
              }),
            ),
            eventSource: Schema.optionalKey(
              Schema.Literals([
                'attach',
                'battery',
                'geofence',
                'humidity',
                'pressure',
                'tamper',
                'temperature',
                'acceleration',
                'dwelling',
                'stock',
                'detention',
                'utilization',
                'online',
                'shipmentSchedule',
              ]).annotate({ description: 'The event source rule type.\n' }),
            ),
            eventType: Schema.optionalKey(
              Schema.Literals([
                'BELOW_RANGE',
                'IN_RANGE',
                'ABOVE_RANGE',
                'FALSE_TO_TRUE',
                'TRUE_TO_FALSE',
                'EVENT',
                'INSIDE_GEOFENCE',
                'OUTSIDE_GEOFENCE',
                'OVERSTOCK',
                'NORMAL_VOLUME',
                'UNDERSTOCK',
                'DWELLING_STARTED',
                'DWELLING_ENDED',
                'DETENTION_STARTED',
                'DETENTION_ENDED',
                'UTILIZED',
                'UNUTILIZED',
                'SHIPMENT_EARLY',
                'SHIPMENT_ON_TIME',
                'SHIPMENT_DELAYED',
              ]).annotate({
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              }),
            ),
            initialState: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
              }),
            ),
            ruleId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
            ),
            userId: Schema.String.check(
              Schema.isPattern(
                /^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'User Id.\n' }),
          }),
          Schema.Struct({
            channelId: Schema.String.check(Schema.isUUID()).annotate({
              description: 'channel ID\n',
            }),
            channelType: Schema.Literal('browserPull'),
            eventSource: Schema.optionalKey(
              Schema.Literals([
                'attach',
                'battery',
                'geofence',
                'humidity',
                'pressure',
                'tamper',
                'temperature',
                'acceleration',
                'dwelling',
                'stock',
                'detention',
                'utilization',
                'online',
                'shipmentSchedule',
              ]).annotate({ description: 'The event source rule type.\n' }),
            ),
            eventType: Schema.optionalKey(
              Schema.Literals([
                'BELOW_RANGE',
                'IN_RANGE',
                'ABOVE_RANGE',
                'FALSE_TO_TRUE',
                'TRUE_TO_FALSE',
                'EVENT',
                'INSIDE_GEOFENCE',
                'OUTSIDE_GEOFENCE',
                'OVERSTOCK',
                'NORMAL_VOLUME',
                'UNDERSTOCK',
                'DWELLING_STARTED',
                'DWELLING_ENDED',
                'DETENTION_STARTED',
                'DETENTION_ENDED',
                'UTILIZED',
                'UNUTILIZED',
                'SHIPMENT_EARLY',
                'SHIPMENT_ON_TIME',
                'SHIPMENT_DELAYED',
              ]).annotate({
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              }),
            ),
            initialState: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
              }),
            ),
            ruleId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
            ),
            userId: Schema.String.check(
              Schema.isPattern(
                /^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'User Id.\n' }),
          }),
        ]),
      ),
    ),
  }).fields,
})
  .annotate({
    description:
      'Response body contains an array of notification registration objects, count indicating the number of registrations,\nand pageToken if available. If no registrations are found, an object with empty data array is returned.\n',
    jsonSchemaExamples: [
      {
        count: 3,
        data: [
          {
            channelId: '11bf5b37-e0b8-42e0-8dcf-dc8c4aefc000',
            channelType: 'webhook',
            url: 'https://example.com/call/this/web/hook1',
          },
          {
            channelId: '97870f23-36cb-440f-96ef-38992d0b4ctd',
            channelType: 'webhook',
            eventSource: 'battery',
            eventType: 'BELOW_RANGE',
            initialState: 'false',
            ruleId: 'a3f652bc-a456-7f12-cd11-123ah761yt41',
            url: 'https://example.com/call/this/web/hook2',
          },
          {
            channelId: 'b6b07cae-db4c-49c1-b353-93c8dfc09453',
            channelType: 'email',
            emailBounce: 'false',
            ruleId: 'e0abbb7c-3bd7-4428-a576-7a9f347a82f3',
            userId: 'HERE-f51801ff-61c9-45b7-8f04-ecc68b6a7959',
          },
        ],
        pageToken: '1490376144514',
      },
    ],
  })
  .annotate({ identifier: 'responseRegistrationsV3' })

export type ResponseRegistrationsV3 = Schema.Schema.Type<typeof ResponseRegistrationsV3Schema>

export const ResponseRelevantShipmentsSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            currentSegmentCalculatedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            currentSegmentCalculatedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            currentSegmentId: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({ description: 'Segment ID' }),
            ),
            currentSegmentProvidedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            currentSegmentProvidedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            currentSegmentStartedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            currentSegmentStatus: Schema.optionalKey(
              Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
                description: 'Status of the segment',
              }),
            ),
            shipmentId: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({ description: 'Shipment ID' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'currentSegmentCalculatedEta',
                'currentSegmentCalculatedEtd',
                'currentSegmentId',
                'currentSegmentProvidedEta',
                'currentSegmentProvidedEtd',
                'currentSegmentStartedAt',
                'currentSegmentStatus',
                'shipmentId',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))
  .annotate({ identifier: 'responseRelevantShipments' })

export type ResponseRelevantShipments = Schema.Schema.Type<typeof ResponseRelevantShipmentsSchema>

export const ResponseReportsByJsonSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.Union([
        Schema.Struct({
          timestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Timestamp of the beginning of the interval\n' }),
          value: Schema.Number.annotate({
            description:
              'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
          }),
        }),
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Tracking ID on which the `value` is calculated\n' }),
          value: Schema.Number.annotate({
            description:
              'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
          }),
        }),
        Schema.Struct({
          geofenceId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Geofence ID on which the `value` is calculated\n',
          }),
          value: Schema.Number.annotate({
            description:
              'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
          }),
        }),
        Schema.Struct({
          timestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Timestamp of the beginning of the event\n' }),
          trackingId: Schema.String.check(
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
          value: Schema.Number.annotate({ description: 'Duration of the event in seconds' }),
        }),
      ]),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
    status: Schema.Literals(['pending', 'started', 'completed', 'failed']).annotate({
      description:
        "Status of the report creation. \nWhen the status is `pending` or `started`, re-check the status later again. \nThe actual reports can be queried only when the report creation status is 'completed'.\n",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'items', 'limit', 'nextPageToken', 'status'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'responseReportsByJson' })

export type ResponseReportsByJson = Schema.Schema.Type<typeof ResponseReportsByJsonSchema>

export const ResponseResourcesSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of items returned in the response',
    }),
    items: Schema.Array(
      Schema.Struct({ resourceId: Schema.String }).annotate({
        description: 'matching resource id',
      }),
    ).annotate({ description: 'Array of matching resource ids' }),
    limit: Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of items as specified in request',
    }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'token to fetch the next page' }),
    ),
    total: Schema.Number.check(Schema.isInt()).annotate({
      description: 'total number of items at the moment when the first page was requested',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'items', 'limit', 'nextPageToken', 'total'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        count: 3,
        items: [
          { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943de9' },
          { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943df0' },
          { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943df1' },
        ],
        limit: 3,
        nextPageToken: 'skjfgWOF7162712JHAIW8FYBCASK!/EUQHSDkuhedf',
        total: 10,
      },
    ],
  })
  .annotate({ identifier: 'responseResources' })

export type ResponseResources = Schema.Schema.Type<typeof ResponseResourcesSchema>

export const ResponseRetrieveBatchSchema = Schema.Array(
  Schema.Struct({
    appId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ).annotate({
        description: 'Virtual device application ID, only present when the device is virtual',
      }),
    ),
    body: Schema.Struct({
      desired: Schema.Struct({
        payload: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
          }),
        ),
        system: Schema.Struct({
          detectOutliers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean value that sets outlier detection on or off',
            }),
          ),
          disableTracking: Schema.optionalKey(
            Schema.Struct({
              periods: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    begin: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(2),
                        Schema.isLessThanOrEqualTo(4102448400000),
                      ).annotate({
                        description:
                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                      }),
                    ),
                    end: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(2),
                        Schema.isLessThanOrEqualTo(4102448400000),
                      ).annotate({
                        description:
                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                      }),
                    ),
                  }),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(1))
                  .annotate({
                    description:
                      'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                  }),
              ),
              position: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal('all').annotate({
                    description:
                      'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                  }),
                  Schema.Array(
                    Schema.Literals([
                      'bt',
                      'country',
                      'gsm',
                      'wcdma',
                      'tdscdma',
                      'lte',
                      'cdma',
                      'wlan',
                      'gps',
                    ]).annotate({
                      description:
                        'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                    }),
                  ).check(Schema.isMinLength(1)),
                  Schema.Literal('').annotate({
                    description:
                      'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                  }),
                ]).annotate({ description: 'Define position methods to be disabled' }),
              ),
              sensors: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal('all').annotate({
                    description:
                      'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                  }),
                  Schema.Array(
                    Schema.Literals([
                      'accelerationG',
                      'deviceIsAttached',
                      'deviceIsStationary',
                      'batteryIsCharging',
                      'batteryLevel',
                      'pressureHpa',
                      'relativeHumidity',
                      'deviceIsTampered',
                      'temperatureC',
                      'tiltDegree',
                    ]).annotate({
                      description:
                        'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                    }),
                  ).check(Schema.isMinLength(1)),
                  Schema.Literal('').annotate({
                    description:
                      'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                  }),
                ]).annotate({ description: 'Define sensors to be disabled' }),
              ),
            }).annotate({
              description:
                'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
            }),
          ),
          lastModifiedGeofenceTimestamp: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(4102448400000),
          ).annotate({
            description:
              "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
          }),
          rate: Schema.optionalKey(
            Schema.Struct({
              distanceM: Schema.optionalKey(
                Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'Send an update if the device has moved farther than the specified distance in meters',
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
            }).annotate({
              description:
                'This can be used to specify the rates at which the device performs certain tasks.',
            }),
          ),
          sensorAlarmConfig: Schema.Struct({
            alertAccelerationGMax: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'An upper threshold value for acceleration in g-forces.',
              }),
            ),
            alertAccelerationGMin: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'A lower threshold value for acceleration in g-forces.',
              }),
            ),
            alertBatteryLevelPMax: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'An upper threshold value for battery level percentage.',
              }),
            ),
            alertBatteryLevelPMin: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'A lower threshold value for battery level percentage.',
              }),
            ),
            alertPressureHpaMax: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'An upper threshold value for pressure in hectopascals.',
              }),
            ),
            alertPressureHpaMin: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'A lower threshold value for pressure in hectopascals.',
              }),
            ),
            alertRelativeHumidityMax: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'An upper threshold value for relative humidity percentage.',
              }),
            ),
            alertRelativeHumidityMin: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'A lower threshold value for relative humidity percentage.',
              }),
            ),
            alertTemperatureCMax: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'An upper threshold value for temperature in degrees Celsius.',
              }),
            ),
            alertTemperatureCMin: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'A lower threshold value for temperature in degrees Celsius.',
              }),
            ),
            alertTiltDegreeMax: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'An upper threshold value for tilt in degrees.',
              }),
            ),
            alertTiltDegreeMin: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'A lower threshold value for tilt in degrees.',
              }),
            ),
            isAttachAlertEnabled: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({ description: 'True if attach sensor alert in device is enabled.' }),
            isTamperAlertEnabled: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({ description: 'True if tamper sensor alert in device is enabled.' }),
          }).annotate({ description: 'The device sensors alarm configuration.\n' }),
          sensorLoggingConfigurations: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  samplingFrequency: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                      description:
                        'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                    }),
                  ),
                  type: Schema.Literals([
                    'acceleration',
                    'pressure',
                    'temperature',
                    'humidity',
                    'gnss',
                  ]).annotate({ description: 'Type of single sensor logging configuration' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['samplingFrequency', 'type'].includes(key)),
                ),
              ),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(5))
              .annotate({
                description: 'An array of objects that holds sensor logging configurations',
              }),
          ),
          sensorLoggingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Flag that sets sensor logging on or off' }),
          ),
          stateVersion: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description:
              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
          }),
          syncGeofences: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean value that sets efficient geofencing on or off',
            }),
          ),
          wlanConfigurations: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  password: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 8, {
                        expected: 'a string of at least 8 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 63, {
                        expected: 'a string of at most 63 characters',
                      }),
                    ).annotate({
                      description:
                        "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                    }),
                  ),
                  securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                    description: 'Selected security mode',
                  }),
                  ssid: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 32, {
                      expected: 'a string of at most 32 characters',
                    }),
                  ).annotate({
                    description:
                      'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                  }),
                  ssidIsHidden: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Flag that informs if SSID is hidden' }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
                  ),
                ),
              ),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(10))
              .annotate({ description: 'An array of objects that holds wlan configurations' }),
          ),
          wlanConnectivityEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean value that sets wlan connectivity on or off',
            }),
          ),
        }).annotate({ description: 'Contains device configuration settings.\n' }),
        timestamp: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2),
            Schema.isLessThanOrEqualTo(4102448400000),
          ).annotate({
            description:
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
          }),
        ),
      }).annotate({ description: 'The desired shadow of the device.\n' }),
      reported: Schema.optionalKey(
        Schema.Struct({
          payload: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
            }),
          ),
          position: Schema.optionalKey(
            Schema.Struct({
              accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
              }),
              alt: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                }),
              ),
              altaccuracy: Schema.optionalKey(
                Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                }),
              ),
              confidence: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(50),
                  Schema.isLessThanOrEqualTo(95),
                ).annotate({
                  description:
                    'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                }),
              ),
              floor: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'The building id' }),
                  level: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-999),
                    Schema.isLessThanOrEqualTo(999),
                  ).annotate({ description: 'The floor in the building in integer format' }),
                  name: Schema.String.annotate({ description: 'The building name' }),
                }).annotate({ description: 'The building where the measurements were taken' }),
              ),
              heading: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(359),
                ).annotate({
                  description:
                    'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                }),
              ),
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
              satellitecount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(50),
                ).annotate({
                  description:
                    "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                }),
              ),
              speed: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                }),
              ),
              timestamp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(2),
                  Schema.isLessThanOrEqualTo(4102448400000),
                ).annotate({ description: 'Timestamp of the position' }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                }),
              ),
              wlancount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(254),
                ).annotate({
                  description:
                    "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                }),
              ),
            }).annotate({ description: 'The device location' }),
          ),
          system: Schema.optionalKey(
            Schema.Struct({
              client: Schema.optionalKey(
                Schema.Struct({
                  accelerometerSensorRange: Schema.optionalKey(
                    Schema.Array(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(-1000),
                        Schema.isLessThanOrEqualTo(1000),
                      ),
                    )
                      .check(Schema.isMaxLength(5))
                      .annotate({
                        description:
                          'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                      }),
                  ),
                  diagnosticscode: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'Device diagnostics code.' }),
                  ),
                  diskquota: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'Available disk quota in kilobytes.',
                    }),
                  ),
                  firmware: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 150, {
                        expected: 'a string of at most 150 characters',
                      }),
                    ).annotate({ description: 'Device firmware version information' }),
                  ),
                  hasAccelerometerSensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'True if a device has a sensor to measure acceleration.',
                    }),
                  ),
                  hasAttachSensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                    }),
                  ),
                  hasHumiditySensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'True if a device has a sensor to measure humidity.',
                    }),
                  ),
                  hasNoBattery: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'False if a device has a battery.' }),
                  ),
                  hasPressureSensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'True if a device has a sensor to measure pressure.',
                    }),
                  ),
                  hasTamperSensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'True if a device has a sensor to detect if device is disassembled.',
                    }),
                  ),
                  hasTemperatureSensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'True if a device has a sensor to measure temperature.',
                    }),
                  ),
                  homenetwork: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        mcc: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(200),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Country Code' }),
                        ),
                        mnc: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Network Code' }),
                        ),
                        nid: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(65535),
                          ).annotate({ description: 'Network Id, NID' }),
                        ),
                        sid: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(32767),
                          ).annotate({ description: 'System Id, SID' }),
                        ),
                      }).annotate({
                        description:
                          'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                      }),
                    )
                      .check(Schema.isMaxLength(2))
                      .annotate({
                        description:
                          'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                      }),
                  ),
                  manufacturer: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 2, {
                        expected: 'a string of at least 2 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Manufacturer of the device (hardware)' }),
                  ),
                  model: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Model of the device (hardware)' }),
                  ),
                  modules: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        firmwareVersion: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 3, {
                              expected: 'a string of at least 3 characters',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 60, {
                              expected: 'a string of at most 60 characters',
                            }),
                          ).annotate({ description: 'Installed firmware version' }),
                        ),
                        manufacturer: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 2, {
                              expected: 'a string of at least 2 characters',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'Manufacturer name' }),
                        ),
                        model: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'Model or chip name' }),
                        ),
                      }).annotate({ description: 'Software information of an updateable chip.' }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Software information of all updateable chips.' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 3, {
                        expected: 'a string of at least 3 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'Name of the client software accessing the HERE API',
                    }),
                  ),
                  platform: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 3, {
                        expected: 'a string of at least 3 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'Software platform information of the device, for example operating system name and version.',
                    }),
                  ),
                  version: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 3, {
                        expected: 'a string of at least 3 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 60, {
                        expected: 'a string of at most 60 characters',
                      }),
                    ).annotate({
                      description:
                        'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                    }),
                  ),
                }).annotate({
                  description: 'Information about the client device.\n',
                  jsonSchemaExamples: [
                    {
                      accelerometerSensorRange: [2],
                      diagnosticscode: 0,
                      diskquota: 256,
                      firmware: 'heroltexx...',
                      hasAccelerometerSensor: true,
                      hasAttachSensor: true,
                      hasHumiditySensor: true,
                      hasNoBattery: false,
                      hasPressureSensor: true,
                      hasTamperSensor: true,
                      hasTemperatureSensor: true,
                      homenetwork: [],
                      manufacturer: 'Samsung',
                      model: 'SM-G930F',
                      name: 'HERE Tracker',
                      platform: 'Android',
                      version: '1.6.1',
                    },
                  ],
                }),
              ),
              computed: Schema.optionalKey(
                Schema.Struct({
                  lastMovedTimestamp: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                    }),
                  ),
                  moving: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                    }),
                  ),
                  online: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                    }),
                  ),
                  outlier: Schema.optionalKey(
                    Schema.Struct({
                      correctedPosition: Schema.optionalKey(
                        Schema.Struct({
                          accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                            description:
                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                          }),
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
                          timestamp: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(2),
                              Schema.isLessThanOrEqualTo(4102448400000),
                            ).annotate({
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                            }),
                          ),
                        }).annotate({
                          description: 'HERE Tracking estimate of more correct position.',
                        }),
                      ),
                      reason: Schema.String.annotate({
                        description: 'Reason why position was considered to be an outlier.',
                      }),
                    }).annotate({
                      description:
                        'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                    }),
                  ),
                }).annotate({
                  description: 'Values computed by HERE Tracking based on other data available.',
                }),
              ),
              iccid: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 18, {
                    expected: 'a string of at least 18 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 22, {
                    expected: 'a string of at most 22 characters',
                  }),
                ).annotate({ description: 'SIM card integrated circuit card identifier (ICCID)' }),
              ),
              imsi: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
                  description: "The IMSI of the device's SIM card.\n",
                  jsonSchemaExamples: ['123456789012345'],
                }),
              ),
              mode: Schema.optionalKey(
                Schema.Literals(['unknown', 'normal', 'flight', 'transport', 'sleep']).annotate({
                  description:
                    "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                }),
              ),
              phoneNumber: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
                  description:
                    'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                  jsonSchemaExamples: ['+491234567890'],
                }),
              ),
              reportedSensorData: Schema.optionalKey(
                Schema.Struct({
                  accelerationG: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-100),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({ description: 'A g-force value of acceleration.' }),
                  ),
                  batteryIsCharging: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'True if device battery is charging.' }),
                  ),
                  batteryLevel: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({ description: 'A value of percentage battery level.' }),
                  ),
                  deviceIsAttached: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'True if device is attached to an object.',
                    }),
                  ),
                  deviceIsStationary: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: "True if device hasn't detected movement.",
                    }),
                  ),
                  deviceIsTampered: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'True if device is tampered.' }),
                  ),
                  pressureHpa: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(300),
                      Schema.isLessThanOrEqualTo(1500),
                    ).annotate({ description: 'A value of pressure in hectopascal.' }),
                  ),
                  relativeHumidity: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({ description: 'A value of relative humidity in percent.' }),
                  ),
                  temperatureC: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-70),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({ description: 'A value of temperature in celcius.' }),
                  ),
                  tiltDegree: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'A value of tilt in degrees.' }),
                  ),
                }).annotate({
                  description: 'The last known device sensor data reported by the device.\n',
                }),
              ),
              stateVersion: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                }),
              ),
            }).annotate({
              description:
                'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2),
              Schema.isLessThanOrEqualTo(4102448400000),
            ).annotate({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
            }),
          ),
        }).annotate({
          description:
            'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
        }),
      ),
    }).annotate({ description: 'The data that Shadows persists for each device.\n' }),
    externalId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    trackingId: Schema.optionalKey(
      Schema.String.check(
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
    ),
  }),
)
  .annotate({
    jsonSchemaExamples: [
      [
        {
          body: {
            desired: {},
            reported: {
              position: { accuracy: 30, lat: 40, lng: 30.2 },
              system: { phoneNumber: '+4917012345' },
            },
          },
          statusCode: 200,
          trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
        },
        { statusCode: 404, trackingId: 'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85' },
      ],
    ],
  })
  .annotate({ identifier: 'responseRetrieveBatch' })

export type ResponseRetrieveBatch = Schema.Schema.Type<typeof ResponseRetrieveBatchSchema>

export const ResponseRuleByJsonSchema = Schema.Struct({
  rule: Schema.Union([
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
        geofenceId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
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
  ruleId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Must be a valid UUIDv4.\n',
  }),
}).annotate({ identifier: 'responseRuleByJson' })

export type ResponseRuleByJson = Schema.Schema.Type<typeof ResponseRuleByJsonSchema>

export const ResponseRulesByJsonSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
    items: Schema.Array(
      Schema.Struct({
        rule: Schema.Union([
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
        ruleId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Must be a valid UUIDv4.\n',
        }),
      }),
    ),
    limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['count', 'items', 'limit', 'nextPageToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'responseRulesByJson' })

export type ResponseRulesByJson = Schema.Schema.Type<typeof ResponseRulesByJsonSchema>

export const ResponseSegmentBodySchema = Schema.StructWithRest(
  Schema.Struct({
    calculatedEta: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Calculated  ETA for the segment' }),
    ),
    calculatedEtd: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Calculated ETD for the segment' }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp indicating when this segment created' }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the segment' }),
    ),
    destination: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Destination location of this segment' }),
    ),
    endedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp indicating when this segment ended' }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the segment' }),
    ),
    origin: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Origin location of this segment' }),
    ),
    providedEta: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'User provided ETA for the segment' }),
    ),
    providedEtd: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'User provided ETD for the segment' }),
    ),
    segmentId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Segment ID' }),
    ),
    startedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp indicating when this segment started' }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
        description: 'Status of the segment',
      }),
    ),
    trackingId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      }),
    ),
    transportMode: Schema.optionalKey(
      Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
        description: 'Transport mode of the segment',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'calculatedEta',
          'calculatedEtd',
          'createdAt',
          'description',
          'destination',
          'endedAt',
          'name',
          'origin',
          'providedEta',
          'providedEtd',
          'segmentId',
          'startedAt',
          'status',
          'trackingId',
          'transportMode',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Segment details',
    jsonSchemaExamples: [
      {
        description: 'From factory to port',
        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
        endedAt: '2020-05-27T11:40:01Z',
        name: 'Truck transport',
        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
        segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
        startedAt: '2020-05-27T11:40:01Z',
        status: 'pending',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
    ],
  })
  .annotate({ identifier: 'responseSegmentBody' })

export type ResponseSegmentBody = Schema.Schema.Type<typeof ResponseSegmentBodySchema>

export const ResponseSegmentPlanBodySchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the segment' }),
    ),
    destination: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Destination location of this segment' }),
    ),
    durationS: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Segment duration in seconds.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the segment' }),
    ),
    origin: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Origin location of this segment' }),
    ),
    segmentPlanId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: 'Segment plan ID' }),
    ),
    trackingId: Schema.optionalKey(
      Schema.String.check(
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
    ),
    transportMode: Schema.optionalKey(
      Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
        description: 'Transport mode of the segment',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'destination',
          'durationS',
          'name',
          'origin',
          'segmentPlanId',
          'trackingId',
          'transportMode',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Segment plan details',
    jsonSchemaExamples: [
      {
        description: 'From factory to port',
        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
        durationS: 28800,
        name: 'Truck transport',
        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
        segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
    ],
  })
  .annotate({ identifier: 'responseSegmentPlanBody' })

export type ResponseSegmentPlanBody = Schema.Schema.Type<typeof ResponseSegmentPlanBodySchema>

export const ResponseSegmentsWithShipmentIdSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Number of items returned in the response' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        calculatedEta: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Calculated  ETA for the segment' }),
        ),
        calculatedEtd: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Calculated ETD for the segment' }),
        ),
        createdAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Timestamp indicating when this segment created' }),
        ),
        description: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({ description: 'Description of the segment' }),
        ),
        destination: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Destination location of this segment' }),
        ),
        endedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Timestamp indicating when this segment ended' }),
        ),
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Name of the segment' }),
        ),
        origin: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Origin location of this segment' }),
        ),
        providedEta: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'User provided ETA for the segment' }),
        ),
        providedEtd: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'User provided ETD for the segment' }),
        ),
        segmentId: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Segment ID' }),
        ),
        shipmentId: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
        ),
        startedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Timestamp indicating when this segment started' }),
        ),
        status: Schema.optionalKey(
          Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
            description: 'Status of the segment',
          }),
        ),
        trackingId: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        ),
        transportMode: Schema.optionalKey(
          Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
            description: 'Transport mode of the segment',
          }),
        ),
      }).annotate({ description: 'Segment details with shipmentId' }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum number of items as specified in request' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
  ),
}).annotate({ identifier: 'responseSegmentsWithShipmentId' })

export type ResponseSegmentsWithShipmentId = Schema.Schema.Type<
  typeof ResponseSegmentsWithShipmentIdSchema
>

export const ResponseSensorRuleByJsonSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
  name: Schema.optionalKey(Schema.String),
  range: Schema.optionalKey(
    Schema.Struct({
      begin: Schema.Number.annotate({ description: 'The lower threshold value.' }),
      end: Schema.Number.annotate({ description: 'The upper threshold value.' }),
    }),
  ),
  threshold: Schema.optionalKey(
    Schema.Struct({ value: Schema.Number.annotate({ description: 'Threshold value' }) }),
  ),
  type: Schema.Literals([
    'attach',
    'battery',
    'humidity',
    'pressure',
    'tamper',
    'temperature',
    'acceleration',
  ]).annotate({ description: 'The sensor type.' }),
})
  .annotate({ description: 'Response body contains a single sensor rule object' })
  .annotate({ identifier: 'responseSensorRuleByJson' })

export type ResponseSensorRuleByJson = Schema.Schema.Type<typeof ResponseSensorRuleByJsonSchema>

export const ResponseSensorRulesByJsonSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
          name: Schema.optionalKey(Schema.String),
          range: Schema.optionalKey(
            Schema.Struct({
              begin: Schema.Number.annotate({ description: 'The lower threshold value.' }),
              end: Schema.Number.annotate({ description: 'The upper threshold value.' }),
            }),
          ),
          threshold: Schema.optionalKey(
            Schema.Struct({ value: Schema.Number.annotate({ description: 'Threshold value' }) }),
          ),
          type: Schema.Literals([
            'attach',
            'battery',
            'humidity',
            'pressure',
            'tamper',
            'temperature',
            'acceleration',
          ]).annotate({ description: 'The sensor type.' }),
        }).annotate({ description: 'Response body contains a single sensor rule object' }),
      ),
    ),
  }).fields,
})
  .annotate({
    description:
      'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
  })
  .annotate({ identifier: 'responseSensorRulesByJson' })

export type ResponseSensorRulesByJson = Schema.Schema.Type<typeof ResponseSensorRulesByJsonSchema>

export const ResponseShipmentBodySchema = Schema.StructWithRest(
  Schema.Struct({
    autoStart: Schema.Boolean.annotate({
      description:
        'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
    }),
    calculatedEta: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Calculated  ETA for the shipment' }),
    ),
    calculatedEtd: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Calculated ETD for the shipment' }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp indicating when the shipment has been created' }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the shipment' }),
    ),
    endedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp indicating when the shipment ended' }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the shipment' }),
    ),
    providedEta: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'User provided ETA for the shipment' }),
    ),
    providedEtd: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'User provided ETD for the shipment' }),
    ),
    ruleIds: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
    ),
    segments: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          calculatedEta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Calculated  ETA for the segment' }),
          ),
          calculatedEtd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Calculated ETD for the segment' }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Timestamp indicating when this segment created' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the segment' }),
          ),
          destination: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Destination location of this segment' }),
          ),
          endedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Timestamp indicating when this segment ended' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the segment' }),
          ),
          origin: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Origin location of this segment' }),
          ),
          providedEta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'User provided ETA for the segment' }),
          ),
          providedEtd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'User provided ETD for the segment' }),
          ),
          segmentId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Segment ID' }),
          ),
          startedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Timestamp indicating when this segment started' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
              description: 'Status of the segment',
            }),
          ),
          trackingId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            }),
          ),
          transportMode: Schema.optionalKey(
            Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
              description: 'Transport mode of the segment',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'calculatedEta',
                'calculatedEtd',
                'createdAt',
                'description',
                'destination',
                'endedAt',
                'name',
                'origin',
                'providedEta',
                'providedEtd',
                'segmentId',
                'startedAt',
                'status',
                'trackingId',
                'transportMode',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          description: 'Segment details',
          jsonSchemaExamples: [
            {
              description: 'From factory to port',
              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              endedAt: '2020-05-27T11:40:01Z',
              name: 'Truck transport',
              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
              segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
              startedAt: '2020-05-27T11:40:01Z',
              status: 'pending',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
        }),
    ).annotate({ description: 'Array containing the segment details' }),
    shipmentId: Schema.String.check(
      Schema.isPattern(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Shipment ID' }),
    shipmentPlanId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
        ),
      ).annotate({ description: "A shipment plan's id that the shipment was generated from." }),
    ),
    startedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp indicating when the shipment started' }),
    ),
    status: Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
      description: 'Status of the shipment',
    }),
    subShipment: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Flag telling if shipment is a subShipment.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'autoStart',
          'calculatedEta',
          'calculatedEtd',
          'createdAt',
          'description',
          'endedAt',
          'name',
          'providedEta',
          'providedEtd',
          'ruleIds',
          'segments',
          'shipmentId',
          'shipmentPlanId',
          'startedAt',
          'status',
          'subShipment',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Shipment details',
    jsonSchemaExamples: [
      {
        autoStart: true,
        description: 'A shipment consisting of one segment',
        name: 'From Portugal to Panama',
        ruleIds: ['712dde2c-20e6-4903-82f1-0beb0dd9e4bd', '6d1da24b-5187-42ab-9eb5-1e43c61b6bae'],
        segments: [
          {
            description: 'From factory to port',
            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            endedAt: '2020-05-27T11:40:01Z',
            name: 'Truck transport',
            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
            segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
            startedAt: '2020-05-27T11:40:01Z',
            status: 'pending',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
        ],
        shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
        shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a',
        status: 'pending',
        subShipment: false,
      },
    ],
  })
  .annotate({ identifier: 'responseShipmentBody' })

export type ResponseShipmentBody = Schema.Schema.Type<typeof ResponseShipmentBodySchema>

export const ResponseShipmentPlanSchema = Schema.StructWithRest(
  Schema.Struct({
    autoStart: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description:
        'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
    }),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Timestamp indicating when the shipment plan has been created' }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the shipment' }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the shipment' }),
    ),
    ruleIds: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
    ),
    segments: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the segment' }),
          ),
          destination: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Destination location of this segment' }),
          ),
          durationS: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Segment duration in seconds.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the segment' }),
          ),
          origin: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Origin location of this segment' }),
          ),
          segmentPlanId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Segment plan ID' }),
          ),
          trackingId: Schema.optionalKey(
            Schema.String.check(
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
          ),
          transportMode: Schema.optionalKey(
            Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
              description: 'Transport mode of the segment',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'description',
                'destination',
                'durationS',
                'name',
                'origin',
                'segmentPlanId',
                'trackingId',
                'transportMode',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          description: 'Segment plan details',
          jsonSchemaExamples: [
            {
              description: 'From factory to port',
              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              durationS: 28800,
              name: 'Truck transport',
              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
              segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
        }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(20))
      .annotate({
        description: 'Array of objects each defining the origin and destination of the segment',
      }),
    shipmentPlanId: Schema.String.check(
      Schema.isPattern(
        /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    ).annotate({ description: 'Shipment plan ID' }),
    subShipment: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Flag telling if shipment is a subShipment.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'autoStart',
          'createdAt',
          'description',
          'name',
          'ruleIds',
          'segments',
          'shipmentPlanId',
          'subShipment',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        autoStart: true,
        createdAt: '2020-05-27T11:40:01Z',
        description: 'A shipment consisting of four segments',
        name: 'From Portugal to Panama',
        ruleIds: ['49716c18-9858-40bb-842a-15bf2ed02c64', 'ccc540b3-b2c8-4914-b00f-de518cb56e75'],
        segments: [
          {
            description: 'From factory to port',
            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            durationS: 10800,
            name: 'Truck transport',
            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
            segmentPlanId: 'e19cec4f-445e-41d0-9f0e-d1304ea707d1',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
          {
            description: 'From port to another port',
            destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
            durationS: 129600,
            name: 'Marine transport',
            origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            segmentPlanId: '6c668d6b-1eeb-46c2-ba12-31265c346c04',
            trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
            transportMode: 'sea',
          },
          {
            description: 'From port to storage',
            destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
            durationS: 7200,
            name: 'Truck transport',
            origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
            segmentPlanId: 'b331cc64-0c83-4347-8a08-bf984675832f',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
        ],
        shipmentPlanId: 'SHPP-730b08fe-ec44-4e6f-b2b0-1d3cc264981c',
        subShipment: false,
      },
    ],
  })
  .annotate({ identifier: 'responseShipmentPlan' })

export type ResponseShipmentPlan = Schema.Schema.Type<typeof ResponseShipmentPlanSchema>

export const ResponseShipmentsAssociatedWithRuleSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(
            /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
          ),
        ).annotate({ description: 'Shipment ID' }),
      ).annotate({ description: 'Array of shipment IDs' }),
    ),
  }).fields,
})
  .annotate({
    description:
      'Response body contains an array of shipment IDs, count indicating the number of returned devices,\nand pageToken if available. If no shipments are found, an object with empty data array is returned.\n',
  })
  .annotate({ identifier: 'responseShipmentsAssociatedWithRule' })

export type ResponseShipmentsAssociatedWithRule = Schema.Schema.Type<
  typeof ResponseShipmentsAssociatedWithRuleSchema
>

export const ResponseTelemetrySchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
    }),
  ),
  system: Schema.Struct({
    detectOutliers: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'A boolean value that sets outlier detection on or off',
      }),
    ),
    disableTracking: Schema.optionalKey(
      Schema.Struct({
        periods: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              begin: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(2),
                  Schema.isLessThanOrEqualTo(4102448400000),
                ).annotate({
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                }),
              ),
              end: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(2),
                  Schema.isLessThanOrEqualTo(4102448400000),
                ).annotate({
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                }),
              ),
            }),
          )
            .check(Schema.isMinLength(0), Schema.isMaxLength(1))
            .annotate({
              description:
                'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
            }),
        ),
        position: Schema.optionalKey(
          Schema.Union([
            Schema.Literal('all').annotate({
              description:
                'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
            }),
            Schema.Array(
              Schema.Literals([
                'bt',
                'country',
                'gsm',
                'wcdma',
                'tdscdma',
                'lte',
                'cdma',
                'wlan',
                'gps',
              ]).annotate({
                description:
                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
              }),
            ).check(Schema.isMinLength(1)),
            Schema.Literal('').annotate({
              description:
                'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
            }),
          ]).annotate({ description: 'Define position methods to be disabled' }),
        ),
        sensors: Schema.optionalKey(
          Schema.Union([
            Schema.Literal('all').annotate({
              description:
                'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
            }),
            Schema.Array(
              Schema.Literals([
                'accelerationG',
                'deviceIsAttached',
                'deviceIsStationary',
                'batteryIsCharging',
                'batteryLevel',
                'pressureHpa',
                'relativeHumidity',
                'deviceIsTampered',
                'temperatureC',
                'tiltDegree',
              ]).annotate({
                description:
                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
              }),
            ).check(Schema.isMinLength(1)),
            Schema.Literal('').annotate({
              description:
                'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
            }),
          ]).annotate({ description: 'Define sensors to be disabled' }),
        ),
      }).annotate({
        description:
          'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
      }),
    ),
    lastModifiedGeofenceTimestamp: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(4102448400000),
    ).annotate({
      description:
        "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
    }),
    rate: Schema.optionalKey(
      Schema.Struct({
        distanceM: Schema.optionalKey(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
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
      }).annotate({
        description:
          'This can be used to specify the rates at which the device performs certain tasks.',
      }),
    ),
    sensorAlarmConfig: Schema.Struct({
      alertAccelerationGMax: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'An upper threshold value for acceleration in g-forces.',
        }),
      ),
      alertAccelerationGMin: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'A lower threshold value for acceleration in g-forces.',
        }),
      ),
      alertBatteryLevelPMax: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'An upper threshold value for battery level percentage.',
        }),
      ),
      alertBatteryLevelPMin: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'A lower threshold value for battery level percentage.',
        }),
      ),
      alertPressureHpaMax: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'An upper threshold value for pressure in hectopascals.',
        }),
      ),
      alertPressureHpaMin: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'A lower threshold value for pressure in hectopascals.',
        }),
      ),
      alertRelativeHumidityMax: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'An upper threshold value for relative humidity percentage.',
        }),
      ),
      alertRelativeHumidityMin: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'A lower threshold value for relative humidity percentage.',
        }),
      ),
      alertTemperatureCMax: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'An upper threshold value for temperature in degrees Celsius.',
        }),
      ),
      alertTemperatureCMin: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'A lower threshold value for temperature in degrees Celsius.',
        }),
      ),
      alertTiltDegreeMax: Schema.optionalKey(
        Schema.Number.annotate({ description: 'An upper threshold value for tilt in degrees.' }),
      ),
      alertTiltDegreeMin: Schema.optionalKey(
        Schema.Number.annotate({ description: 'A lower threshold value for tilt in degrees.' }),
      ),
      isAttachAlertEnabled: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'True if attach sensor alert in device is enabled.' }),
      isTamperAlertEnabled: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'True if tamper sensor alert in device is enabled.' }),
    }).annotate({ description: 'The device sensors alarm configuration.\n' }),
    sensorLoggingConfigurations: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            samplingFrequency: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                description:
                  'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
              }),
            ),
            type: Schema.Literals([
              'acceleration',
              'pressure',
              'temperature',
              'humidity',
              'gnss',
            ]).annotate({ description: 'Type of single sensor logging configuration' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['samplingFrequency', 'type'].includes(key)),
          ),
        ),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(5))
        .annotate({ description: 'An array of objects that holds sensor logging configurations' }),
    ),
    sensorLoggingEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Flag that sets sensor logging on or off' }),
    ),
    stateVersion: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
    }),
    syncGeofences: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'A boolean value that sets efficient geofencing on or off',
      }),
    ),
    wlanConfigurations: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            password: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 63, {
                  expected: 'a string of at most 63 characters',
                }),
              ).annotate({
                description:
                  "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
              }),
            ),
            securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
              description: 'Selected security mode',
            }),
            ssid: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({
              description:
                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
            }),
            ssidIsHidden: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Flag that informs if SSID is hidden' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
            ),
          ),
        ),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(10))
        .annotate({ description: 'An array of objects that holds wlan configurations' }),
    ),
    wlanConnectivityEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'A boolean value that sets wlan connectivity on or off',
      }),
    ),
  }).annotate({ description: 'Contains device configuration settings.\n' }),
  timestamp: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(4102448400000),
    ).annotate({
      description:
        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
    }),
  ),
})
  .annotate({ description: 'The desired shadow of the device.\n' })
  .annotate({ identifier: 'responseTelemetry' })

export type ResponseTelemetry = Schema.Schema.Type<typeof ResponseTelemetrySchema>

export const ResponseTokenSchema = Schema.Struct({
  accessToken: Schema.optionalKey(Schema.String),
  expiresIn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({
    jsonSchemaExamples: [
      {
        accessToken:
          'h1.ySDEpBjW2fXM0Nk1IyBohA.6YOv1MfQUd1K7MCg9elZrrVTT5fKfqYECYUrD7Y77d-p9KqIZrVfjpIrkMqVC9MmfUILOm7xk7VuhCH59o0oLJCl6M8Q8cGHTKVrPcpqiEzUQKs7pSZXxVbIui0O5caUgJ3GHrS1X4aZQuB1KSsngvWMcIz0M0a4g4x8bICUHNRbISbQOWNTc7CcxRIJegIlj24dUawrhtnuQh50JUUY2pHYpSh_t8R0AVkm8JO-WEtWW3SZiLa30IR0gz2121vlRjdNolnJYsuJzHoaEKEkrMj9ffybtcBVWo9dkY1qmDQ-DRg_loVenJK45kjHJijkQ902r_vhH8jtoXTrZ1RBFHuZtwLW8xXBw70BCWPu4OYGgthjaq61mpE8iP1s7MG7gbAiW_S249aaoWMUxQN6djw8cNoTP6YPM-ivSieRMxwPl56mhRQ5GRjQa8AYkuOvoCFg-LCMIxTYhrDZM4HFWQ.duHFPjvWUQbdArCL5CU7bTowK5fD07ro83r6CRWjuB_1TK2VyO1lvfNFZIZePWLyTlN0y9uqD7Uro6t87h_a0zfpeU8_529KrB9vgpcBARF5LGBo8Rh7y2islYxCGJ2pAxHADtxkfiZ8TCoEatg0F3jkeggOl8YUFkeaI2g7WtnhZwrXBwW9QizQH3EM_Djnu66-kv_aM-uddpzZJJ7CmrJiwhucaEJeYRDSpuzzZWT6_NwBg6_xLjyseCv5AGs8EmsuStCFP0Ey7UDIqo9V2RA9uDP64Q0mvEw3EUTHmJGHF_8E2s4iIpjKJCvUGsGYAy8XrjeW10EBAMkfrn6cwA',
        expiresIn: 86399,
      },
    ],
  })
  .annotate({ identifier: 'responseToken' })

export type ResponseToken = Schema.Schema.Type<typeof ResponseTokenSchema>

export const ResponseTokenExchangeSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Project-scoped access token.' }),
  ),
  expiresIn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
    }),
  ),
  issuedTokenType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of token issued when grantType is "urn:ietf:params:oauth:grant-type:token-exchange".',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
    }),
  ),
  tokenType: Schema.optionalKey(
    Schema.String.annotate({ description: "The token type is 'Bearer'." }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
        expiresIn: 86400,
        issuedTokenType: 'urn:ietf:params:oauth:token-type:access_token',
        scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
        tokenType: 'Bearer',
      },
    ],
  })
  .annotate({ identifier: 'responseTokenExchange' })

export type ResponseTokenExchange = Schema.Schema.Type<typeof ResponseTokenExchangeSchema>

export const ResponseTracesSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(1000)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({}).fields,
  ...Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          payload: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
            }),
          ),
          position: Schema.optionalKey(
            Schema.Struct({
              accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
              }),
              alt: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                }),
              ),
              altaccuracy: Schema.optionalKey(
                Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                }),
              ),
              confidence: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(50),
                  Schema.isLessThanOrEqualTo(95),
                ).annotate({
                  description:
                    'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                }),
              ),
              floor: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'The building id' }),
                  level: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-999),
                    Schema.isLessThanOrEqualTo(999),
                  ).annotate({ description: 'The floor in the building in integer format' }),
                  name: Schema.String.annotate({ description: 'The building name' }),
                }).annotate({ description: 'The building where the measurements were taken' }),
              ),
              heading: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(359),
                ).annotate({
                  description:
                    'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                }),
              ),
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
              satellitecount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(50),
                ).annotate({
                  description:
                    "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                }),
              ),
              speed: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                }),
              ),
              timestamp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(2),
                  Schema.isLessThanOrEqualTo(4102448400000),
                ).annotate({ description: 'Timestamp of the position' }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                }),
              ),
              wlancount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(254),
                ).annotate({
                  description:
                    "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                }),
              ),
            }).annotate({ description: 'The device location' }),
          ),
          serverTimestamp: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2),
              Schema.isLessThanOrEqualTo(4102448400000),
            ).annotate({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThis describes when the measurements were processed by the backend.\n',
            }),
          ),
          system: Schema.optionalKey(
            Schema.Struct({
              client: Schema.optionalKey(
                Schema.Struct({
                  accelerometerSensorRange: Schema.optionalKey(
                    Schema.Array(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(-1000),
                        Schema.isLessThanOrEqualTo(1000),
                      ),
                    )
                      .check(Schema.isMaxLength(5))
                      .annotate({
                        description:
                          'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                      }),
                  ),
                  diagnosticscode: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'Device diagnostics code.' }),
                  ),
                  diskquota: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'Available disk quota in kilobytes.',
                    }),
                  ),
                  firmware: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 150, {
                        expected: 'a string of at most 150 characters',
                      }),
                    ).annotate({ description: 'Device firmware version information' }),
                  ),
                  hasAccelerometerSensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'True if a device has a sensor to measure acceleration.',
                    }),
                  ),
                  hasAttachSensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                    }),
                  ),
                  hasHumiditySensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'True if a device has a sensor to measure humidity.',
                    }),
                  ),
                  hasNoBattery: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'False if a device has a battery.' }),
                  ),
                  hasPressureSensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'True if a device has a sensor to measure pressure.',
                    }),
                  ),
                  hasTamperSensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'True if a device has a sensor to detect if device is disassembled.',
                    }),
                  ),
                  hasTemperatureSensor: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'True if a device has a sensor to measure temperature.',
                    }),
                  ),
                  homenetwork: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        mcc: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(200),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Country Code' }),
                        ),
                        mnc: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(999),
                          ).annotate({ description: 'Mobile Network Code' }),
                        ),
                        nid: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(65535),
                          ).annotate({ description: 'Network Id, NID' }),
                        ),
                        sid: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(32767),
                          ).annotate({ description: 'System Id, SID' }),
                        ),
                      }).annotate({
                        description:
                          'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                      }),
                    )
                      .check(Schema.isMaxLength(2))
                      .annotate({
                        description:
                          'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                      }),
                  ),
                  manufacturer: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 2, {
                        expected: 'a string of at least 2 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Manufacturer of the device (hardware)' }),
                  ),
                  model: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Model of the device (hardware)' }),
                  ),
                  modules: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        firmwareVersion: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 3, {
                              expected: 'a string of at least 3 characters',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 60, {
                              expected: 'a string of at most 60 characters',
                            }),
                          ).annotate({ description: 'Installed firmware version' }),
                        ),
                        manufacturer: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 2, {
                              expected: 'a string of at least 2 characters',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'Manufacturer name' }),
                        ),
                        model: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'Model or chip name' }),
                        ),
                      }).annotate({ description: 'Software information of an updateable chip.' }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({ description: 'Software information of all updateable chips.' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 3, {
                        expected: 'a string of at least 3 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'Name of the client software accessing the HERE API',
                    }),
                  ),
                  platform: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 3, {
                        expected: 'a string of at least 3 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'Software platform information of the device, for example operating system name and version.',
                    }),
                  ),
                  version: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 3, {
                        expected: 'a string of at least 3 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 60, {
                        expected: 'a string of at most 60 characters',
                      }),
                    ).annotate({
                      description:
                        'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                    }),
                  ),
                }).annotate({
                  description: 'Information about the client device.\n',
                  jsonSchemaExamples: [
                    {
                      accelerometerSensorRange: [2],
                      diagnosticscode: 0,
                      diskquota: 256,
                      firmware: 'heroltexx...',
                      hasAccelerometerSensor: true,
                      hasAttachSensor: true,
                      hasHumiditySensor: true,
                      hasNoBattery: false,
                      hasPressureSensor: true,
                      hasTamperSensor: true,
                      hasTemperatureSensor: true,
                      homenetwork: [],
                      manufacturer: 'Samsung',
                      model: 'SM-G930F',
                      name: 'HERE Tracker',
                      platform: 'Android',
                      version: '1.6.1',
                    },
                  ],
                }),
              ),
              computed: Schema.optionalKey(
                Schema.Struct({
                  moving: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                    }),
                  ),
                  outlier: Schema.optionalKey(
                    Schema.Struct({
                      correctedPosition: Schema.optionalKey(
                        Schema.Struct({
                          accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                            description:
                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                          }),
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
                          timestamp: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(2),
                              Schema.isLessThanOrEqualTo(4102448400000),
                            ).annotate({
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                            }),
                          ),
                        }).annotate({
                          description: 'HERE Tracking estimate of more correct position.',
                        }),
                      ),
                      reason: Schema.String.annotate({
                        description: 'Reason why position was considered to be an outlier.',
                      }),
                    }).annotate({
                      description:
                        'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                    }),
                  ),
                }).annotate({
                  description: 'Values computed by HERE Tracking based on other data available.',
                }),
              ),
              iccid: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 18, {
                    expected: 'a string of at least 18 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 22, {
                    expected: 'a string of at most 22 characters',
                  }),
                ).annotate({ description: 'SIM card integrated circuit card identifier (ICCID)' }),
              ),
              imsi: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
                  description: "The IMSI of the device's SIM card.\n",
                  jsonSchemaExamples: ['123456789012345'],
                }),
              ),
              mode: Schema.optionalKey(
                Schema.Literals(['unknown', 'normal', 'flight', 'transport', 'sleep']).annotate({
                  description:
                    "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                }),
              ),
              phoneNumber: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
                  description:
                    'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                  jsonSchemaExamples: ['+491234567890'],
                }),
              ),
              reportedSensorData: Schema.optionalKey(
                Schema.Struct({
                  accelerationG: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-100),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({ description: 'A g-force value of acceleration.' }),
                  ),
                  batteryIsCharging: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'True if device battery is charging.' }),
                  ),
                  batteryLevel: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({ description: 'A value of percentage battery level.' }),
                  ),
                  deviceIsAttached: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'True if device is attached to an object.',
                    }),
                  ),
                  deviceIsStationary: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: "True if device hasn't detected movement.",
                    }),
                  ),
                  deviceIsTampered: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'True if device is tampered.' }),
                  ),
                  pressureHpa: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(300),
                      Schema.isLessThanOrEqualTo(1500),
                    ).annotate({ description: 'A value of pressure in hectopascal.' }),
                  ),
                  relativeHumidity: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({ description: 'A value of relative humidity in percent.' }),
                  ),
                  temperatureC: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-70),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({ description: 'A value of temperature in celcius.' }),
                  ),
                  tiltDegree: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'A value of tilt in degrees.' }),
                  ),
                }).annotate({
                  description: 'The last known device sensor data reported by the device.\n',
                }),
              ),
              stateVersion: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                }),
              ),
            }).annotate({
              description:
                'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2),
              Schema.isLessThanOrEqualTo(4102448400000),
            ).annotate({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
            }),
          ),
          trackingDisabled: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'position',
                'sensors',
                'bt',
                'country',
                'gsm',
                'wcdma',
                'tdscdma',
                'lte',
                'cdma',
                'wlan',
                'gps',
                'accelerationG',
                'deviceIsAttached',
                'deviceIsStationary',
                'batteryIsCharging',
                'batteryLevel',
                'pressureHpa',
                'relativeHumidity',
                'deviceIsTampered',
                'temperatureC',
                'tiltDegree',
              ]),
            ).annotate({
              description:
                'Array containing the properties that were removed from the original device data as per disableTracking property in the device shadow. `position` refers to all positioning data and `sensors` to all reported sensor data.\n',
            }),
          ),
        }).annotate({ description: 'A trace sample reported by the device.' }),
      ),
    ),
  }).fields,
})
  .annotate({
    description:
      'The response body contains an array of traces, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no traces are found, an object with an empty data array is returned.\n\nTraces are sorted in descending order based on their timestamps.\n',
    jsonSchemaExamples: [
      {
        count: 2,
        data: [
          {
            payload: {},
            position: {
              accuracy: '25',
              alt: '86',
              altaccuracy: '96',
              lat: '52.4988217',
              lng: '13.35170005',
            },
            serverTimestamp: 1451425709682,
            system: {
              client: {
                firmware: '10.1.1',
                hasAttachSensor: true,
                hasHumiditySensor: true,
                hasPressureSensor: true,
                hasTamperSensor: true,
                hasTemperatureSensor: true,
                manufacturer: 'CONCOX',
                model: 'AT4H',
                name: 'MT2503',
                platform: 'MT6261',
                version: '10.0.16',
              },
              reportedSensorData: {
                batteryLevel: 100,
                deviceIsAttached: true,
                deviceIsStationary: true,
                deviceIsTampered: false,
                pressureHpa: 994.342,
                relativeHumidity: 31.39,
                temperatureC: 24.48,
              },
            },
            timestamp: 1451425708571,
          },
          {
            payload: {
              refAppData: {
                batteryState: { charging: false, level: 61, temperature: 26.9 },
                nwpos: true,
              },
            },
            position: {
              accuracy: '25',
              alt: '86',
              altaccuracy: '96',
              lat: '52.4988217',
              lng: '13.35170005',
            },
            serverTimestamp: 1451425710434,
            system: {
              reportedSensorData: {
                batteryLevel: 100,
                deviceIsAttached: true,
                deviceIsStationary: true,
                deviceIsTampered: false,
                pressureHpa: 994.416,
                relativeHumidity: 31.37,
                temperatureC: 24.46,
              },
            },
            timestamp: 1451425708216,
          },
        ],
        pageToken: '1490376144514',
      },
    ],
  })
  .annotate({ identifier: 'responseTraces' })

export type ResponseTraces = Schema.Schema.Type<typeof ResponseTracesSchema>

export const ResponseTrackingIdSchema = Schema.StructWithRest(
  Schema.Struct({
    appId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 8, {
          expected: 'a string of at least 8 characters',
        }),
      ).annotate({
        description: 'Virtual device application ID, only present when the device is virtual',
      }),
    ),
    externalId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    trackingId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['appId', 'externalId', 'trackingId'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] })
  .annotate({ identifier: 'responseTrackingId' })

export type ResponseTrackingId = Schema.Schema.Type<typeof ResponseTrackingIdSchema>

export const ResponseTransitionsSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            geofence: Schema.optionalKey(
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
                    }).annotate({
                      description: 'The coordinates of the center point of the circle.',
                    }),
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
                          ).annotate({
                            description: 'The floor of the geofence in integer format',
                          }),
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
                  }).annotate({
                    description: 'An object that defines the area of a circular geofence',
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
                          ).annotate({
                            description: 'The floor of the geofence in integer format',
                          }),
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
                            ).annotate({
                              description: 'The floor of the geofence in integer format',
                            }),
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
                    }).annotate({
                      description: 'An object that defines the area of a POI geofence.',
                    }),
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
            geofenceId: Schema.String.check(Schema.isUUID()).annotate({
              description: 'Must be a valid UUIDv4.\n',
            }),
            inOut: Schema.Literals(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE']),
            notificationStatus: Schema.Literals(['SENT', 'NOT_SENT']),
            timestamp: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2),
              Schema.isLessThanOrEqualTo(4102448400000),
            ).annotate({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
            trackingId: Schema.String.check(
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
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'geofence',
                  'geofenceId',
                  'inOut',
                  'notificationStatus',
                  'timestamp',
                  'trackingId',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
            jsonSchemaExamples: [
              {
                geofence:
                  '{ "name": "Berlin Office", "type": "circle", "definition": { "center": { "lat": 52.5308398, "lng": 13.38490035}, "radius": 100 }, "description": "An area in berlin" }',
                geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                inOut: 'PING_IN_FENCE',
                notificationStatus: 'NOT_SENT',
                timestamp: 1499258057036,
                trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
              },
            ],
          }),
      ),
    ),
  }).fields,
})
  .annotate({
    description:
      'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
    jsonSchemaExamples: [
      {
        count: 2,
        data: [
          {
            geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
            inOut: 'PING_OUTSIDE_FENCE',
            notificationStatus: 'SENT',
            timestamp: 1499258184142,
            trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
          },
          {
            geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
            inOut: 'PING_IN_FENCE',
            notificationStatus: 'NOT_SENT',
            timestamp: 1499258057035,
            trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
          },
        ],
        pageToken: '1234abcd',
      },
    ],
  })
  .annotate({ identifier: 'responseTransitions' })

export type ResponseTransitions = Schema.Schema.Type<typeof ResponseTransitionsSchema>

export const ResponseUpdateRuleSchema = Schema.Struct({
  ...Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The message text is "updated" if the sensor rule update was successful.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    name: Schema.optionalKey(Schema.String),
    range: Schema.optionalKey(
      Schema.Struct({
        begin: Schema.Number.annotate({ description: 'The lower threshold value.' }),
        end: Schema.Number.annotate({ description: 'The upper threshold value.' }),
      }),
    ),
    threshold: Schema.optionalKey(
      Schema.Struct({ value: Schema.Number.annotate({ description: 'Threshold value' }) }),
    ),
    type: Schema.Literals([
      'attach',
      'battery',
      'humidity',
      'pressure',
      'tamper',
      'temperature',
      'acceleration',
    ]).annotate({ description: 'The sensor type.' }),
  }).annotate({ description: 'Response body contains a single sensor rule object' }).fields,
}).annotate({ identifier: 'responseUpdateRule' })

export type ResponseUpdateRule = Schema.Schema.Type<typeof ResponseUpdateRuleSchema>

export const ResultObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    connectorId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Identifier of the connector.' }),
    ),
    deviceId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Device ID of a provisioned device' }),
    ),
    deviceSecret: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      }),
    ),
    errors: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Error code' }),
            ),
            details: Schema.optionalKey(Schema.String.annotate({ description: 'Error details' })),
            message: Schema.optionalKey(
              Schema.String.annotate({ description: 'Error description' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['code', 'details', 'message'].includes(key)),
          ),
        ),
      ),
    ),
    externalDeviceId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Identifier of the device on the external cloud.' }),
    ),
    externalId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'The name of the device. Must be unique within a project.' }),
    ),
    trackingId: Schema.optionalKey(
      Schema.String.check(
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
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'connectorId',
          'deviceId',
          'deviceSecret',
          'errors',
          'externalDeviceId',
          'externalId',
          'name',
          'trackingId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'resultObject' })

export type ResultObject = Schema.Schema.Type<typeof ResultObjectSchema>

export const RuleSchema = Schema.Union([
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
      Object.keys(input).every((key) => ['description', 'name', 'threshold', 'type'].includes(key)),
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
      Object.keys(input).every((key) => ['description', 'name', 'threshold', 'type'].includes(key)),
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
      Object.keys(input).every((key) => ['description', 'name', 'threshold', 'type'].includes(key)),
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
      geofenceId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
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
      Object.keys(input).every((key) => ['description', 'name', 'threshold', 'type'].includes(key)),
    ),
  ),
]).annotate({ identifier: 'rule' })

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const RuleIdSchema = Schema.String.check(Schema.isUUID())
  .annotate({ description: 'Must be a valid UUIDv4.\n' })
  .annotate({ identifier: 'ruleId' })

export type RuleId = Schema.Schema.Type<typeof RuleIdSchema>

export const RuleIdsSchema = Schema.Array(
  Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
)
  .check(Schema.isMaxLength(10))
  .annotate({ description: 'Array of `ruleId`s to associate with the shipment' })
  .annotate({ identifier: 'ruleIds' })

export type RuleIds = Schema.Schema.Type<typeof RuleIdsSchema>

export const RulesSchema = Schema.Array(
  Schema.String.check(Schema.isUUID()).annotate({
    description: 'An ID of a rule or a sensor rule',
  }),
)
  .check(Schema.isMaxLength(10))
  .annotate({ description: 'Rule or sensor rule IDs to be associated with the device' })
  .annotate({ identifier: 'rules' })

export type Rules = Schema.Schema.Type<typeof RulesSchema>

export const SampleMsSchema = Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
  .annotate({ description: 'The rate at which to sample signals in milliseconds' })
  .annotate({ identifier: 'sampleMs' })

export type SampleMs = Schema.Schema.Type<typeof SampleMsSchema>

export const ScanSchema = Schema.Struct({
  bt: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        eddystoneId: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 24, {
              expected: 'a string of 24 characters',
            }),
          ).annotate({
            description:
              'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
          }),
        ),
        iBeaconId: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 28, {
              expected: 'a string of 28 characters',
            }),
          ).annotate({
            description:
              'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
          }),
        ),
        mac: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
            ),
          ).annotate({
            description:
              'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
          }),
        ),
        rss: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-128),
          Schema.isLessThanOrEqualTo(0),
        ).annotate({ description: 'Received signal strength (dBm) at the terminal' }),
        timestamp: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Time of the measurement (UTC)' }),
        ),
      }).annotate({
        description:
          'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
      }),
    )
      .check(Schema.isMaxLength(128))
      .annotate({ description: 'Bluetooth access points' }),
  ),
  cdma: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        baselat: Schema.optionalKey(
          Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-90),
            Schema.isLessThanOrEqualTo(90),
          ).annotate({ description: 'Base station latitude (Optional)' }),
        ),
        baselng: Schema.optionalKey(
          Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-180),
            Schema.isLessThanOrEqualTo(180),
          ).annotate({ description: 'Base station longitude (Optional)' }),
        ),
        bsid: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(65535),
        ).annotate({ description: 'Base Station ID, BID' }),
        channel: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2047),
          ).annotate({
            description:
              'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
          }),
        ),
        nid: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(65535),
        ).annotate({ description: 'Network Id, NID' }),
        nmr: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              bsid: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(65535),
                ).annotate({ description: 'Base Station ID (Optional)' }),
              ),
              channel: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2047),
              ).annotate({ description: 'CDMA channel frequency' }),
              frequency: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(2047),
                ).annotate({ description: "Deprecated. Use 'channel' instead." }),
              ),
              pilotpower: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(-142),
                  Schema.isLessThanOrEqualTo(-49),
                ).annotate({
                  description:
                    'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                }),
              ),
              pnoffset: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(511),
              ).annotate({ description: 'Pseudonoise offset' }),
            }).annotate({ description: 'CDMA Network measurement' }),
          )
            .check(Schema.isMaxLength(32))
            .annotate({ description: 'CDMA Network measurements (Optional)' }),
        ),
        pilotpower: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-142),
            Schema.isLessThanOrEqualTo(-49),
          ).annotate({
            description:
              'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
          }),
        ),
        pnoffset: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(511),
          ).annotate({
            description:
              'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
          }),
        ),
        rz: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(4095),
          ).annotate({ description: 'Registration zone (Optional)' }),
        ),
        sid: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(32767),
        ).annotate({ description: 'System Id, SID' }),
        timestamp: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Time of the cell measurement (UTC) (Optional)' }),
        ),
      }).annotate({ description: 'CDMA measurement' }),
    )
      .check(Schema.isMaxLength(16))
      .annotate({ description: 'CDMA cells' }),
  ),
  country: Schema.optionalKey(
    Schema.Struct({
      mcc: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(200),
        Schema.isLessThanOrEqualTo(999),
      ).annotate({ description: 'Mobile Country Code' }),
    }).annotate({
      description:
        'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
    }),
  ),
  gps: Schema.optionalKey(
    Schema.Struct({
      accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
      }),
      alt: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
        }),
      ),
      altaccuracy: Schema.optionalKey(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
        }),
      ),
      heading: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(359),
        ).annotate({
          description:
            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
        }),
      ),
      lat: Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-90),
        Schema.isLessThanOrEqualTo(90),
      ).annotate({
        description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
      }),
      lng: Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-180),
        Schema.isLessThanOrEqualTo(180),
      ).annotate({
        description: 'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
      }),
      satellitecount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(50),
        ).annotate({
          description:
            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
        }),
      ),
      speed: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
        }),
      ),
      timestamp: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2),
          Schema.isLessThanOrEqualTo(4102448400000),
        ).annotate({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
      ),
    }).annotate({
      description:
        "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
    }),
  ),
  gsm: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        bcch: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1023),
          ).annotate({
            description:
              'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
          }),
        ),
        bsic: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(63),
          ).annotate({
            description:
              'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
          }),
        ),
        cid: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(65535),
        ).annotate({
          description:
            'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
        }),
        lac: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(65535),
        ).annotate({ description: 'Location Area Code' }),
        mcc: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(200),
          Schema.isLessThanOrEqualTo(999),
        ).annotate({ description: 'Mobile Country Code' }),
        mnc: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(999),
        ).annotate({ description: 'Mobile Network Code' }),
        nmr: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              bcch: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(1023),
              ).annotate({
                description:
                  'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
              }),
              bsic: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(63),
              ).annotate({ description: 'Base Station Identity Code (for instance, color code)' }),
              cid: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(65535),
                ).annotate({ description: 'Cell Identifier (Optional)' }),
              ),
              lac: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(65535),
                ).annotate({ description: 'Location Area Code (Optional)' }),
              ),
              rxlevel: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(-110),
                  Schema.isLessThanOrEqualTo(-25),
                ).annotate({
                  description:
                    'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                }),
              ),
            }).annotate({ description: 'GSM Network measurement' }),
          )
            .check(Schema.isMaxLength(16))
            .annotate({ description: 'Network measurements (Optional)' }),
        ),
        rxlevel: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-110),
            Schema.isLessThanOrEqualTo(-25),
          ).annotate({
            description:
              'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
          }),
        ),
        ta: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(63),
          ).annotate({
            description:
              'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
          }),
        ),
        timestamp: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Time of the cell measurement (UTC) (Optional)' }),
        ),
      }).annotate({ description: 'GSM measurement' }),
    )
      .check(Schema.isMaxLength(16))
      .annotate({ description: 'GSM cells (GERAN)' }),
  ),
  lte: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        cid: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(268435455),
        ).annotate({
          description:
            'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
        }),
        earfcn: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(65535),
          ).annotate({
            description:
              'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
          }),
        ),
        mcc: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(200),
          Schema.isLessThanOrEqualTo(999),
        ).annotate({ description: 'Mobile Country Code' }),
        mnc: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(999),
        ).annotate({ description: 'Mobile Network Code' }),
        nmr: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              cid: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(268435455),
                ).annotate({ description: 'E-UTRA Cell Identifier (Optional)' }),
              ),
              earfcn: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(65535),
              ).annotate({ description: 'Evolved Absolute Radio Frequency Channel' }),
              pci: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(503),
              ).annotate({ description: 'Physical Cell Identity' }),
              rsrp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(-140),
                  Schema.isLessThanOrEqualTo(-44),
                ).annotate({
                  description:
                    'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                }),
              ),
              rsrq: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-19.5),
                  Schema.isLessThanOrEqualTo(-3),
                ).annotate({
                  description:
                    'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                }),
              ),
            }).annotate({ description: 'LTE Network measurement' }),
          )
            .check(Schema.isMaxLength(16))
            .annotate({ description: 'Network measurements (Optional)' }),
        ),
        pci: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(503),
          ).annotate({
            description:
              'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
          }),
        ),
        rsrp: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-140),
            Schema.isLessThanOrEqualTo(-44),
          ).annotate({
            description:
              'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
          }),
        ),
        rsrq: Schema.optionalKey(
          Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-19.5),
            Schema.isLessThanOrEqualTo(-3),
          ).annotate({
            description:
              'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
          }),
        ),
        ta: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1282),
          ).annotate({
            description:
              'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
          }),
        ),
        tac: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(65535),
          ).annotate({ description: 'Tracking Area Code (Optional)' }),
        ),
        timestamp: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Time of the cell measurement (UTC) (Optional)' }),
        ),
      }).annotate({ description: 'LTE measurement' }),
    )
      .check(Schema.isMaxLength(16))
      .annotate({ description: 'LTE cells (E-UTRA, 4G)' }),
  ),
  tdscdma: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        cellparams: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(127),
          ).annotate({
            description:
              'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
          }),
        ),
        cid: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(268435455),
        ).annotate({
          description:
            'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
        }),
        lac: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ).annotate({ description: 'Location Area Code (Optional)' }),
        ),
        mcc: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(200),
          Schema.isLessThanOrEqualTo(999),
        ).annotate({ description: 'Mobile Country Code' }),
        mnc: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(999),
        ).annotate({ description: 'Mobile Network Code' }),
        nmr: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              cellparams: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(127),
              ).annotate({ description: 'Cell Parameters ID (CDMA Spreading Code ID)' }),
              cid: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(268435455),
                ).annotate({ description: 'Cell Identifier (uc-id) (Optional)' }),
              ),
              pathloss: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(46),
                  Schema.isLessThanOrEqualTo(158),
                ).annotate({
                  description:
                    'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                }),
              ),
              rscp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(-120),
                  Schema.isLessThanOrEqualTo(-25),
                ).annotate({
                  description:
                    'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                }),
              ),
              uarfcn: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(16383),
              ).annotate({ description: 'Carrier frequency of a UTRA-TDD Serving Cell' }),
            }).annotate({ description: 'TD-SCDMA Network measurement' }),
          )
            .check(Schema.isMaxLength(256))
            .annotate({
              description:
                'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
            }),
        ),
        pathloss: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(46),
            Schema.isLessThanOrEqualTo(158),
          ).annotate({
            description:
              'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
          }),
        ),
        rscp: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-120),
            Schema.isLessThanOrEqualTo(-25),
          ).annotate({
            description:
              'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
          }),
        ),
        ta: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1530),
          ).annotate({
            description:
              'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
          }),
        ),
        timestamp: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Time of the cell measurement (UTC) (Optional)' }),
        ),
        uarfcn: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(16383),
          ).annotate({
            description:
              'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
          }),
        ),
      }).annotate({ description: 'TD-SCDMA measurement' }),
    )
      .check(Schema.isMaxLength(16))
      .annotate({ description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' }),
  ),
  wcdma: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        cid: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(268435455),
        ).annotate({
          description:
            'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
        }),
        lac: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ).annotate({ description: 'Location Area Code (Optional)' }),
        ),
        mcc: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(200),
          Schema.isLessThanOrEqualTo(999),
        ).annotate({ description: 'Mobile Country Code' }),
        mnc: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(999),
        ).annotate({ description: 'Mobile Network Code' }),
        nmr: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              cid: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(268435455),
                ).annotate({ description: 'UTRAN Cell Identifier (uc-id) (Optional)' }),
              ),
              pathloss: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(46),
                  Schema.isLessThanOrEqualTo(158),
                ).annotate({ description: 'UTRAN path loss (dB) (Optional).' }),
              ),
              psc: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(511),
              ).annotate({
                description:
                  'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
              }),
              rscp: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(-120),
                  Schema.isLessThanOrEqualTo(-25),
                ).annotate({
                  description:
                    'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                }),
              ),
              uarfcndl: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(16383),
              ).annotate({ description: 'Downlink frequency of a UTRA-FDD Serving Cell' }),
            }).annotate({ description: 'WCDMA Network measurement' }),
          )
            .check(Schema.isMaxLength(256))
            .annotate({
              description:
                'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
            }),
        ),
        pathloss: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(46),
            Schema.isLessThanOrEqualTo(158),
          ).annotate({ description: 'UTRAN path loss (dB) (Optional).' }),
        ),
        psc: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(511),
          ).annotate({
            description:
              'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
          }),
        ),
        rscp: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-120),
            Schema.isLessThanOrEqualTo(-25),
          ).annotate({
            description:
              'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
          }),
        ),
        timestamp: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Time of the cell measurement (UTC) (Optional)' }),
        ),
        uarfcndl: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(16383),
          ).annotate({
            description:
              'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
          }),
        ),
      }).annotate({ description: 'WCDMA measurement' }),
    )
      .check(Schema.isMaxLength(16))
      .annotate({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' }),
  ),
  wlan: Schema.optionalKey(
    Schema.Array(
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
        powrx: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-128),
            Schema.isLessThanOrEqualTo(0),
          ).annotate({ description: 'Received signal level (dBm) at the terminal (Optional)' }),
        ),
        timestamp: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Time of the wlan measurement (UTC) (Optional)' }),
        ),
      }).annotate({ description: 'WLAN measurement' }),
    )
      .check(Schema.isMaxLength(128))
      .annotate({ description: 'WLAN access points' }),
  ),
})
  .annotate({ description: 'Radio measurements used for positioning or radio map contribution.\n' })
  .annotate({ identifier: 'scan' })

export type Scan = Schema.Schema.Type<typeof ScanSchema>

export const SegmentDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1000, {
    expected: 'a string of at most 1000 characters',
  }),
)
  .annotate({ description: 'Description of the segment' })
  .annotate({ identifier: 'segmentDescription' })

export type SegmentDescription = Schema.Schema.Type<typeof SegmentDescriptionSchema>

export const SegmentNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'Name of the segment' })
  .annotate({ identifier: 'segmentName' })

export type SegmentName = Schema.Schema.Type<typeof SegmentNameSchema>

export const SegmentStatusSchema = Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled'])
  .annotate({ description: 'Status of the segment' })
  .annotate({ identifier: 'segmentStatus' })

export type SegmentStatus = Schema.Schema.Type<typeof SegmentStatusSchema>

export const SegmentsWithShipmentIdSchema = Schema.Struct({
  calculatedEta: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Calculated  ETA for the segment' }),
  ),
  calculatedEtd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Calculated ETD for the segment' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp indicating when this segment created' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'Description of the segment' }),
  ),
  destination: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Destination location of this segment' }),
  ),
  endedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp indicating when this segment ended' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Name of the segment' }),
  ),
  origin: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Origin location of this segment' }),
  ),
  providedEta: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'User provided ETA for the segment' }),
  ),
  providedEtd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'User provided ETD for the segment' }),
  ),
  segmentId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Segment ID' }),
  ),
  shipmentId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ).annotate({ description: 'Shipment ID' }),
  ),
  startedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp indicating when this segment started' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
      description: 'Status of the segment',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  ),
  transportMode: Schema.optionalKey(
    Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
      description: 'Transport mode of the segment',
    }),
  ),
})
  .annotate({ description: 'Segment details with shipmentId' })
  .annotate({ identifier: 'segmentsWithShipmentId' })

export type SegmentsWithShipmentId = Schema.Schema.Type<typeof SegmentsWithShipmentIdSchema>

export const SendMsSchema = Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
  .annotate({ description: 'The rate at which to send sample results in milliseconds' })
  .annotate({ identifier: 'sendMs' })

export type SendMs = Schema.Schema.Type<typeof SendMsSchema>

export const SensorRuleSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({ description: 'Sensor rule description' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Sensor rule name' }),
      ),
      range: Schema.StructWithRest(
        Schema.Struct({
          begin: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description: 'A minimum battery sensor alarm threshold value. Must be less than end.',
          }),
          end: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description:
              'A maximum battery sensor alarm threshold value. Must be greater than begin.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
        ),
      ),
      type: Schema.Literal('battery').annotate({ description: 'The sensor type.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'range', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({ description: 'Sensor rule description' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Sensor rule name' }),
      ),
      range: Schema.StructWithRest(
        Schema.Struct({
          begin: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description: 'A minimum humidity sensor alarm threshold value. Must be less than end.',
          }),
          end: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description:
              'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
        ),
      ),
      type: Schema.Literal('humidity').annotate({ description: 'The sensor type.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'range', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({ description: 'Sensor rule description' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Sensor rule name' }),
      ),
      range: Schema.StructWithRest(
        Schema.Struct({
          begin: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(300),
            Schema.isLessThanOrEqualTo(1500),
          ).annotate({
            description: 'A minimum pressure sensor alarm threshold value. Must be less than end.',
          }),
          end: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(300),
            Schema.isLessThanOrEqualTo(1500),
          ).annotate({
            description:
              'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
        ),
      ),
      type: Schema.Literal('pressure').annotate({ description: 'The sensor type.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'range', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({ description: 'Sensor rule description' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Sensor rule name' }),
      ),
      range: Schema.StructWithRest(
        Schema.Struct({
          begin: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-70),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description:
              'A minimum temperature sensor alarm threshold value. Must be less than end.',
          }),
          end: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-70),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description:
              'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
        ),
      ),
      type: Schema.Literal('temperature').annotate({ description: 'The sensor type.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'range', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({ description: 'Sensor rule description' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Sensor rule name' }),
      ),
      type: Schema.Literals(['attach', 'tamper']).annotate({ description: 'The sensor type.' }),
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
        ).annotate({ description: 'Sensor rule description' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Sensor rule name' }),
      ),
      threshold: Schema.StructWithRest(
        Schema.Struct({
          value: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(2),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({ description: 'An acceleration sensor alarm threshold value.' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))),
      ),
      type: Schema.Literal('acceleration').annotate({ description: 'The sensor type.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'threshold', 'type'].includes(key)),
    ),
  ),
]).annotate({ identifier: 'sensorRule' })

export type SensorRule = Schema.Schema.Type<typeof SensorRuleSchema>

export const SensorRuleIdSchema = Schema.String.check(Schema.isUUID())
  .annotate({ description: 'Must be a valid UUIDv4.\n' })
  .annotate({ identifier: 'sensorRuleId' })

export type SensorRuleId = Schema.Schema.Type<typeof SensorRuleIdSchema>

export const SensorThresholdRangeSchema = Schema.Struct({
  begin: Schema.Number.annotate({ description: 'The lower threshold value.' }),
  end: Schema.Number.annotate({ description: 'The upper threshold value.' }),
}).annotate({ identifier: 'sensorThresholdRange' })

export type SensorThresholdRange = Schema.Schema.Type<typeof SensorThresholdRangeSchema>

export const SensorThresholdValueSchema = Schema.Struct({
  value: Schema.Number.annotate({ description: 'Threshold value' }),
}).annotate({ identifier: 'sensorThresholdValue' })

export type SensorThresholdValue = Schema.Schema.Type<typeof SensorThresholdValueSchema>

export const SensorTypeSchema = Schema.Literals([
  'attach',
  'battery',
  'humidity',
  'pressure',
  'tamper',
  'temperature',
  'acceleration',
])
  .annotate({ description: 'The sensor type.' })
  .annotate({ identifier: 'sensorType' })

export type SensorType = Schema.Schema.Type<typeof SensorTypeSchema>

export const ShadowStateResponseSchema = Schema.Union([
  Schema.Struct({
    payload: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
      }),
    ),
    system: Schema.Struct({
      detectOutliers: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'A boolean value that sets outlier detection on or off',
        }),
      ),
      disableTracking: Schema.optionalKey(
        Schema.Struct({
          periods: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                begin: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(2),
                    Schema.isLessThanOrEqualTo(4102448400000),
                  ).annotate({
                    description:
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                  }),
                ),
                end: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(2),
                    Schema.isLessThanOrEqualTo(4102448400000),
                  ).annotate({
                    description:
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                  }),
                ),
              }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(1))
              .annotate({
                description:
                  'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
              }),
          ),
          position: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all').annotate({
                description:
                  'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
              }),
              Schema.Array(
                Schema.Literals([
                  'bt',
                  'country',
                  'gsm',
                  'wcdma',
                  'tdscdma',
                  'lte',
                  'cdma',
                  'wlan',
                  'gps',
                ]).annotate({
                  description:
                    'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                }),
              ).check(Schema.isMinLength(1)),
              Schema.Literal('').annotate({
                description:
                  'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
              }),
            ]).annotate({ description: 'Define position methods to be disabled' }),
          ),
          sensors: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all').annotate({
                description:
                  'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
              }),
              Schema.Array(
                Schema.Literals([
                  'accelerationG',
                  'deviceIsAttached',
                  'deviceIsStationary',
                  'batteryIsCharging',
                  'batteryLevel',
                  'pressureHpa',
                  'relativeHumidity',
                  'deviceIsTampered',
                  'temperatureC',
                  'tiltDegree',
                ]).annotate({
                  description:
                    'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                }),
              ).check(Schema.isMinLength(1)),
              Schema.Literal('').annotate({
                description:
                  'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
              }),
            ]).annotate({ description: 'Define sensors to be disabled' }),
          ),
        }).annotate({
          description:
            'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
        }),
      ),
      lastModifiedGeofenceTimestamp: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(4102448400000),
      ).annotate({
        description:
          "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
      }),
      rate: Schema.optionalKey(
        Schema.Struct({
          distanceM: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Send an update if the device has moved farther than the specified distance in meters',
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
        }).annotate({
          description:
            'This can be used to specify the rates at which the device performs certain tasks.',
        }),
      ),
      sensorAlarmConfig: Schema.Struct({
        alertAccelerationGMax: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'An upper threshold value for acceleration in g-forces.',
          }),
        ),
        alertAccelerationGMin: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'A lower threshold value for acceleration in g-forces.',
          }),
        ),
        alertBatteryLevelPMax: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'An upper threshold value for battery level percentage.',
          }),
        ),
        alertBatteryLevelPMin: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'A lower threshold value for battery level percentage.',
          }),
        ),
        alertPressureHpaMax: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'An upper threshold value for pressure in hectopascals.',
          }),
        ),
        alertPressureHpaMin: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'A lower threshold value for pressure in hectopascals.',
          }),
        ),
        alertRelativeHumidityMax: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'An upper threshold value for relative humidity percentage.',
          }),
        ),
        alertRelativeHumidityMin: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'A lower threshold value for relative humidity percentage.',
          }),
        ),
        alertTemperatureCMax: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'An upper threshold value for temperature in degrees Celsius.',
          }),
        ),
        alertTemperatureCMin: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'A lower threshold value for temperature in degrees Celsius.',
          }),
        ),
        alertTiltDegreeMax: Schema.optionalKey(
          Schema.Number.annotate({ description: 'An upper threshold value for tilt in degrees.' }),
        ),
        alertTiltDegreeMin: Schema.optionalKey(
          Schema.Number.annotate({ description: 'A lower threshold value for tilt in degrees.' }),
        ),
        isAttachAlertEnabled: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({ description: 'True if attach sensor alert in device is enabled.' }),
        isTamperAlertEnabled: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({ description: 'True if tamper sensor alert in device is enabled.' }),
      }).annotate({ description: 'The device sensors alarm configuration.\n' }),
      sensorLoggingConfigurations: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              samplingFrequency: Schema.optionalKey(
                Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description:
                    'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                }),
              ),
              type: Schema.Literals([
                'acceleration',
                'pressure',
                'temperature',
                'humidity',
                'gnss',
              ]).annotate({ description: 'Type of single sensor logging configuration' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['samplingFrequency', 'type'].includes(key)),
            ),
          ),
        )
          .check(Schema.isMinLength(0), Schema.isMaxLength(5))
          .annotate({
            description: 'An array of objects that holds sensor logging configurations',
          }),
      ),
      sensorLoggingEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Flag that sets sensor logging on or off' }),
      ),
      stateVersion: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
      }),
      syncGeofences: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'A boolean value that sets efficient geofencing on or off',
        }),
      ),
      wlanConfigurations: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              password: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 8, {
                    expected: 'a string of at least 8 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 63, {
                    expected: 'a string of at most 63 characters',
                  }),
                ).annotate({
                  description:
                    "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                }),
              ),
              securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                description: 'Selected security mode',
              }),
              ssid: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 32, {
                  expected: 'a string of at most 32 characters',
                }),
              ).annotate({
                description:
                  'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
              }),
              ssidIsHidden: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Flag that informs if SSID is hidden' }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
              ),
            ),
          ),
        )
          .check(Schema.isMinLength(0), Schema.isMaxLength(10))
          .annotate({ description: 'An array of objects that holds wlan configurations' }),
      ),
      wlanConnectivityEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'A boolean value that sets wlan connectivity on or off',
        }),
      ),
    }).annotate({ description: 'Contains device configuration settings.\n' }),
    timestamp: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2),
        Schema.isLessThanOrEqualTo(4102448400000),
      ).annotate({
        description:
          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
      }),
    ),
  }).annotate({ description: 'The desired shadow of the device.\n' }),
  Schema.Struct({
    payload: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
      }),
    ),
    position: Schema.optionalKey(
      Schema.Struct({
        accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
        }),
        alt: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
          }),
        ),
        altaccuracy: Schema.optionalKey(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
          }),
        ),
        confidence: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(50),
            Schema.isLessThanOrEqualTo(95),
          ).annotate({
            description:
              'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
          }),
        ),
        floor: Schema.optionalKey(
          Schema.Struct({
            id: Schema.String.annotate({ description: 'The building id' }),
            level: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(-999),
              Schema.isLessThanOrEqualTo(999),
            ).annotate({ description: 'The floor in the building in integer format' }),
            name: Schema.String.annotate({ description: 'The building name' }),
          }).annotate({ description: 'The building where the measurements were taken' }),
        ),
        heading: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(359),
          ).annotate({
            description:
              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
          }),
        ),
        lat: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(-90),
          Schema.isLessThanOrEqualTo(90),
        ).annotate({
          description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        }),
        lng: Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(-180),
          Schema.isLessThanOrEqualTo(180),
        ).annotate({
          description:
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        }),
        satellitecount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).annotate({
            description:
              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
          }),
        ),
        speed: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
          }),
        ),
        timestamp: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2),
            Schema.isLessThanOrEqualTo(4102448400000),
          ).annotate({ description: 'Timestamp of the position' }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
          }),
        ),
        wlancount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(254),
          ).annotate({
            description:
              "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
          }),
        ),
      }).annotate({ description: 'The device location' }),
    ),
    system: Schema.optionalKey(
      Schema.Struct({
        client: Schema.optionalKey(
          Schema.Struct({
            accelerometerSensorRange: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(-1000),
                  Schema.isLessThanOrEqualTo(1000),
                ),
              )
                .check(Schema.isMaxLength(5))
                .annotate({
                  description:
                    'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                }),
            ),
            diagnosticscode: Schema.optionalKey(
              Schema.Number.annotate({ description: 'Device diagnostics code.' }),
            ),
            diskquota: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'Available disk quota in kilobytes.',
              }),
            ),
            firmware: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({ description: 'Device firmware version information' }),
            ),
            hasAccelerometerSensor: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'True if a device has a sensor to measure acceleration.',
              }),
            ),
            hasAttachSensor: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
              }),
            ),
            hasHumiditySensor: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'True if a device has a sensor to measure humidity.',
              }),
            ),
            hasNoBattery: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'False if a device has a battery.' }),
            ),
            hasPressureSensor: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'True if a device has a sensor to measure pressure.',
              }),
            ),
            hasTamperSensor: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'True if a device has a sensor to detect if device is disassembled.',
              }),
            ),
            hasTemperatureSensor: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'True if a device has a sensor to measure temperature.',
              }),
            ),
            homenetwork: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  mcc: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(200),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'Mobile Country Code' }),
                  ),
                  mnc: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'Mobile Network Code' }),
                  ),
                  nid: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(65535),
                    ).annotate({ description: 'Network Id, NID' }),
                  ),
                  sid: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(32767),
                    ).annotate({ description: 'System Id, SID' }),
                  ),
                }).annotate({
                  description:
                    'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                }),
              )
                .check(Schema.isMaxLength(2))
                .annotate({
                  description:
                    'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                }),
            ),
            manufacturer: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 2, {
                  expected: 'a string of at least 2 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Manufacturer of the device (hardware)' }),
            ),
            model: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Model of the device (hardware)' }),
            ),
            modules: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  firmwareVersion: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 3, {
                        expected: 'a string of at least 3 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 60, {
                        expected: 'a string of at most 60 characters',
                      }),
                    ).annotate({ description: 'Installed firmware version' }),
                  ),
                  manufacturer: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 2, {
                        expected: 'a string of at least 2 characters',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Manufacturer name' }),
                  ),
                  model: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Model or chip name' }),
                  ),
                }).annotate({ description: 'Software information of an updateable chip.' }),
              )
                .check(Schema.isMaxLength(10))
                .annotate({ description: 'Software information of all updateable chips.' }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the client software accessing the HERE API' }),
            ),
            platform: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'Software platform information of the device, for example operating system name and version.',
              }),
            ),
            version: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 60, {
                  expected: 'a string of at most 60 characters',
                }),
              ).annotate({
                description:
                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
              }),
            ),
          }).annotate({
            description: 'Information about the client device.\n',
            jsonSchemaExamples: [
              {
                accelerometerSensorRange: [2],
                diagnosticscode: 0,
                diskquota: 256,
                firmware: 'heroltexx...',
                hasAccelerometerSensor: true,
                hasAttachSensor: true,
                hasHumiditySensor: true,
                hasNoBattery: false,
                hasPressureSensor: true,
                hasTamperSensor: true,
                hasTemperatureSensor: true,
                homenetwork: [],
                manufacturer: 'Samsung',
                model: 'SM-G930F',
                name: 'HERE Tracker',
                platform: 'Android',
                version: '1.6.1',
              },
            ],
          }),
        ),
        computed: Schema.optionalKey(
          Schema.Struct({
            lastMovedTimestamp: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
              }),
            ),
            moving: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
              }),
            ),
            online: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
              }),
            ),
            outlier: Schema.optionalKey(
              Schema.Struct({
                correctedPosition: Schema.optionalKey(
                  Schema.Struct({
                    accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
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
                    timestamp: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(2),
                        Schema.isLessThanOrEqualTo(4102448400000),
                      ).annotate({
                        description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                      }),
                    ),
                  }).annotate({ description: 'HERE Tracking estimate of more correct position.' }),
                ),
                reason: Schema.String.annotate({
                  description: 'Reason why position was considered to be an outlier.',
                }),
              }).annotate({
                description:
                  'Indicates that HERE Tracking detected position to be a possible outlier.\n',
              }),
            ),
          }).annotate({
            description: 'Values computed by HERE Tracking based on other data available.',
          }),
        ),
        iccid: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 18, {
              expected: 'a string of at least 18 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 22, {
              expected: 'a string of at most 22 characters',
            }),
          ).annotate({ description: 'SIM card integrated circuit card identifier (ICCID)' }),
        ),
        imsi: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
            description: "The IMSI of the device's SIM card.\n",
            jsonSchemaExamples: ['123456789012345'],
          }),
        ),
        mode: Schema.optionalKey(
          Schema.Literals(['unknown', 'normal', 'flight', 'transport', 'sleep']).annotate({
            description:
              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
          }),
        ),
        phoneNumber: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
            description:
              'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
            jsonSchemaExamples: ['+491234567890'],
          }),
        ),
        reportedSensorData: Schema.optionalKey(
          Schema.Struct({
            accelerationG: Schema.optionalKey(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(-100),
                Schema.isLessThanOrEqualTo(100),
              ).annotate({ description: 'A g-force value of acceleration.' }),
            ),
            batteryIsCharging: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'True if device battery is charging.' }),
            ),
            batteryLevel: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ).annotate({ description: 'A value of percentage battery level.' }),
            ),
            deviceIsAttached: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'True if device is attached to an object.' }),
            ),
            deviceIsStationary: Schema.optionalKey(
              Schema.Boolean.annotate({ description: "True if device hasn't detected movement." }),
            ),
            deviceIsTampered: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'True if device is tampered.' }),
            ),
            pressureHpa: Schema.optionalKey(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(300),
                Schema.isLessThanOrEqualTo(1500),
              ).annotate({ description: 'A value of pressure in hectopascal.' }),
            ),
            relativeHumidity: Schema.optionalKey(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ).annotate({ description: 'A value of relative humidity in percent.' }),
            ),
            temperatureC: Schema.optionalKey(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(-70),
                Schema.isLessThanOrEqualTo(100),
              ).annotate({ description: 'A value of temperature in celcius.' }),
            ),
            tiltDegree: Schema.optionalKey(
              Schema.Number.annotate({ description: 'A value of tilt in degrees.' }),
            ),
          }).annotate({
            description: 'The last known device sensor data reported by the device.\n',
          }),
        ),
        stateVersion: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
          }),
        ),
      }).annotate({
        description:
          'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
      }),
    ),
    timestamp: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2),
        Schema.isLessThanOrEqualTo(4102448400000),
      ).annotate({
        description:
          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
      }),
    ),
  }).annotate({
    description:
      'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
  }),
]).annotate({ identifier: 'shadowStateResponse' })

export type ShadowStateResponse = Schema.Schema.Type<typeof ShadowStateResponseSchema>

export const ShadowV4Schema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 8, {
        expected: 'a string of at least 8 characters',
      }),
    ).annotate({
      description: 'Virtual device application ID, only present when the device is virtual',
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'Virtual device external ID, only present when the device is virtual',
    }),
  ),
  shadow: Schema.Struct({
    desired: Schema.Struct({
      payload: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
        }),
      ),
      system: Schema.Struct({
        detectOutliers: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'A boolean value that sets outlier detection on or off',
          }),
        ),
        disableTracking: Schema.optionalKey(
          Schema.Struct({
            periods: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  begin: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                    }),
                  ),
                  end: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                    }),
                  ),
                }),
              )
                .check(Schema.isMinLength(0), Schema.isMaxLength(1))
                .annotate({
                  description:
                    'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                }),
            ),
            position: Schema.optionalKey(
              Schema.Union([
                Schema.Literal('all').annotate({
                  description:
                    'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                }),
                Schema.Array(
                  Schema.Literals([
                    'bt',
                    'country',
                    'gsm',
                    'wcdma',
                    'tdscdma',
                    'lte',
                    'cdma',
                    'wlan',
                    'gps',
                  ]).annotate({
                    description:
                      'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                  }),
                ).check(Schema.isMinLength(1)),
                Schema.Literal('').annotate({
                  description:
                    'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                }),
              ]).annotate({ description: 'Define position methods to be disabled' }),
            ),
            sensors: Schema.optionalKey(
              Schema.Union([
                Schema.Literal('all').annotate({
                  description:
                    'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                }),
                Schema.Array(
                  Schema.Literals([
                    'accelerationG',
                    'deviceIsAttached',
                    'deviceIsStationary',
                    'batteryIsCharging',
                    'batteryLevel',
                    'pressureHpa',
                    'relativeHumidity',
                    'deviceIsTampered',
                    'temperatureC',
                    'tiltDegree',
                  ]).annotate({
                    description:
                      'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                  }),
                ).check(Schema.isMinLength(1)),
                Schema.Literal('').annotate({
                  description:
                    'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                }),
              ]).annotate({ description: 'Define sensors to be disabled' }),
            ),
          }).annotate({
            description:
              'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
          }),
        ),
        lastModifiedGeofenceTimestamp: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
        }),
        rate: Schema.optionalKey(
          Schema.Struct({
            distanceM: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  'Send an update if the device has moved farther than the specified distance in meters',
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
          }).annotate({
            description:
              'This can be used to specify the rates at which the device performs certain tasks.',
          }),
        ),
        sensorAlarmConfig: Schema.Struct({
          alertAccelerationGMax: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'An upper threshold value for acceleration in g-forces.',
            }),
          ),
          alertAccelerationGMin: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'A lower threshold value for acceleration in g-forces.',
            }),
          ),
          alertBatteryLevelPMax: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'An upper threshold value for battery level percentage.',
            }),
          ),
          alertBatteryLevelPMin: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'A lower threshold value for battery level percentage.',
            }),
          ),
          alertPressureHpaMax: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'An upper threshold value for pressure in hectopascals.',
            }),
          ),
          alertPressureHpaMin: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'A lower threshold value for pressure in hectopascals.',
            }),
          ),
          alertRelativeHumidityMax: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'An upper threshold value for relative humidity percentage.',
            }),
          ),
          alertRelativeHumidityMin: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'A lower threshold value for relative humidity percentage.',
            }),
          ),
          alertTemperatureCMax: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'An upper threshold value for temperature in degrees Celsius.',
            }),
          ),
          alertTemperatureCMin: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'A lower threshold value for temperature in degrees Celsius.',
            }),
          ),
          alertTiltDegreeMax: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'An upper threshold value for tilt in degrees.',
            }),
          ),
          alertTiltDegreeMin: Schema.optionalKey(
            Schema.Number.annotate({ description: 'A lower threshold value for tilt in degrees.' }),
          ),
          isAttachAlertEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'True if attach sensor alert in device is enabled.' }),
          isTamperAlertEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'True if tamper sensor alert in device is enabled.' }),
        }).annotate({ description: 'The device sensors alarm configuration.\n' }),
        sensorLoggingConfigurations: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                samplingFrequency: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description:
                      'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                  }),
                ),
                type: Schema.Literals([
                  'acceleration',
                  'pressure',
                  'temperature',
                  'humidity',
                  'gnss',
                ]).annotate({ description: 'Type of single sensor logging configuration' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['samplingFrequency', 'type'].includes(key)),
              ),
            ),
          )
            .check(Schema.isMinLength(0), Schema.isMaxLength(5))
            .annotate({
              description: 'An array of objects that holds sensor logging configurations',
            }),
        ),
        sensorLoggingEnabled: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Flag that sets sensor logging on or off' }),
        ),
        stateVersion: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
        ).annotate({
          description:
            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
        }),
        syncGeofences: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'A boolean value that sets efficient geofencing on or off',
          }),
        ),
        wlanConfigurations: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                password: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 8, {
                      expected: 'a string of at least 8 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 63, {
                      expected: 'a string of at most 63 characters',
                    }),
                  ).annotate({
                    description:
                      "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                  }),
                ),
                securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                  description: 'Selected security mode',
                }),
                ssid: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 32, {
                    expected: 'a string of at most 32 characters',
                  }),
                ).annotate({
                  description:
                    'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                }),
                ssidIsHidden: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Flag that informs if SSID is hidden' }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
                ),
              ),
            ),
          )
            .check(Schema.isMinLength(0), Schema.isMaxLength(10))
            .annotate({ description: 'An array of objects that holds wlan configurations' }),
        ),
        wlanConnectivityEnabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'A boolean value that sets wlan connectivity on or off',
          }),
        ),
      }).annotate({ description: 'Contains device configuration settings.\n' }),
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The time of the last update to the desired shadow.\n' }),
      ),
    }).annotate({ description: 'The desired shadow of the device.\n' }),
    reported: Schema.Struct({
      payload: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
        }),
      ),
      position: Schema.optionalKey(
        Schema.Struct({
          accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
          }),
          alt: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
            }),
          ),
          altaccuracy: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
            }),
          ),
          confidence: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(50),
              Schema.isLessThanOrEqualTo(95),
            ).annotate({
              description:
                'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
            }),
          ),
          floor: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'The building id' }),
              level: Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(-999),
                Schema.isLessThanOrEqualTo(999),
              ).annotate({ description: 'The floor in the building in integer format' }),
              name: Schema.String.annotate({ description: 'The building name' }),
            }).annotate({ description: 'The building where the measurements were taken' }),
          ),
          heading: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(359),
            ).annotate({
              description:
                'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
            }),
          ),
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
          satellitecount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ).annotate({
              description:
                "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
            }),
          ),
          speed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Timestamp of the position' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
            }),
          ),
          wlancount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(254),
            ).annotate({
              description:
                "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
            }),
          ),
        }).annotate({ description: 'The device location' }),
      ),
      system: Schema.optionalKey(
        Schema.Struct({
          client: Schema.optionalKey(
            Schema.Struct({
              accelerometerSensorRange: Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(-1000),
                    Schema.isLessThanOrEqualTo(1000),
                  ),
                )
                  .check(Schema.isMaxLength(5))
                  .annotate({
                    description:
                      'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                  }),
              ),
              diagnosticscode: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Device diagnostics code.' }),
              ),
              diskquota: Schema.optionalKey(
                Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'Available disk quota in kilobytes.',
                }),
              ),
              firmware: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 150, {
                    expected: 'a string of at most 150 characters',
                  }),
                ).annotate({ description: 'Device firmware version information' }),
              ),
              hasAccelerometerSensor: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True if a device has a sensor to measure acceleration.',
                }),
              ),
              hasAttachSensor: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                }),
              ),
              hasHumiditySensor: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True if a device has a sensor to measure humidity.',
                }),
              ),
              hasNoBattery: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'False if a device has a battery.' }),
              ),
              hasPressureSensor: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True if a device has a sensor to measure pressure.',
                }),
              ),
              hasTamperSensor: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True if a device has a sensor to detect if device is disassembled.',
                }),
              ),
              hasTemperatureSensor: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True if a device has a sensor to measure temperature.',
                }),
              ),
              homenetwork: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    mcc: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(200),
                        Schema.isLessThanOrEqualTo(999),
                      ).annotate({ description: 'Mobile Country Code' }),
                    ),
                    mnc: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(999),
                      ).annotate({ description: 'Mobile Network Code' }),
                    ),
                    nid: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(65535),
                      ).annotate({ description: 'Network Id, NID' }),
                    ),
                    sid: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(32767),
                      ).annotate({ description: 'System Id, SID' }),
                    ),
                  }).annotate({
                    description:
                      'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                  }),
                )
                  .check(Schema.isMaxLength(2))
                  .annotate({
                    description:
                      'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                  }),
              ),
              manufacturer: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 2, {
                    expected: 'a string of at least 2 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Manufacturer of the device (hardware)' }),
              ),
              model: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Model of the device (hardware)' }),
              ),
              modules: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    firmwareVersion: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 60, {
                          expected: 'a string of at most 60 characters',
                        }),
                      ).annotate({ description: 'Installed firmware version' }),
                    ),
                    manufacturer: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 2, {
                          expected: 'a string of at least 2 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ description: 'Manufacturer name' }),
                    ),
                    model: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({ description: 'Model or chip name' }),
                    ),
                  }).annotate({ description: 'Software information of an updateable chip.' }),
                )
                  .check(Schema.isMaxLength(10))
                  .annotate({ description: 'Software information of all updateable chips.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 3, {
                    expected: 'a string of at least 3 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Name of the client software accessing the HERE API' }),
              ),
              platform: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 3, {
                    expected: 'a string of at least 3 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({
                  description:
                    'Software platform information of the device, for example operating system name and version.',
                }),
              ),
              version: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 3, {
                    expected: 'a string of at least 3 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 60, {
                    expected: 'a string of at most 60 characters',
                  }),
                ).annotate({
                  description:
                    'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                }),
              ),
            }).annotate({
              description: 'Information about the client device.\n',
              jsonSchemaExamples: [
                {
                  accelerometerSensorRange: [2],
                  diagnosticscode: 0,
                  diskquota: 256,
                  firmware: 'heroltexx...',
                  hasAccelerometerSensor: true,
                  hasAttachSensor: true,
                  hasHumiditySensor: true,
                  hasNoBattery: false,
                  hasPressureSensor: true,
                  hasTamperSensor: true,
                  hasTemperatureSensor: true,
                  homenetwork: [],
                  manufacturer: 'Samsung',
                  model: 'SM-G930F',
                  name: 'HERE Tracker',
                  platform: 'Android',
                  version: '1.6.1',
                },
              ],
            }),
          ),
          computed: Schema.optionalKey(
            Schema.Struct({
              lastMovedTimestamp: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                }),
              ),
              moving: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                }),
              ),
              online: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                }),
              ),
              outlier: Schema.optionalKey(
                Schema.Struct({
                  correctedPosition: Schema.optionalKey(
                    Schema.Struct({
                      accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description:
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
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
                      timestamp: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'Timestamp for the corrected position' }),
                      ),
                    }).annotate({
                      description: 'HERE Tracking estimate of more correct position.',
                    }),
                  ),
                  reason: Schema.String.annotate({
                    description: 'Reason why position was considered to be an outlier.',
                  }),
                }).annotate({
                  description:
                    'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                }),
              ),
            }).annotate({
              description: 'Values computed by HERE Tracking based on other data available.',
            }),
          ),
          iccid: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 18, {
                expected: 'a string of at least 18 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 22, {
                expected: 'a string of at most 22 characters',
              }),
            ).annotate({ description: 'SIM card integrated circuit card identifier (ICCID)' }),
          ),
          imsi: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
              description: "The IMSI of the device's SIM card.\n",
              jsonSchemaExamples: ['123456789012345'],
            }),
          ),
          mode: Schema.optionalKey(
            Schema.Literals(['unknown', 'normal', 'flight', 'transport', 'sleep']).annotate({
              description:
                "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
            }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
              description:
                'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
              jsonSchemaExamples: ['+491234567890'],
            }),
          ),
          reportedSensorData: Schema.optionalKey(
            Schema.Struct({
              accelerationG: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-100),
                  Schema.isLessThanOrEqualTo(100),
                ).annotate({ description: 'A g-force value of acceleration.' }),
              ),
              batteryIsCharging: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'True if device battery is charging.' }),
              ),
              batteryLevel: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(100),
                ).annotate({ description: 'A value of percentage battery level.' }),
              ),
              deviceIsAttached: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True if device is attached to an object.',
                }),
              ),
              deviceIsStationary: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "True if device hasn't detected movement.",
                }),
              ),
              deviceIsTampered: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'True if device is tampered.' }),
              ),
              pressureHpa: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(300),
                  Schema.isLessThanOrEqualTo(1500),
                ).annotate({ description: 'A value of pressure in hectopascal.' }),
              ),
              relativeHumidity: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(100),
                ).annotate({ description: 'A value of relative humidity in percent.' }),
              ),
              temperatureC: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-70),
                  Schema.isLessThanOrEqualTo(100),
                ).annotate({ description: 'A value of temperature in celcius.' }),
              ),
              tiltDegree: Schema.optionalKey(
                Schema.Number.annotate({ description: 'A value of tilt in degrees.' }),
              ),
            }).annotate({
              description: 'The last known device sensor data reported by the device.\n',
            }),
          ),
          stateVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
            }),
          ),
        }).annotate({
          description:
            'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
        }),
      ),
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'This describes when the reported measurements were taken.\n' }),
      ),
    }).annotate({
      description:
        'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
    }),
  }),
  trackingId: Schema.optionalKey(
    Schema.String.check(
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
  ),
}).annotate({ identifier: 'shadowV4' })

export type ShadowV4 = Schema.Schema.Type<typeof ShadowV4Schema>

export const ShadowsUpdateBodySchema = Schema.StructWithRest(
  Schema.Struct({
    desired: Schema.StructWithRest(
      Schema.Struct({
        payload: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
          }),
        ),
        system: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              detectOutliers: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets outlier detection on or off',
                }),
              ),
              disableTracking: Schema.optionalKey(
                Schema.Struct({
                  periods: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        begin: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(2),
                            Schema.isLessThanOrEqualTo(4102448400000),
                          ).annotate({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                          }),
                        ),
                        end: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(2),
                            Schema.isLessThanOrEqualTo(4102448400000),
                          ).annotate({
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                          }),
                        ),
                      }),
                    )
                      .check(Schema.isMinLength(0), Schema.isMaxLength(1))
                      .annotate({
                        description:
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                      }),
                  ),
                  position: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
                          'bt',
                          'country',
                          'gsm',
                          'wcdma',
                          'tdscdma',
                          'lte',
                          'cdma',
                          'wlan',
                          'gps',
                        ]).annotate({
                          description:
                            'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define position methods to be disabled' }),
                  ),
                  sensors: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal('all').annotate({
                        description:
                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                      }),
                      Schema.Array(
                        Schema.Literals([
                          'accelerationG',
                          'deviceIsAttached',
                          'deviceIsStationary',
                          'batteryIsCharging',
                          'batteryLevel',
                          'pressureHpa',
                          'relativeHumidity',
                          'deviceIsTampered',
                          'temperatureC',
                          'tiltDegree',
                        ]).annotate({
                          description:
                            'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                        }),
                      ).check(Schema.isMinLength(1)),
                      Schema.Literal('').annotate({
                        description:
                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                      }),
                    ]).annotate({ description: 'Define sensors to be disabled' }),
                  ),
                }).annotate({
                  description:
                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                }),
              ),
              rate: Schema.optionalKey(
                Schema.Struct({
                  distanceM: Schema.optionalKey(
                    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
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
                }).annotate({
                  description:
                    'This can be used to specify the rates at which the device performs certain tasks.',
                }),
              ),
              sensorLoggingConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      samplingFrequency: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        }),
                      ),
                      type: Schema.Literals([
                        'acceleration',
                        'pressure',
                        'temperature',
                        'humidity',
                        'gnss',
                      ]).annotate({ description: 'Type of single sensor logging configuration' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['samplingFrequency', 'type'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
                  .annotate({
                    description: 'An array of objects that holds sensor logging configurations',
                  }),
              ),
              sensorLoggingEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Flag that sets sensor logging on or off' }),
              ),
              syncGeofences: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets efficient geofencing on or off',
                }),
              ),
              wlanConfigurations: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      password: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 8, {
                            expected: 'a string of at least 8 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 63, {
                            expected: 'a string of at most 63 characters',
                          }),
                        ).annotate({
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        }),
                      ),
                      securityMode: Schema.Literals(['none', 'wpa2psk']).annotate({
                        description: 'Selected security mode',
                      }),
                      ssid: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 32, {
                          expected: 'a string of at most 32 characters',
                        }),
                      ).annotate({
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                      ssidIsHidden: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Flag that informs if SSID is hidden',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['password', 'securityMode', 'ssid', 'ssidIsHidden'].includes(key),
                      ),
                    ),
                  ),
                )
                  .check(Schema.isMinLength(0), Schema.isMaxLength(10))
                  .annotate({ description: 'An array of objects that holds wlan configurations' }),
              ),
              wlanConnectivityEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'A boolean value that sets wlan connectivity on or off',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'detectOutliers',
                    'disableTracking',
                    'rate',
                    'sensorLoggingConfigurations',
                    'sensorLoggingEnabled',
                    'syncGeofences',
                    'wlanConfigurations',
                    'wlanConnectivityEnabled',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
            }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['payload', 'system'].includes(key)),
        ),
      )
      .annotate({ description: 'The desired shadow of the device.\n' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['desired'].includes(key))))
  .annotate({ identifier: 'shadowsUpdateBody' })

export type ShadowsUpdateBody = Schema.Schema.Type<typeof ShadowsUpdateBodySchema>

export const ShipmentSchema = Schema.Struct({
  shipmentId: Schema.String.check(
    Schema.isPattern(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
  ).annotate({ description: 'Shipment ID' }),
})
  .annotate({ description: 'Response body contains a single shipment object.\n' })
  .annotate({ identifier: 'shipment' })

export type Shipment = Schema.Schema.Type<typeof ShipmentSchema>

export const ShipmentDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1000, {
    expected: 'a string of at most 1000 characters',
  }),
)
  .annotate({ description: 'Description of the shipment' })
  .annotate({ identifier: 'shipmentDescription' })

export type ShipmentDescription = Schema.Schema.Type<typeof ShipmentDescriptionSchema>

export const ShipmentFromBodySchema = Schema.StructWithRest(
  Schema.Struct({
    autoStart: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description:
        'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the shipment' }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the shipment' }),
    ),
    providedEta: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ETA for the shipment' }),
    ),
    providedEtd: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ETD for the shipment' }),
    ),
    ruleIds: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
    ),
    segments: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the segment' }),
          ),
          destination: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Destination location of this segment' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the segment' }),
          ),
          origin: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Origin location of this segment' }),
          providedEta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'ETA for the segment' }),
          ),
          providedEtd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'ETD for the segment' }),
          ),
          trackingId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'ID of the tracking device that produces data for this segment',
            }),
          ),
          transportMode: Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
            description: 'Transport mode of the segment',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'description',
                'destination',
                'name',
                'origin',
                'providedEta',
                'providedEtd',
                'trackingId',
                'transportMode',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          description: 'A segment of a shipment.',
          jsonSchemaExamples: [
            {
              description: 'From factory to port',
              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              name: 'Truck transport',
              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
        }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(20))
      .annotate({
        description: 'Array of objects each defining the origin and destination of the segment',
      }),
    subShipment: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Flag telling if shipment is a subShipment.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'autoStart',
          'description',
          'name',
          'providedEta',
          'providedEtd',
          'ruleIds',
          'segments',
          'subShipment',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Body for creating a shipment',
    jsonSchemaExamples: [
      {
        autoStart: true,
        description: 'A shipment consisting of four segments',
        name: 'From Portugal to Panama',
        ruleIds: ['712dde2c-20e6-4903-82f1-0beb0dd9e4bd', '6d1da24b-5187-42ab-9eb5-1e43c61b6bae'],
        segments: [
          {
            description: 'From factory to port',
            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            name: 'Truck transport',
            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
          {
            description: 'From port to another port',
            destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
            name: 'Marine transport',
            origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
            transportMode: 'sea',
          },
          {
            description: 'From port to storage',
            destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
            name: 'Truck transport',
            origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
        ],
        subShipment: false,
      },
    ],
  })
  .annotate({ identifier: 'shipmentFromBody' })

export type ShipmentFromBody = Schema.Schema.Type<typeof ShipmentFromBodySchema>

export const ShipmentFromPlanSchema = Schema.StructWithRest(
  Schema.Struct({
    shipmentDeparture: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
      }),
    ),
    shipmentPlanId: Schema.String.check(
      Schema.isPattern(
        /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    ).annotate({ description: 'Shipment plan ID' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['shipmentDeparture', 'shipmentPlanId'].includes(key)),
    ),
  )
  .annotate({
    description: 'Create shipment from an existing shipment plan',
    jsonSchemaExamples: [
      {
        shipmentDeparture: '2020-10-23T11:40:01Z',
        shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
      },
    ],
  })
  .annotate({ identifier: 'shipmentFromPlan' })

export type ShipmentFromPlan = Schema.Schema.Type<typeof ShipmentFromPlanSchema>

export const ShipmentIdSchema = Schema.String.check(
  Schema.isPattern(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
)
  .annotate({ description: 'Shipment ID' })
  .annotate({ identifier: 'shipmentId' })

export type ShipmentId = Schema.Schema.Type<typeof ShipmentIdSchema>

export const ShipmentIdsSchema = Schema.Array(
  Schema.String.check(
    Schema.isPattern(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
  ).annotate({ description: 'Shipment ID' }),
)
  .annotate({ description: 'Array of shipment IDs' })
  .annotate({ identifier: 'shipmentIds' })

export type ShipmentIds = Schema.Schema.Type<typeof ShipmentIdsSchema>

export const ShipmentNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ description: 'Name of the shipment' })
  .annotate({ identifier: 'shipmentName' })

export type ShipmentName = Schema.Schema.Type<typeof ShipmentNameSchema>

export const ShipmentPlanIdsSchema = Schema.Array(
  Schema.String.check(
    Schema.isPattern(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
  ).annotate({ description: 'Shipment plan ID' }),
)
  .check(Schema.isMinLength(1), Schema.isMaxLength(100))
  .annotate({
    description:
      'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
  })
  .annotate({ identifier: 'shipmentPlanIds' })

export type ShipmentPlanIds = Schema.Schema.Type<typeof ShipmentPlanIdsSchema>

export const ShipmentReportErrorSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).annotate({ description: 'An HTTP status code' }),
  details: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'An optional object containing more information about the error',
    }),
  ),
  error: Schema.String.annotate({ description: 'An HTTP error description' }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'An error ID that allows you to trace the error details',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Descriptive text that explains the error' }),
  ),
}).annotate({ identifier: 'shipmentReportError' })

export type ShipmentReportError = Schema.Schema.Type<typeof ShipmentReportErrorSchema>

export const ShipmentReportIdSchema = Schema.String.check(
  Schema.isPattern(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
)
  .annotate({ description: 'Shipment report ID' })
  .annotate({ identifier: 'shipmentReportId' })

export type ShipmentReportId = Schema.Schema.Type<typeof ShipmentReportIdSchema>

export const ShipmentReportStatusSchema = Schema.Literals([
  'completed',
  'failed',
  'ongoing',
  'pending',
]).annotate({ identifier: 'shipmentReportStatus' })

export type ShipmentReportStatus = Schema.Schema.Type<typeof ShipmentReportStatusSchema>

export const ShipmentRulesBodySchema = Schema.StructWithRest(
  Schema.Struct({
    geofenceIds: Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
    )
      .check(Schema.isMaxLength(15))
      .annotate({ description: 'Array of geofence IDs' }),
    ruleIds: Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    )
      .check(Schema.isMaxLength(15))
      .annotate({ description: 'Array of rule IDs' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['geofenceIds', 'ruleIds'].includes(key)),
    ),
  )
  .annotate({ identifier: 'shipmentRulesBody' })

export type ShipmentRulesBody = Schema.Schema.Type<typeof ShipmentRulesBodySchema>

export const ShipmentScheduleCountSchema = Schema.Struct({
  ...Schema.Struct({
    SHIPMENT_DELAYED: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    SHIPMENT_EARLY: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    SHIPMENT_ON_TIME: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    eventSource: Schema.Literal('shipmentSchedule'),
  }).fields,
  ...Schema.Struct({
    ruleId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    ),
    total: Schema.Number.annotate({
      description: 'Number of devices associated to the respective rule or rules.',
    }),
  }).fields,
}).annotate({ identifier: 'shipmentScheduleCount' })

export type ShipmentScheduleCount = Schema.Schema.Type<typeof ShipmentScheduleCountSchema>

export const ShipmentStatusSchema = Schema.Literals([
  'pending',
  'ongoing',
  'completed',
  'cancelled',
])
  .annotate({ description: 'Status of the shipment' })
  .annotate({ identifier: 'shipmentStatus' })

export type ShipmentStatus = Schema.Schema.Type<typeof ShipmentStatusSchema>

export const StartIndexSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
  .annotate({ description: 'Start of returned block from a list. Default 0.' })
  .annotate({ identifier: 'startIndex' })

export type StartIndex = Schema.Schema.Type<typeof StartIndexSchema>

export const StartedAfterSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({
    description:
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
  })
  .annotate({ identifier: 'startedAfter' })

export type StartedAfter = Schema.Schema.Type<typeof StartedAfterSchema>

export const StartedBeforeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({
    description:
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
  })
  .annotate({ identifier: 'startedBefore' })

export type StartedBefore = Schema.Schema.Type<typeof StartedBeforeSchema>

export const StatusSchema = Schema.Literals([
  'pending',
  'ongoing',
  'completed',
  'cancelled',
]).annotate({ identifier: 'status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const StatusResponseJsonSchema = Schema.Struct({
  ...Schema.Struct({
    count: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(1000)))
      .annotate({ description: 'The number of items in the response.' }),
    pageToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Struct({
            ...Schema.Struct({
              ruleId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
              timestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
              trackingId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            }).fields,
            ...Schema.Struct({
              eventSource: Schema.Literals(['attach', 'tamper', 'online']).annotate({
                description: 'The event source rule type.\n',
              }),
              eventType: Schema.Literals(['FALSE_TO_TRUE', 'TRUE_TO_FALSE']),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              ruleId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
              timestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
              trackingId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            }).fields,
            ...Schema.Struct({
              eventSource: Schema.Literals([
                'battery',
                'humidity',
                'pressure',
                'temperature',
              ]).annotate({ description: 'The event source rule type.\n' }),
              eventType: Schema.Literals(['BELOW_RANGE', 'IN_RANGE', 'ABOVE_RANGE']),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              ruleId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
              timestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
              trackingId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            }).fields,
            ...Schema.Struct({
              eventSource: Schema.Literal('acceleration').annotate({
                description: 'The event source: acceleration rule\n',
              }),
              eventType: Schema.Literal('EVENT'),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              ruleId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
              timestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
              trackingId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            }).fields,
            ...Schema.Struct({
              eventSource: Schema.Literal('geofence').annotate({
                description: 'The event source: geofence rule\n',
              }),
              eventType: Schema.Literals(['INSIDE_GEOFENCE', 'OUTSIDE_GEOFENCE']),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              ruleId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
              timestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
              trackingId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            }).fields,
            ...Schema.Struct({
              eventSource: Schema.Literal('dwelling').annotate({
                description: 'The event source: dwelling rule\n',
              }),
              eventType: Schema.Literals(['DWELLING_STARTED', 'DWELLING_ENDED']),
              geofenceId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'An ID of a geofence that triggered the dwelling event\n',
              }),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              ruleId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
              timestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
              trackingId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            }).fields,
            ...Schema.Struct({
              eventSource: Schema.Literal('detention').annotate({
                description: 'The event source: detention rule\n',
              }),
              eventType: Schema.Literals(['DETENTION_STARTED', 'DETENTION_ENDED']),
            }).fields,
          }),
          Schema.Struct({
            ...Schema.Struct({
              ruleId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
              timestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
              trackingId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            }).fields,
            ...Schema.Struct({
              eventSource: Schema.Literal('utilization').annotate({
                description: 'The event source: utilization rule\n',
              }),
              eventType: Schema.Literals(['UTILIZED', 'UNUTILIZED']),
            }).fields,
          }),
          Schema.Struct({
            eventSource: Schema.optionalKey(
              Schema.Literal('stock').annotate({ description: 'The event source: stock rule\n' }),
            ),
            eventType: Schema.optionalKey(
              Schema.Literals(['OVERSTOCK', 'NORMAL_VOLUME', 'UNDERSTOCK']).annotate({
                description:
                  'The "OVERSTOCK" type - Events are triggered when the number of assets\nis over a maximum stock volume.\n\nThe "UNDERSTOCK" type - Events are triggered when the number of assets\nis under a minimum stock volume.\n\nThe "NORMAL_VOLUME" type - Events are triggered when the number of assets\nis between the minimum stock volume and the maximum stock volume.\n',
              }),
            ),
            ruleId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
            ),
            timestamp: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
            ),
          }),
          Schema.Struct({
            ...Schema.Struct({
              ruleId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
              timestamp: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(4102448400000),
              ).annotate({
                description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
              trackingId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            }).fields,
            ...Schema.Struct({
              eventSource: Schema.Literal('shipmentSchedule'),
              eventType: Schema.Literals([
                'SHIPMENT_EARLY',
                'SHIPMENT_ON_TIME',
                'SHIPMENT_DELAYED',
              ]),
              segmentId: Schema.String.check(
                Schema.isPattern(
                  /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({
                description: 'An ID of the segment where the schedule deviation was detected\n',
              }),
              segmentStatus: Schema.Literals([
                'pending',
                'ongoing',
                'completed',
                'cancelled',
              ]).annotate({ description: 'Status of the segment.' }),
            }).fields,
          }),
        ]),
      ),
    ),
  }).fields,
}).annotate({ identifier: 'statusResponseJson' })

export type StatusResponseJson = Schema.Schema.Type<typeof StatusResponseJsonSchema>

export const StorageSchema = Schema.Literals(['aliases', 'labels', 'metadata'])
  .annotate({ description: 'Which data storage API has the given key and value.' })
  .annotate({ identifier: 'storage' })

export type Storage = Schema.Schema.Type<typeof StorageSchema>

export const SubShipmentSchema = Schema.Boolean.annotate({
  description: 'Flag telling if shipment is a subShipment.',
}).annotate({ identifier: 'subShipment' })

export type SubShipment = Schema.Schema.Type<typeof SubShipmentSchema>

export const SucceededSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description: 'The number of devices for which all planned upload operations succeeded.',
  })
  .annotate({ identifier: 'succeeded' })

export type Succeeded = Schema.Schema.Type<typeof SucceededSchema>

export const TagLabelsSchema = Schema.Array(
  Schema.String.annotate({ description: 'Arbitrary tag to be assigned to the device' }),
)
  .check(Schema.isMaxLength(10))
  .annotate({ description: 'Arbitrary tags to be assigned to the device' })
  .annotate({ identifier: 'tagLabels' })

export type TagLabels = Schema.Schema.Type<typeof TagLabelsSchema>

export const TelemetrySchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
    }),
  ),
  position: Schema.optionalKey(
    Schema.Struct({
      accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
      }),
      alt: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
        }),
      ),
      altaccuracy: Schema.optionalKey(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
        }),
      ),
      confidence: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(50),
          Schema.isLessThanOrEqualTo(95),
        ).annotate({
          description:
            'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
        }),
      ),
      floor: Schema.optionalKey(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The building id' }),
          level: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-999),
            Schema.isLessThanOrEqualTo(999),
          ).annotate({ description: 'The floor in the building in integer format' }),
          name: Schema.String.annotate({ description: 'The building name' }),
        }).annotate({ description: 'The building where the measurements were taken' }),
      ),
      heading: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(359),
        ).annotate({
          description:
            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
        }),
      ),
      lat: Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-90),
        Schema.isLessThanOrEqualTo(90),
      ).annotate({
        description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
      }),
      lng: Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-180),
        Schema.isLessThanOrEqualTo(180),
      ).annotate({
        description: 'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
      }),
      satellitecount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(50),
        ).annotate({
          description:
            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
        }),
      ),
      speed: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
        }),
      ),
      timestamp: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2),
          Schema.isLessThanOrEqualTo(4102448400000),
        ).annotate({ description: 'Timestamp of the position' }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
        }),
      ),
      wlancount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(254),
        ).annotate({
          description:
            "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
        }),
      ),
    }).annotate({ description: 'The device location' }),
  ),
  scan: Schema.optionalKey(
    Schema.Struct({
      bt: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            eddystoneId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 24, {
                  expected: 'a string of 24 characters',
                }),
              ).annotate({
                description:
                  'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
              }),
            ),
            iBeaconId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 28, {
                  expected: 'a string of 28 characters',
                }),
              ).annotate({
                description:
                  'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
              }),
            ),
            mac: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                ),
              ).annotate({
                description:
                  'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
              }),
            ),
            rss: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-128),
              Schema.isLessThanOrEqualTo(0),
            ).annotate({ description: 'Received signal strength (dBm) at the terminal' }),
            timestamp: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time of the measurement (UTC)' }),
            ),
          }).annotate({
            description:
              'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
          }),
        )
          .check(Schema.isMaxLength(128))
          .annotate({ description: 'Bluetooth access points' }),
      ),
      cdma: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            baselat: Schema.optionalKey(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(-90),
                Schema.isLessThanOrEqualTo(90),
              ).annotate({ description: 'Base station latitude (Optional)' }),
            ),
            baselng: Schema.optionalKey(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(-180),
                Schema.isLessThanOrEqualTo(180),
              ).annotate({ description: 'Base station longitude (Optional)' }),
            ),
            bsid: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(65535),
            ).annotate({ description: 'Base Station ID, BID' }),
            channel: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2047),
              ).annotate({
                description:
                  'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
              }),
            ),
            nid: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(65535),
            ).annotate({ description: 'Network Id, NID' }),
            nmr: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  bsid: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(65535),
                    ).annotate({ description: 'Base Station ID (Optional)' }),
                  ),
                  channel: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2047),
                  ).annotate({ description: 'CDMA channel frequency' }),
                  frequency: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(2047),
                    ).annotate({ description: "Deprecated. Use 'channel' instead." }),
                  ),
                  pilotpower: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-142),
                      Schema.isLessThanOrEqualTo(-49),
                    ).annotate({
                      description:
                        'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                    }),
                  ),
                  pnoffset: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(511),
                  ).annotate({ description: 'Pseudonoise offset' }),
                }).annotate({ description: 'CDMA Network measurement' }),
              )
                .check(Schema.isMaxLength(32))
                .annotate({ description: 'CDMA Network measurements (Optional)' }),
            ),
            pilotpower: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-142),
                Schema.isLessThanOrEqualTo(-49),
              ).annotate({
                description:
                  'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
              }),
            ),
            pnoffset: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(511),
              ).annotate({
                description:
                  'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
              }),
            ),
            rz: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(4095),
              ).annotate({ description: 'Registration zone (Optional)' }),
            ),
            sid: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(32767),
            ).annotate({ description: 'System Id, SID' }),
            timestamp: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time of the cell measurement (UTC) (Optional)' }),
            ),
          }).annotate({ description: 'CDMA measurement' }),
        )
          .check(Schema.isMaxLength(16))
          .annotate({ description: 'CDMA cells' }),
      ),
      country: Schema.optionalKey(
        Schema.Struct({
          mcc: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(200),
            Schema.isLessThanOrEqualTo(999),
          ).annotate({ description: 'Mobile Country Code' }),
        }).annotate({
          description:
            'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
        }),
      ),
      gps: Schema.optionalKey(
        Schema.Struct({
          accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
          }),
          alt: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
            }),
          ),
          altaccuracy: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
            }),
          ),
          heading: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(359),
            ).annotate({
              description:
                'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
            }),
          ),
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
          satellitecount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ).annotate({
              description:
                "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
            }),
          ),
          speed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2),
              Schema.isLessThanOrEqualTo(4102448400000),
            ).annotate({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
          ),
        }).annotate({
          description:
            "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
        }),
      ),
      gsm: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            bcch: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(1023),
              ).annotate({
                description:
                  'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
              }),
            ),
            bsic: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(63),
              ).annotate({
                description:
                  'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
              }),
            ),
            cid: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(65535),
            ).annotate({
              description:
                'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
            }),
            lac: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(65535),
            ).annotate({ description: 'Location Area Code' }),
            mcc: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(200),
              Schema.isLessThanOrEqualTo(999),
            ).annotate({ description: 'Mobile Country Code' }),
            mnc: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(999),
            ).annotate({ description: 'Mobile Network Code' }),
            nmr: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  bcch: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1023),
                  ).annotate({
                    description:
                      'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                  }),
                  bsic: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(63),
                  ).annotate({
                    description: 'Base Station Identity Code (for instance, color code)',
                  }),
                  cid: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(65535),
                    ).annotate({ description: 'Cell Identifier (Optional)' }),
                  ),
                  lac: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(65535),
                    ).annotate({ description: 'Location Area Code (Optional)' }),
                  ),
                  rxlevel: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-110),
                      Schema.isLessThanOrEqualTo(-25),
                    ).annotate({
                      description:
                        'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                    }),
                  ),
                }).annotate({ description: 'GSM Network measurement' }),
              )
                .check(Schema.isMaxLength(16))
                .annotate({ description: 'Network measurements (Optional)' }),
            ),
            rxlevel: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-110),
                Schema.isLessThanOrEqualTo(-25),
              ).annotate({
                description:
                  'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
              }),
            ),
            ta: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(63),
              ).annotate({
                description:
                  'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
              }),
            ),
            timestamp: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time of the cell measurement (UTC) (Optional)' }),
            ),
          }).annotate({ description: 'GSM measurement' }),
        )
          .check(Schema.isMaxLength(16))
          .annotate({ description: 'GSM cells (GERAN)' }),
      ),
      lte: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            cid: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(268435455),
            ).annotate({
              description:
                'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
            }),
            earfcn: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(65535),
              ).annotate({
                description:
                  'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
              }),
            ),
            mcc: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(200),
              Schema.isLessThanOrEqualTo(999),
            ).annotate({ description: 'Mobile Country Code' }),
            mnc: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(999),
            ).annotate({ description: 'Mobile Network Code' }),
            nmr: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  cid: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(268435455),
                    ).annotate({ description: 'E-UTRA Cell Identifier (Optional)' }),
                  ),
                  earfcn: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(65535),
                  ).annotate({ description: 'Evolved Absolute Radio Frequency Channel' }),
                  pci: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(503),
                  ).annotate({ description: 'Physical Cell Identity' }),
                  rsrp: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-140),
                      Schema.isLessThanOrEqualTo(-44),
                    ).annotate({
                      description:
                        'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                    }),
                  ),
                  rsrq: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-19.5),
                      Schema.isLessThanOrEqualTo(-3),
                    ).annotate({
                      description:
                        'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                    }),
                  ),
                }).annotate({ description: 'LTE Network measurement' }),
              )
                .check(Schema.isMaxLength(16))
                .annotate({ description: 'Network measurements (Optional)' }),
            ),
            pci: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(503),
              ).annotate({
                description:
                  'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
              }),
            ),
            rsrp: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-140),
                Schema.isLessThanOrEqualTo(-44),
              ).annotate({
                description:
                  'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
              }),
            ),
            rsrq: Schema.optionalKey(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(-19.5),
                Schema.isLessThanOrEqualTo(-3),
              ).annotate({
                description:
                  'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
              }),
            ),
            ta: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(1282),
              ).annotate({
                description:
                  'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
              }),
            ),
            tac: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(65535),
              ).annotate({ description: 'Tracking Area Code (Optional)' }),
            ),
            timestamp: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time of the cell measurement (UTC) (Optional)' }),
            ),
          }).annotate({ description: 'LTE measurement' }),
        )
          .check(Schema.isMaxLength(16))
          .annotate({ description: 'LTE cells (E-UTRA, 4G)' }),
      ),
      tdscdma: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            cellparams: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(127),
              ).annotate({
                description:
                  'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
              }),
            ),
            cid: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(268435455),
            ).annotate({
              description:
                'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
            }),
            lac: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ).annotate({ description: 'Location Area Code (Optional)' }),
            ),
            mcc: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(200),
              Schema.isLessThanOrEqualTo(999),
            ).annotate({ description: 'Mobile Country Code' }),
            mnc: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(999),
            ).annotate({ description: 'Mobile Network Code' }),
            nmr: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  cellparams: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(127),
                  ).annotate({ description: 'Cell Parameters ID (CDMA Spreading Code ID)' }),
                  cid: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(268435455),
                    ).annotate({ description: 'Cell Identifier (uc-id) (Optional)' }),
                  ),
                  pathloss: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(46),
                      Schema.isLessThanOrEqualTo(158),
                    ).annotate({
                      description:
                        'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                    }),
                  ),
                  rscp: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-120),
                      Schema.isLessThanOrEqualTo(-25),
                    ).annotate({
                      description:
                        'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                    }),
                  ),
                  uarfcn: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(16383),
                  ).annotate({ description: 'Carrier frequency of a UTRA-TDD Serving Cell' }),
                }).annotate({ description: 'TD-SCDMA Network measurement' }),
              )
                .check(Schema.isMaxLength(256))
                .annotate({
                  description:
                    'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                }),
            ),
            pathloss: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(46),
                Schema.isLessThanOrEqualTo(158),
              ).annotate({
                description:
                  'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
              }),
            ),
            rscp: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-120),
                Schema.isLessThanOrEqualTo(-25),
              ).annotate({
                description:
                  'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
              }),
            ),
            ta: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(1530),
              ).annotate({
                description:
                  'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
              }),
            ),
            timestamp: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time of the cell measurement (UTC) (Optional)' }),
            ),
            uarfcn: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(16383),
              ).annotate({
                description:
                  'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
              }),
            ),
          }).annotate({ description: 'TD-SCDMA measurement' }),
        )
          .check(Schema.isMaxLength(16))
          .annotate({ description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' }),
      ),
      wcdma: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            cid: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(268435455),
            ).annotate({
              description:
                'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
            }),
            lac: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ).annotate({ description: 'Location Area Code (Optional)' }),
            ),
            mcc: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(200),
              Schema.isLessThanOrEqualTo(999),
            ).annotate({ description: 'Mobile Country Code' }),
            mnc: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(999),
            ).annotate({ description: 'Mobile Network Code' }),
            nmr: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  cid: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(268435455),
                    ).annotate({ description: 'UTRAN Cell Identifier (uc-id) (Optional)' }),
                  ),
                  pathloss: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(46),
                      Schema.isLessThanOrEqualTo(158),
                    ).annotate({ description: 'UTRAN path loss (dB) (Optional).' }),
                  ),
                  psc: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(511),
                  ).annotate({
                    description:
                      'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                  }),
                  rscp: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-120),
                      Schema.isLessThanOrEqualTo(-25),
                    ).annotate({
                      description:
                        'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                    }),
                  ),
                  uarfcndl: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(16383),
                  ).annotate({ description: 'Downlink frequency of a UTRA-FDD Serving Cell' }),
                }).annotate({ description: 'WCDMA Network measurement' }),
              )
                .check(Schema.isMaxLength(256))
                .annotate({
                  description:
                    'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                }),
            ),
            pathloss: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(46),
                Schema.isLessThanOrEqualTo(158),
              ).annotate({ description: 'UTRAN path loss (dB) (Optional).' }),
            ),
            psc: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(511),
              ).annotate({
                description:
                  'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
              }),
            ),
            rscp: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-120),
                Schema.isLessThanOrEqualTo(-25),
              ).annotate({
                description:
                  'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
              }),
            ),
            timestamp: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time of the cell measurement (UTC) (Optional)' }),
            ),
            uarfcndl: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(16383),
              ).annotate({
                description:
                  'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
              }),
            ),
          }).annotate({ description: 'WCDMA measurement' }),
        )
          .check(Schema.isMaxLength(16))
          .annotate({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' }),
      ),
      wlan: Schema.optionalKey(
        Schema.Array(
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
            powrx: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-128),
                Schema.isLessThanOrEqualTo(0),
              ).annotate({ description: 'Received signal level (dBm) at the terminal (Optional)' }),
            ),
            timestamp: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time of the wlan measurement (UTC) (Optional)' }),
            ),
          }).annotate({ description: 'WLAN measurement' }),
        )
          .check(Schema.isMaxLength(128))
          .annotate({ description: 'WLAN access points' }),
      ),
    }).annotate({
      description: 'Radio measurements used for positioning or radio map contribution.\n',
    }),
  ),
  system: Schema.optionalKey(
    Schema.Struct({
      client: Schema.optionalKey(
        Schema.Struct({
          accelerometerSensorRange: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-1000),
                Schema.isLessThanOrEqualTo(1000),
              ),
            )
              .check(Schema.isMaxLength(5))
              .annotate({
                description:
                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
              }),
          ),
          diagnosticscode: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Device diagnostics code.' }),
          ),
          diskquota: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Available disk quota in kilobytes.',
            }),
          ),
          firmware: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({ description: 'Device firmware version information' }),
          ),
          hasAccelerometerSensor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if a device has a sensor to measure acceleration.',
            }),
          ),
          hasAttachSensor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True if a device has a sensor to detect if the device is attached to or detached from an object.',
            }),
          ),
          hasHumiditySensor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if a device has a sensor to measure humidity.',
            }),
          ),
          hasNoBattery: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'False if a device has a battery.' }),
          ),
          hasPressureSensor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if a device has a sensor to measure pressure.',
            }),
          ),
          hasTamperSensor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if a device has a sensor to detect if device is disassembled.',
            }),
          ),
          hasTemperatureSensor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if a device has a sensor to measure temperature.',
            }),
          ),
          homenetwork: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                mcc: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(200),
                    Schema.isLessThanOrEqualTo(999),
                  ).annotate({ description: 'Mobile Country Code' }),
                ),
                mnc: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(999),
                  ).annotate({ description: 'Mobile Network Code' }),
                ),
                nid: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(65535),
                  ).annotate({ description: 'Network Id, NID' }),
                ),
                sid: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(32767),
                  ).annotate({ description: 'System Id, SID' }),
                ),
              }).annotate({
                description:
                  'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
              }),
            )
              .check(Schema.isMaxLength(2))
              .annotate({
                description:
                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
              }),
          ),
          manufacturer: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Manufacturer of the device (hardware)' }),
          ),
          model: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Model of the device (hardware)' }),
          ),
          modules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                firmwareVersion: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 3, {
                      expected: 'a string of at least 3 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 60, {
                      expected: 'a string of at most 60 characters',
                    }),
                  ).annotate({ description: 'Installed firmware version' }),
                ),
                manufacturer: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 2, {
                      expected: 'a string of at least 2 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Manufacturer name' }),
                ),
                model: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Model or chip name' }),
                ),
              }).annotate({ description: 'Software information of an updateable chip.' }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'Software information of all updateable chips.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the client software accessing the HERE API' }),
          ),
          platform: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Software platform information of the device, for example operating system name and version.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({
              description:
                'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
            }),
          ),
        }).annotate({
          description: 'Information about the client device.\n',
          jsonSchemaExamples: [
            {
              accelerometerSensorRange: [2],
              diagnosticscode: 0,
              diskquota: 256,
              firmware: 'heroltexx...',
              hasAccelerometerSensor: true,
              hasAttachSensor: true,
              hasHumiditySensor: true,
              hasNoBattery: false,
              hasPressureSensor: true,
              hasTamperSensor: true,
              hasTemperatureSensor: true,
              homenetwork: [],
              manufacturer: 'Samsung',
              model: 'SM-G930F',
              name: 'HERE Tracker',
              platform: 'Android',
              version: '1.6.1',
            },
          ],
        }),
      ),
      iccid: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 18, {
            expected: 'a string of at least 18 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 22, {
            expected: 'a string of at most 22 characters',
          }),
        ).annotate({ description: 'SIM card integrated circuit card identifier (ICCID)' }),
      ),
      imsi: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
          description: "The IMSI of the device's SIM card.\n",
          jsonSchemaExamples: ['123456789012345'],
        }),
      ),
      mode: Schema.optionalKey(
        Schema.Literals(['unknown', 'normal', 'flight', 'transport', 'sleep']).annotate({
          description:
            "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
        }),
      ),
      phoneNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
          description:
            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
          jsonSchemaExamples: ['+491234567890'],
        }),
      ),
      reportedSensorData: Schema.optionalKey(
        Schema.Struct({
          accelerationG: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(-100),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'A g-force value of acceleration.' }),
          ),
          batteryIsCharging: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'True if device battery is charging.' }),
          ),
          batteryLevel: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'A value of percentage battery level.' }),
          ),
          deviceIsAttached: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'True if device is attached to an object.' }),
          ),
          deviceIsStationary: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "True if device hasn't detected movement." }),
          ),
          deviceIsTampered: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'True if device is tampered.' }),
          ),
          pressureHpa: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(300),
              Schema.isLessThanOrEqualTo(1500),
            ).annotate({ description: 'A value of pressure in hectopascal.' }),
          ),
          relativeHumidity: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'A value of relative humidity in percent.' }),
          ),
          temperatureC: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(-70),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'A value of temperature in celcius.' }),
          ),
          tiltDegree: Schema.optionalKey(
            Schema.Number.annotate({ description: 'A value of tilt in degrees.' }),
          ),
        }).annotate({ description: 'The last known device sensor data reported by the device.\n' }),
      ),
      stateVersion: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
        }),
      ),
    }).annotate({
      description:
        'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
    }),
  ),
  timestamp: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(2),
    Schema.isLessThanOrEqualTo(4102448400000),
  ).annotate({
    description:
      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
  }),
}).annotate({ identifier: 'telemetry' })

export type Telemetry = Schema.Schema.Type<typeof TelemetrySchema>

export const TimestampValueSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the beginning of the interval\n' }),
  value: Schema.Number.annotate({
    description:
      'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
  }),
}).annotate({ identifier: 'timestampValue' })

export type TimestampValue = Schema.Schema.Type<typeof TimestampValueSchema>

export const TotalSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
  .annotate({ description: 'Total number of elements that can be received with current query.' })
  .annotate({ identifier: 'total' })

export type Total = Schema.Schema.Type<typeof TotalSchema>

export const TotalAddedDevicesSchema = Schema.Struct({
  totalAddedDevices: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
    { description: 'Number of external devices added to the connector.' },
  ),
}).annotate({ identifier: 'totalAddedDevices' })

export type TotalAddedDevices = Schema.Schema.Type<typeof TotalAddedDevicesSchema>

export const TotalDevicesSchema = Schema.Number.check(Schema.isInt())
  .annotate({ description: 'The total number of devices to be uploaded in this job.' })
  .annotate({ identifier: 'totalDevices' })

export type TotalDevices = Schema.Schema.Type<typeof TotalDevicesSchema>

export const TrackingIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({
    description:
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
  })
  .annotate({ identifier: 'trackingId' })

export type TrackingId = Schema.Schema.Type<typeof TrackingIdSchema>

export const TrackingIdOrShipmentIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({
    description:
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
  })
  .annotate({ identifier: 'trackingIdOrShipmentId' })

export type TrackingIdOrShipmentId = Schema.Schema.Type<typeof TrackingIdOrShipmentIdSchema>

export const TrackingIdValueSchema = Schema.Struct({
  trackingId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'Tracking ID on which the `value` is calculated\n' }),
  value: Schema.Number.annotate({
    description:
      'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
  }),
}).annotate({ identifier: 'trackingIdValue' })

export type TrackingIdValue = Schema.Schema.Type<typeof TrackingIdValueSchema>

export const TrackingIdsSchema = Schema.Array(
  Schema.String.check(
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
)
  .check(Schema.isMinLength(1), Schema.isMaxLength(50))
  .annotate({ description: 'Array of tracking IDs (external IDs are also permitted here)' })
  .annotate({ identifier: 'trackingIds' })

export type TrackingIds = Schema.Schema.Type<typeof TrackingIdsSchema>

export const TrainingResponseSchema = Schema.Struct({
  trainingStatus: Schema.Struct({
    metadata: Schema.optionalKey(
      Schema.Struct({
        coordinate: Schema.optionalKey(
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
          }).annotate({ description: 'Training data position' }),
        ),
        timestamp: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2),
            Schema.isLessThanOrEqualTo(4102448400000),
          ).annotate({ description: 'Training data timestamp' }),
        ),
        trackingId: Schema.optionalKey(
          Schema.String.check(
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
        ),
        usedWlanApCount: Schema.Number.annotate({
          description: 'The number of WLAN access point used in training',
        }),
      }),
    ),
    trained: Schema.Boolean.annotate({ description: 'True if the POI geofence is trained' }),
  }),
}).annotate({ identifier: 'trainingResponse' })

export type TrainingResponse = Schema.Schema.Type<typeof TrainingResponseSchema>

export const TrainingTestResponseSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({
      coordinate: Schema.optionalKey(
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
        }).annotate({ description: 'Training data position' }),
      ),
      timestamp: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2),
          Schema.isLessThanOrEqualTo(4102448400000),
        ).annotate({ description: 'Training data timestamp' }),
      ),
      trackingId: Schema.optionalKey(
        Schema.String.check(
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
      ),
      usedWlanApCount: Schema.Number.annotate({
        description: 'The number of WLAN access point used in training',
      }),
    }),
  ),
  reason: Schema.optionalKey(Schema.String),
  success: Schema.Boolean,
}).annotate({ identifier: 'trainingTestResponse' })

export type TrainingTestResponse = Schema.Schema.Type<typeof TrainingTestResponseSchema>

export const TransitionSchema = Schema.StructWithRest(
  Schema.Struct({
    geofence: Schema.optionalKey(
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
          }).annotate({ description: 'An object that defines the area of a polygonal geofence.' }),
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
    geofenceId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Must be a valid UUIDv4.\n',
    }),
    inOut: Schema.Literals(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE']),
    notificationStatus: Schema.Literals(['SENT', 'NOT_SENT']),
    timestamp: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(4102448400000),
    ).annotate({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
    trackingId: Schema.String.check(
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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'geofence',
          'geofenceId',
          'inOut',
          'notificationStatus',
          'timestamp',
          'trackingId',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
    jsonSchemaExamples: [
      {
        geofence:
          '{ "name": "Berlin Office", "type": "circle", "definition": { "center": { "lat": 52.5308398, "lng": 13.38490035}, "radius": 100 }, "description": "An area in berlin" }',
        geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
        inOut: 'PING_IN_FENCE',
        notificationStatus: 'NOT_SENT',
        timestamp: 1499258057036,
        trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
      },
    ],
  })
  .annotate({ identifier: 'transition' })

export type Transition = Schema.Schema.Type<typeof TransitionSchema>

export const TransportModeSchema = Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined'])
  .annotate({ description: 'Transport mode of the segment' })
  .annotate({ identifier: 'transportMode' })

export type TransportMode = Schema.Schema.Type<typeof TransportModeSchema>

export const TypeSchema = Schema.Literals(['create', 'delete'])
  .annotate({ description: 'Type of bulk job (either `create` or `delete`)' })
  .annotate({ identifier: 'type' })

export type Type = Schema.Schema.Type<typeof TypeSchema>

export const TypeLabelSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({
    description:
      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
  })
  .annotate({ identifier: 'typeLabel' })

export type TypeLabel = Schema.Schema.Type<typeof TypeLabelSchema>

export const UnclaimOnlySchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)
  .annotate({
    description:
      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
  })
  .annotate({ identifier: 'unclaimOnly' })

export type UnclaimOnly = Schema.Schema.Type<typeof UnclaimOnlySchema>

export const UpdateResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(
      Schema.Literals([
        'pending',
        'ongoing',
        'completed',
        'failed',
        'cancelled',
        'acknowledged',
      ]).annotate({ description: 'Status of the bulk upload.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))
  .annotate({ identifier: 'updateResponse' })

export type UpdateResponse = Schema.Schema.Type<typeof UpdateResponseSchema>

export const UpdateSegmentBodySchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the segment' }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the segment' }),
    ),
    providedEta: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ETA for the segment' }),
    ),
    providedEtd: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ETD for the segment' }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
        description: 'Status of the segment',
      }),
    ),
    trackingId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'ID of the tracking device that produces data for the segment' }),
    ),
    transportMode: Schema.optionalKey(
      Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
        description: 'Transport mode of the segment',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'name',
          'providedEta',
          'providedEtd',
          'status',
          'trackingId',
          'transportMode',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A segment of a shipment.',
    jsonSchemaExamples: [
      {
        description: 'From factory to port',
        name: 'Truck transport',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
    ],
  })
  .annotate({ identifier: 'updateSegmentBody' })

export type UpdateSegmentBody = Schema.Schema.Type<typeof UpdateSegmentBodySchema>

export const UpdateSegmentPlanBodySchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the segment' }),
    ),
    durationS: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Segment duration in seconds.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the segment' }),
    ),
    trackingId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'ID of the tracking device that produces data for this segment' }),
    ),
    transportMode: Schema.optionalKey(
      Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
        description: 'Transport mode of the segment',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'durationS', 'name', 'trackingId', 'transportMode'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A segment of a shipment plan.',
    jsonSchemaExamples: [
      {
        description: 'From factory to port',
        durationS: 3600,
        name: 'Truck transport',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
    ],
  })
  .annotate({ identifier: 'updateSegmentPlanBody' })

export type UpdateSegmentPlanBody = Schema.Schema.Type<typeof UpdateSegmentPlanBodySchema>

export const UpdateShipmentBodySchema = Schema.StructWithRest(
  Schema.Struct({
    autoStart: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the shipment' }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the shipment' }),
    ),
    providedEta: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ETA for the shipment' }),
    ),
    providedEtd: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ETD for the shipment' }),
    ),
    ruleIds: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
    ),
    segments: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the segment' }),
            ),
            destination: Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Destination location of this segment' }),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the segment' }),
            ),
            origin: Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Origin location of this segment' }),
            providedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'ETA for the segment' }),
            ),
            providedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'ETD for the segment' }),
            ),
            trackingId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
              description: 'Transport mode of the segment',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'description',
                  'destination',
                  'name',
                  'origin',
                  'providedEta',
                  'providedEtd',
                  'trackingId',
                  'transportMode',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'A segment of a shipment.',
            jsonSchemaExamples: [
              {
                description: 'From factory to port',
                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                name: 'Truck transport',
                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
            ],
          }),
      )
        .check(Schema.isMinLength(1), Schema.isMaxLength(20))
        .annotate({
          description: 'Array of objects each defining the origin and destination of the segment',
        }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
        description: 'Status of the shipment',
      }),
    ),
    subShipment: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Flag telling if shipment is a subShipment.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'autoStart',
          'description',
          'name',
          'providedEta',
          'providedEtd',
          'ruleIds',
          'segments',
          'status',
          'subShipment',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Body for updating a shipment' })
  .annotate({ identifier: 'updateShipmentBody' })

export type UpdateShipmentBody = Schema.Schema.Type<typeof UpdateShipmentBodySchema>

export const UpdateShipmentPlanBodySchema = Schema.StructWithRest(
  Schema.Struct({
    autoStart: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Description of the shipment' }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Name of the shipment' }),
    ),
    ruleIds: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
    ),
    subShipment: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Flag telling if shipment is a subShipment.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['autoStart', 'description', 'name', 'ruleIds', 'subShipment'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Body for updating a shipment plan' })
  .annotate({ identifier: 'updateShipmentPlanBody' })

export type UpdateShipmentPlanBody = Schema.Schema.Type<typeof UpdateShipmentPlanBodySchema>

export const UpdateStatusRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({ action: Schema.Literals(['cancel', 'acknowledge']) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['action'].includes(key))))
  .annotate({ identifier: 'updateStatusRequestBody' })

export type UpdateStatusRequestBody = Schema.Schema.Type<typeof UpdateStatusRequestBodySchema>

export const UtilizationCountSchema = Schema.Struct({
  ...Schema.Struct({
    UNUTILIZED: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    UTILIZED: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    eventSource: Schema.Literal('utilization'),
  }).fields,
  ...Schema.Struct({
    ruleId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    ),
    total: Schema.Number.annotate({
      description: 'Number of devices associated to the respective rule or rules.',
    }),
  }).fields,
}).annotate({ identifier: 'utilizationCount' })

export type UtilizationCount = Schema.Schema.Type<typeof UtilizationCountSchema>

export const ValueSchema = Schema.Number.annotate({
  description:
    'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
}).annotate({ identifier: 'value' })

export type Value = Schema.Schema.Type<typeof ValueSchema>

export const ValueCountSchema = Schema.Struct({
  ...Schema.Struct({
    EVENT: Schema.Number.annotate({
      description: 'Number of devices currently in this event state.\n',
    }),
    eventSource: Schema.Literal('acceleration'),
  }).fields,
  ...Schema.Struct({
    ruleId: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Must be a valid UUIDv4.\n' }),
    ),
    total: Schema.Number.annotate({
      description: 'Number of devices associated to the respective rule or rules.',
    }),
  }).fields,
}).annotate({ identifier: 'valueCount' })

export type ValueCount = Schema.Schema.Type<typeof ValueCountSchema>

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description:
    'A token obtained from a separate endpoint using client credentials and an OAuth 1.0a HMAC-SHA256 signed request.\n\nUsers are authenticated using an OAuth 1.0 bearer token obtained using the `/users/v2/login` endpoint.\n\nDevices are authenticated using an OAuth 1.0 bearer token obtained using the `/v2/token` endpoint.\n\nMake a request using the bearer token for authentication\n---\n\nMake a request with an `Authorization` header containing the obtained bearer token.\n\nExample:\n\n```\n    Authorization: Bearer h1.yxPIksZ0ViLq77f1Nh-9cg.NVgGBZVlCU8G7kjV_...\n```\n\n> **Note:** For the available authentication options, see the [Identity & Access Management Guide](https://developer.here.com/documentation/identity-access-management/dev_guide/index.html).\n',
  scheme: 'bearer',
  type: 'http',
}
export const SignedRequestSecurityScheme = {
  description:
    'HERE Tracking requires that you sign your requests for tokens. The signature method uses the OAuth 1.0 standard. For more information on this standard, see the [OAuth Core 1.0](https://oauth.net/core/1.0/) specification.\n\n> **Note:** You must create a new signature for each token request to HERE Tracking. Signatures can only be used once.\n\nCreate the Signature Base String\n---\n\nThe first step in creating a signature is to create the signature base string. This string contains the parameters to use when generating the signature.\n\n*1. To begin, make sure you have the information listed in the following table.*\n\n| Parameter                | Description                              |\n| ------------------------ | -----------------------------------------|\n| oauth\\_consumer\\_key     | The device ID for which you want to generate a token. |\n| oauth\\_signature\\_method | Always use "HMAC-SHA256".                 |\n| oauth\\_timestamp         | The number of seconds since the Unix epoch at the point the request is generated. This must be within 10 seconds of the timestamp returned by the `/v2/timestamp` endpoint. |\n| oauth\\_nonce             | A unique string for this signature. The string cannot have been used in a previous signature. Each token generation request to HERE Tracking must have a unique signature, and the value in this parameter is what is used to ensure the signature is unique. |\n| oauth\\_version           | Always use "1.0".                         |\n\n*2. Combine these values into a single string by following these steps:*\n\n   1. URL encode every key and value.\n   2. Sort the list of key-value pairs alphabetically by key.\n   3. Concatenate each key/value pair, separating each with an ampersand character ("&").\n\nThe result is a parameter string that looks like this (line breaks are added for legibility):\n\n   ```\n   oauth_consumer_key=47164fb0-b7b3-49e8-891b-650270b82cf2\n   &oauth_nonce=LIIpk4\n   &oauth_signature_method=HMAC-SHA256\n   &oauth_timestamp=1513634609\n   &oauth_version=1.0\n   ```\n\n*3. Combine the HTTP method, base URL, and parameter string into a single string called the "base string". This will be the string from which the signature is generated. The base string is in this format:*\n\n   ```\n   POST&https://tracking.api.here.com/v2/token&<URL encoded parameter string>\n   ```\n\n   The base string consists of:\n\n   1. The HTTP method in caps (POST) followed by an ampersand ("&")\n   2. The URL of the HERE Tracking token endpoint followed by an ampersand ("&")\n   3. The URL-encoded parameter string.\n\n   For example (line breaks are added for legibility):\n\n   ```\n   POST\n    &https%3A%2F%2Ftracking.api.here.com%2Fv2%2Ftoken\n    &oauth_consumer_key%3D47164fb0-b7b3-49e8-891b-650270b82cf2%26\n    oauth_nonce%3DLIIpk4%26oauth_signature_method%3DHMAC-SHA256%26\n    oauth_timestamp%3D1513634609%26oauth_version%3D1.0\n   ```\n\n   > **Note:** The URL-encoded base string should contain exactly two ampersands ("&").\n\nCreate the signature\n---\n\nThe signing key used to sign the base string is the `deviceSecret` followed by an ampersand ("&").\n\nCreate the signature by passing the signature base string and the signing key to the `HMAC-SHA256` hashing algorithm and converting the result to a `base64` string. Then, use the signature to request a token.\n\nRequest the token\n---\n\nMake a `POST` request to this endpoint with an `Authorization` header constructed from the above parameters and the generated signature.\n\nExample:\n\n```\n    Authorization: OAuth oauth_consumer_key="47164fb0-b7b3-49e8-891b-650270b82cf2",\n        oauth_signature_method="HMAC-SHA256",\n        oauth_timestamp="1513634609",\n        oauth_nonce="LIIpk4",\n        oauth_version="1.0",\n        oauth_signature="pQ9EJX14L736B%2Br7uZl4yQlO6Xw%3D"\n```\n',
  scheme: 'oauth',
  type: 'http',
}
