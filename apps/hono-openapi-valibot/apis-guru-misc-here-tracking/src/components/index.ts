import * as v from 'valibot'

export const AbortFlagSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description('Flag telling if the data upload should be aborted'),
  ),
  v.metadata({ ref: 'abortFlag' }),
)

export type AbortFlag = v.InferOutput<typeof AbortFlagSchema>

export const AddConnectorExternalDevicesSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
            ),
          ),
        ),
        externalDeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        externalDeviceInfo: v.optional(
          v.pipe(
            v.object({}),
            v.description('Other extra information related to the external device or shipment ID.'),
          ),
        ),
      }),
    ),
    v.minLength(1),
    v.maxLength(100),
  ),
  v.metadata({ ref: 'addConnectorExternalDevices' }),
)

export type AddConnectorExternalDevices = v.InferOutput<typeof AddConnectorExternalDevicesSchema>

export const AddDevicesRequestBodySchema = v.pipe(
  v.array(
    v.union([
      v.strictObject({
        areaBased: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
          ),
        ),
        distanceM: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description(
              'Send an update if the device has moved farther than the specified distance in meters',
            ),
          ),
        ),
        geofences: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Geofence ID'),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Geofence IDs to be associated with the device'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('The name of the device. Must be unique within a project.'),
        ),
        rules: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('An ID of a rule or a sensor rule'),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Rule or sensor rule IDs to be associated with the device'),
          ),
        ),
        sampleMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The rate at which to sample signals in milliseconds'),
          ),
        ),
        sendMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The rate at which to send sample results in milliseconds'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(v.string(), v.description('Arbitrary tag to be assigned to the device')),
              ),
              v.maxLength(10),
            ),
            v.description('Arbitrary tags to be assigned to the device'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
            ),
          ),
        ),
      }),
      v.strictObject({
        areaBased: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
          ),
        ),
        deviceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Device ID of a provisioned device'),
        ),
        distanceM: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description(
              'Send an update if the device has moved farther than the specified distance in meters',
            ),
          ),
        ),
        geofences: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Geofence ID'),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Geofence IDs to be associated with the device'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('The name of the device. Must be unique within a project.'),
        ),
        rules: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('An ID of a rule or a sensor rule'),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Rule or sensor rule IDs to be associated with the device'),
          ),
        ),
        sampleMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The rate at which to sample signals in milliseconds'),
          ),
        ),
        sendMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The rate at which to send sample results in milliseconds'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(v.string(), v.description('Arbitrary tag to be assigned to the device')),
              ),
              v.maxLength(10),
            ),
            v.description('Arbitrary tags to be assigned to the device'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
            ),
          ),
        ),
      }),
      v.strictObject({
        areaBased: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
          ),
        ),
        distanceM: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description(
              'Send an update if the device has moved farther than the specified distance in meters',
            ),
          ),
        ),
        externalId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Virtual device external ID, only present when the device is virtual'),
        ),
        geofences: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Geofence ID'),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Geofence IDs to be associated with the device'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('The name of the device. Must be unique within a project.'),
        ),
        rules: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('An ID of a rule or a sensor rule'),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Rule or sensor rule IDs to be associated with the device'),
          ),
        ),
        sampleMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The rate at which to sample signals in milliseconds'),
          ),
        ),
        sendMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The rate at which to send sample results in milliseconds'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(v.string(), v.description('Arbitrary tag to be assigned to the device')),
              ),
              v.maxLength(10),
            ),
            v.description('Arbitrary tags to be assigned to the device'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
            ),
          ),
        ),
      }),
      v.strictObject({
        areaBased: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
          ),
        ),
        connectorId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Identifier of the connector.'),
        ),
        distanceM: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description(
              'Send an update if the device has moved farther than the specified distance in meters',
            ),
          ),
        ),
        externalDeviceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Identifier of the device on the external cloud.'),
        ),
        geofences: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Geofence ID'),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Geofence IDs to be associated with the device'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('The name of the device. Must be unique within a project.'),
        ),
        rules: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('An ID of a rule or a sensor rule'),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Rule or sensor rule IDs to be associated with the device'),
          ),
        ),
        sampleMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The rate at which to sample signals in milliseconds'),
          ),
        ),
        sendMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The rate at which to send sample results in milliseconds'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(v.string(), v.description('Arbitrary tag to be assigned to the device')),
              ),
              v.maxLength(10),
            ),
            v.description('Arbitrary tags to be assigned to the device'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
            ),
          ),
        ),
      }),
    ]),
  ),
  v.metadata({ ref: 'addDevicesRequestBody' }),
)

export type AddDevicesRequestBody = v.InferOutput<typeof AddDevicesRequestBodySchema>

export const AddDevicesRequestBodyExternalCloudVariantSchema = v.pipe(
  v.strictObject({
    areaBased: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
      ),
    ),
    connectorId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('Identifier of the connector.'),
    ),
    distanceM: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'Send an update if the device has moved farther than the specified distance in meters',
        ),
      ),
    ),
    externalDeviceId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('Identifier of the device on the external cloud.'),
    ),
    geofences: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Geofence ID'),
            ),
          ),
          v.maxLength(10),
        ),
        v.description('Geofence IDs to be associated with the device'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('The name of the device. Must be unique within a project.'),
    ),
    rules: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('An ID of a rule or a sensor rule'),
            ),
          ),
          v.maxLength(10),
        ),
        v.description('Rule or sensor rule IDs to be associated with the device'),
      ),
    ),
    sampleMs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('The rate at which to sample signals in milliseconds'),
      ),
    ),
    sendMs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('The rate at which to send sample results in milliseconds'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Arbitrary tag to be assigned to the device'))),
          v.maxLength(10),
        ),
        v.description('Arbitrary tags to be assigned to the device'),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'addDevicesRequestBodyExternalCloudVariant' }),
)

export type AddDevicesRequestBodyExternalCloudVariant = v.InferOutput<
  typeof AddDevicesRequestBodyExternalCloudVariantSchema
>

export const AddDevicesRequestBodyExternalDeviceVariantSchema = v.pipe(
  v.strictObject({
    areaBased: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
      ),
    ),
    distanceM: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'Send an update if the device has moved farther than the specified distance in meters',
        ),
      ),
    ),
    externalId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('Virtual device external ID, only present when the device is virtual'),
    ),
    geofences: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Geofence ID'),
            ),
          ),
          v.maxLength(10),
        ),
        v.description('Geofence IDs to be associated with the device'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('The name of the device. Must be unique within a project.'),
    ),
    rules: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('An ID of a rule or a sensor rule'),
            ),
          ),
          v.maxLength(10),
        ),
        v.description('Rule or sensor rule IDs to be associated with the device'),
      ),
    ),
    sampleMs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('The rate at which to sample signals in milliseconds'),
      ),
    ),
    sendMs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('The rate at which to send sample results in milliseconds'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Arbitrary tag to be assigned to the device'))),
          v.maxLength(10),
        ),
        v.description('Arbitrary tags to be assigned to the device'),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'addDevicesRequestBodyExternalDeviceVariant' }),
)

export type AddDevicesRequestBodyExternalDeviceVariant = v.InferOutput<
  typeof AddDevicesRequestBodyExternalDeviceVariantSchema
>

export const AddDevicesRequestBodyProvisionedVariantSchema = v.pipe(
  v.strictObject({
    areaBased: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
      ),
    ),
    deviceId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('Device ID of a provisioned device'),
    ),
    distanceM: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'Send an update if the device has moved farther than the specified distance in meters',
        ),
      ),
    ),
    geofences: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Geofence ID'),
            ),
          ),
          v.maxLength(10),
        ),
        v.description('Geofence IDs to be associated with the device'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('The name of the device. Must be unique within a project.'),
    ),
    rules: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('An ID of a rule or a sensor rule'),
            ),
          ),
          v.maxLength(10),
        ),
        v.description('Rule or sensor rule IDs to be associated with the device'),
      ),
    ),
    sampleMs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('The rate at which to sample signals in milliseconds'),
      ),
    ),
    sendMs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('The rate at which to send sample results in milliseconds'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Arbitrary tag to be assigned to the device'))),
          v.maxLength(10),
        ),
        v.description('Arbitrary tags to be assigned to the device'),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'addDevicesRequestBodyProvisionedVariant' }),
)

export type AddDevicesRequestBodyProvisionedVariant = v.InferOutput<
  typeof AddDevicesRequestBodyProvisionedVariantSchema
>

export const AddDevicesRequestBodyUnprovisionedVariantSchema = v.pipe(
  v.strictObject({
    areaBased: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
      ),
    ),
    distanceM: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'Send an update if the device has moved farther than the specified distance in meters',
        ),
      ),
    ),
    geofences: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Geofence ID'),
            ),
          ),
          v.maxLength(10),
        ),
        v.description('Geofence IDs to be associated with the device'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('The name of the device. Must be unique within a project.'),
    ),
    rules: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('An ID of a rule or a sensor rule'),
            ),
          ),
          v.maxLength(10),
        ),
        v.description('Rule or sensor rule IDs to be associated with the device'),
      ),
    ),
    sampleMs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('The rate at which to sample signals in milliseconds'),
      ),
    ),
    sendMs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('The rate at which to send sample results in milliseconds'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Arbitrary tag to be assigned to the device'))),
          v.maxLength(10),
        ),
        v.description('Arbitrary tags to be assigned to the device'),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'addDevicesRequestBodyUnprovisionedVariant' }),
)

export type AddDevicesRequestBodyUnprovisionedVariant = v.InferOutput<
  typeof AddDevicesRequestBodyUnprovisionedVariantSchema
>

export const AddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        city: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('City')),
        country: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('Country')),
        postalCode: v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('Postal code')),
        state: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('State')),
        street: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('Street address')),
      }),
    ),
    v.description('Location address.'),
  ),
  v.metadata({ ref: 'address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AreaBasedSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
    ),
  ),
  v.metadata({ ref: 'areaBased' }),
)

export type AreaBased = v.InferOutput<typeof AreaBasedSchema>

export const AssociationConfigSchema = v.pipe(
  v.strictObject({
    geofenceIds: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID'),
          ),
        ),
        v.maxLength(15),
      ),
      v.description('Array of geofence IDs'),
    ),
    ruleIds: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Must be a valid UUIDv4.\n'),
          ),
        ),
        v.maxLength(15),
      ),
      v.description('Array of rule IDs'),
    ),
  }),
  v.metadata({ ref: 'associationConfig' }),
)

export type AssociationConfig = v.InferOutput<typeof AssociationConfigSchema>

export const AutoStartSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
    ),
  ),
  v.metadata({ ref: 'autoStart' }),
)

export type AutoStart = v.InferOutput<typeof AutoStartSchema>

export const AvailableDriversInfoSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.pipe(
        v.strictObject({
          autoProvisionCallbackDevices: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If true, it indicates that this one is a self-provisioning callback driver.',
              ),
            ),
          ),
          driverId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Identifier of the driver.'),
          ),
          driverSyncMethod: v.pipe(
            v.picklist(['push', 'pull', 'none']),
            v.description('Driver synchronization method'),
          ),
          driverType: v.pipe(
            v.picklist(['tracker-device', 'transporter', 'internal']),
            v.description('Driver type.'),
          ),
          externalCloudInfoSchema: v.array(
            v.object({
              hidden: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Indicates whether cloud info parameter is hidden.'),
                ),
              ),
              key: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(100)),
                v.description('Key of external cloud info parameter.'),
              ),
              label: v.pipe(v.string(), v.description('Label of external cloud info parameter.')),
            }),
          ),
          provider: v.pipe(
            v.string(),
            v.description('Name/description of the external cloud that the driver represents.\n'),
          ),
          strategy: v.partial(
            v.object({
              managerId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Identifier of the manager.'),
              ),
              name: v.pipe(v.string(), v.description('A strategy name')),
            }),
          ),
          version: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Version number of the driver.'),
          ),
        }),
        v.metadata({
          examples: [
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
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
  }),
  v.metadata({ ref: 'availableDriversInfo' }),
)

export type AvailableDriversInfo = v.InferOutput<typeof AvailableDriversInfoSchema>

export const BatchCreateBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      geofenceIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Geofence ID'),
            ),
          ),
          v.maxLength(15),
        ),
        v.description('Array of geofence IDs'),
      ),
      ruleIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Must be a valid UUIDv4.\n'),
            ),
          ),
          v.maxLength(15),
        ),
        v.description('Array of rule IDs'),
      ),
    }),
    v.description(
      'Body containing arrays of ruleIds and geofenceIds to associate with the shipment or device.',
    ),
  ),
  v.metadata({ ref: 'batchCreateBody' }),
)

export type BatchCreateBody = v.InferOutput<typeof BatchCreateBodySchema>

export const BatchDeleteBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      geofenceIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Geofence ID'),
            ),
          ),
          v.maxLength(15),
        ),
        v.description('Array of geofence IDs'),
      ),
      ruleIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Must be a valid UUIDv4.\n'),
            ),
          ),
          v.maxLength(15),
        ),
        v.description('Array of rule IDs'),
      ),
    }),
    v.description(
      'Body containing arrays of ruleIds and geofenceIds to disassociate from the shipment or device.',
    ),
  ),
  v.metadata({ ref: 'batchDeleteBody' }),
)

export type BatchDeleteBody = v.InferOutput<typeof BatchDeleteBodySchema>

export const BatchProvisionedAndClaimedDeviceSchema = v.pipe(
  v.pipe(
    v.strictObject({
      deviceId: v.pipe(
        v.string(),
        v.description(
          'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
        ),
      ),
      deviceSecret: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
          ),
        ),
      ),
      externalId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Virtual device external ID, only present when provisioning virtual devices.',
          ),
        ),
      ),
      trackingId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      ),
    }),
    v.description('A JSON object containing the newly created device credentials'),
    v.metadata({
      examples: [
        {
          deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
          deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
          trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'batchProvisionedAndClaimedDevice' }),
)

export type BatchProvisionedAndClaimedDevice = v.InferOutput<
  typeof BatchProvisionedAndClaimedDeviceSchema
>

export const BatchUpdateDeviceAssociationsBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      newRules: v.pipe(
        v.strictObject({
          geofenceIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Geofence ID'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of geofence IDs'),
          ),
          ruleIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of rule IDs'),
          ),
        }),
        v.description('Rules to be associated to the devices'),
      ),
      oldRules: v.pipe(
        v.strictObject({
          geofenceIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Geofence ID'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of geofence IDs'),
          ),
          ruleIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of rule IDs'),
          ),
        }),
        v.description('Rules to be disassociated from the devices'),
      ),
      trackingIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(50),
        ),
        v.description('Array of tracking IDs (external IDs are also permitted here)'),
      ),
    }),
    v.description(
      'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the devices identified\nin trackingIds array.\n',
    ),
  ),
  v.metadata({ ref: 'batchUpdateDeviceAssociationsBody' }),
)

export type BatchUpdateDeviceAssociationsBody = v.InferOutput<
  typeof BatchUpdateDeviceAssociationsBodySchema
>

export const BatchUpdateShipmentAssociationsBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      newRules: v.pipe(
        v.strictObject({
          geofenceIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Geofence ID'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of geofence IDs'),
          ),
          ruleIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of rule IDs'),
          ),
        }),
        v.description('Rules to be associated to the shipments'),
      ),
      oldRules: v.pipe(
        v.strictObject({
          geofenceIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Geofence ID'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of geofence IDs'),
          ),
          ruleIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of rule IDs'),
          ),
        }),
        v.description('Rules to be disassociated from the shipments'),
      ),
      shipmentIds: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('Shipment ID'),
          ),
        ),
        v.description('Array of shipment IDs'),
      ),
    }),
    v.description(
      'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the shipments identified\nin shipmentIds array.\n',
    ),
  ),
  v.metadata({ ref: 'batchUpdateShipmentAssociationsBody' }),
)

export type BatchUpdateShipmentAssociationsBody = v.InferOutput<
  typeof BatchUpdateShipmentAssociationsBodySchema
>

export const BooleanCountSchema = v.pipe(
  v.intersect([
    v.object({
      FALSE_TO_TRUE: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      TRUE_TO_FALSE: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      eventSource: v.picklist(['attach', 'tamper', 'online']),
    }),
    v.object({
      ruleId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      total: v.pipe(
        v.number(),
        v.description('Number of devices associated to the respective rule or rules.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'booleanCount' }),
)

export type BooleanCount = v.InferOutput<typeof BooleanCountSchema>

export const ChannelTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['webhook', 'email', 'browserPull']),
    v.description('The type of notification channel.'),
  ),
  v.metadata({ ref: 'channelType' }),
)

export type ChannelType = v.InferOutput<typeof ChannelTypeSchema>

export const CircleSchema = v.pipe(
  v.pipe(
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
  v.metadata({ ref: 'circle' }),
)

export type Circle = v.InferOutput<typeof CircleSchema>

export const ClaimedDeviceSchema = v.pipe(
  v.pipe(
    v.strictObject({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
    }),
    v.metadata({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] }),
  ),
  v.metadata({ ref: 'claimedDevice' }),
)

export type ClaimedDevice = v.InferOutput<typeof ClaimedDeviceSchema>

export const CommonDeviceCountsSchema = v.pipe(
  v.object({
    ruleId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
    ),
    total: v.pipe(
      v.number(),
      v.description('Number of devices associated to the respective rule or rules.'),
    ),
  }),
  v.metadata({ ref: 'commonDeviceCounts' }),
)

export type CommonDeviceCounts = v.InferOutput<typeof CommonDeviceCountsSchema>

export const CompleteConnectorInfoSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        connectorId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Identifier of the connector.'),
        ),
        projectId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        ),
      }),
    ),
    v.pipe(
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description('Brief description of the connector.'),
          ),
        ),
        driverId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Identifier of the driver to be used with this connector.'),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
          ),
        ),
        externalCloudInfo: v.pipe(
          v.object({}),
          v.description(
            "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('Name of the connector.'),
        ),
        refreshIntervalS: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(60)),
            v.description(
              "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
            ),
          ),
        ),
      }),
      v.metadata({
        examples: [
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
      }),
    ),
    v.partial(
      v.object({
        lastExecTs: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Timestamp of the last connection execution.'),
        ),
      }),
    ),
    v.object({
      totalAddedDevices: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of external devices added to the connector.'),
      ),
    }),
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of the connector creation.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'completeConnectorInfo' }),
)

export type CompleteConnectorInfo = v.InferOutput<typeof CompleteConnectorInfoSchema>

export const ConnectorExecStatsSchema = v.pipe(
  v.object({
    isRunning: v.pipe(
      v.boolean(),
      v.description('The result of checking if connector is currently running.'),
    ),
    lastExecTs: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of the last connector execution time.'),
      ),
    ),
  }),
  v.metadata({ ref: 'connectorExecStats' }),
)

export type ConnectorExecStats = v.InferOutput<typeof ConnectorExecStatsSchema>

export const ConnectorExternalDevicesSchema = v.pipe(
  v.array(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
        ),
      ),
      externalDeviceId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Identifier of the device on the external cloud.'),
      ),
      externalDeviceInfo: v.optional(
        v.pipe(
          v.object({}),
          v.description('Other extra information related to the external device or shipment ID.'),
        ),
      ),
      info: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
          ),
        ),
      ),
      localDeviceId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Device id in TC. Either trackingId or shipmentId.'),
        ),
      ),
      provisioning: v.pipe(
        v.picklist(['provisioning', 'provisioned', 'failed']),
        v.description(
          'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'connectorExternalDevices' }),
)

export type ConnectorExternalDevices = v.InferOutput<typeof ConnectorExternalDevicesSchema>

export const ConnectorIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('Identifier of the connector.'),
  ),
  v.metadata({ ref: 'connectorId' }),
)

export type ConnectorId = v.InferOutput<typeof ConnectorIdSchema>

export const ConnectorInfoSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description('Brief description of the connector.'),
        ),
      ),
      driverId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Identifier of the driver to be used with this connector.'),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
        ),
      ),
      externalCloudInfo: v.pipe(
        v.object({}),
        v.description(
          "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('Name of the connector.'),
      ),
      refreshIntervalS: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(60)),
          v.description(
            "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'connectorInfo' }),
)

export type ConnectorInfo = v.InferOutput<typeof ConnectorInfoSchema>

export const ConnectorLastExecTsSchema = v.pipe(
  v.partial(
    v.object({
      lastExecTs: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('Timestamp of the last connection execution.'),
      ),
    }),
  ),
  v.metadata({ ref: 'connectorLastExecTs' }),
)

export type ConnectorLastExecTs = v.InferOutput<typeof ConnectorLastExecTsSchema>

export const CountrySchema = v.pipe(
  v.pipe(
    v.object({
      mcc: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
        v.description('Mobile Country Code'),
      ),
    }),
    v.description(
      'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
    ),
  ),
  v.metadata({ ref: 'country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CreateLocationBodySchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any()]),
    v.description('Body for creating a location.'),
    v.metadata({
      examples: [
        {
          description: 'Rostock Port Hafenbecken C',
          geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
          location: { lat: 54.155147, lng: 12.12204 },
          name: 'Rostock Port',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'createLocationBody' }),
)

export type CreateLocationBody = v.InferOutput<typeof CreateLocationBodySchema>

export const CreateResponseSchema = v.pipe(
  v.strictObject({
    jobId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
      ),
      v.description('Bulk upload job ID'),
    ),
  }),
  v.metadata({ ref: 'createResponse' }),
)

export type CreateResponse = v.InferOutput<typeof CreateResponseSchema>

export const CreateSegmentBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the segment'),
        ),
      ),
      destination: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Destination location of this segment'),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the segment')),
      ),
      origin: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Origin location of this segment'),
      ),
      providedEta: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ETA for the segment'),
        ),
      ),
      providedEtd: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ETD for the segment'),
        ),
      ),
      trackingId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('ID of the tracking device that produces data for this segment'),
        ),
      ),
      transportMode: v.pipe(
        v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
        v.description('Transport mode of the segment'),
      ),
    }),
    v.description('A segment of a shipment.'),
    v.metadata({
      examples: [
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
  ),
  v.metadata({ ref: 'createSegmentBody' }),
)

export type CreateSegmentBody = v.InferOutput<typeof CreateSegmentBodySchema>

export const CreateSegmentPlanBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the segment'),
        ),
      ),
      destination: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Destination location of this segment'),
      ),
      durationS: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Segment duration in seconds.'),
        ),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the segment')),
      ),
      origin: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Origin location of this segment'),
      ),
      trackingId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('ID of the tracking device that produces data for this segment'),
        ),
      ),
      transportMode: v.pipe(
        v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
        v.description('Transport mode of the segment'),
      ),
    }),
    v.description('A segment of a shipment.'),
    v.metadata({
      examples: [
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
  ),
  v.metadata({ ref: 'createSegmentPlanBody' }),
)

export type CreateSegmentPlanBody = v.InferOutput<typeof CreateSegmentPlanBodySchema>

export const CreateShipmentBodySchema = v.pipe(
  v.union([
    v.pipe(
      v.strictObject({
        autoStart: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description('Description of the shipment'),
          ),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the shipment')),
        ),
        providedEta: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ETA for the shipment'),
          ),
        ),
        providedEtd: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ETD for the shipment'),
          ),
        ),
        ruleIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Array of `ruleId`s to associate with the shipment'),
          ),
        ),
        segments: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(1000)),
                      v.description('Description of the segment'),
                    ),
                  ),
                  destination: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Destination location of this segment'),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(50)),
                      v.description('Name of the segment'),
                    ),
                  ),
                  origin: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Origin location of this segment'),
                  ),
                  providedEta: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('ETA for the segment'),
                    ),
                  ),
                  providedEtd: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('ETD for the segment'),
                    ),
                  ),
                  trackingId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description(
                        'ID of the tracking device that produces data for this segment',
                      ),
                    ),
                  ),
                  transportMode: v.pipe(
                    v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                    v.description('Transport mode of the segment'),
                  ),
                }),
                v.description('A segment of a shipment.'),
                v.metadata({
                  examples: [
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
              ),
            ),
            v.minLength(1),
            v.maxLength(20),
          ),
          v.description('Array of objects each defining the origin and destination of the segment'),
        ),
        subShipment: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Flag telling if shipment is a subShipment.'),
        ),
      }),
      v.description('Body for creating a shipment'),
      v.metadata({
        examples: [
          {
            autoStart: true,
            description: 'A shipment consisting of four segments',
            name: 'From Portugal to Panama',
            ruleIds: [
              '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
              '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
            ],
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
    ),
    v.pipe(
      v.strictObject({
        shipmentDeparture: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
            ),
          ),
        ),
        shipmentPlanId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment plan ID'),
        ),
      }),
      v.description('Create shipment from an existing shipment plan'),
      v.metadata({
        examples: [
          {
            shipmentDeparture: '2020-10-23T11:40:01Z',
            shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
          },
        ],
      }),
    ),
  ]),
  v.metadata({ ref: 'createShipmentBody' }),
)

export type CreateShipmentBody = v.InferOutput<typeof CreateShipmentBodySchema>

export const CreateShipmentPlanBodySchema = v.pipe(
  v.union([
    v.pipe(
      v.strictObject({
        autoStart: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description('Description of the shipment'),
          ),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the shipment')),
        ),
        ruleIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
              ),
              v.maxLength(10),
            ),
            v.description('Array of `ruleId`s to associate with the shipment'),
          ),
        ),
        segments: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(1000)),
                      v.description('Description of the segment'),
                    ),
                  ),
                  destination: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Destination location of this segment'),
                  ),
                  durationS: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                      v.description('Segment duration in seconds.'),
                    ),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(50)),
                      v.description('Name of the segment'),
                    ),
                  ),
                  origin: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Origin location of this segment'),
                  ),
                  trackingId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description(
                        'ID of the tracking device that produces data for this segment',
                      ),
                    ),
                  ),
                  transportMode: v.pipe(
                    v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                    v.description('Transport mode of the segment'),
                  ),
                }),
                v.description('A segment of a shipment.'),
                v.metadata({
                  examples: [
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
              ),
            ),
            v.minLength(1),
            v.maxLength(20),
          ),
          v.description('Array of objects each defining the origin and destination of the segment'),
        ),
        subShipment: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Flag telling if shipment is a subShipment.'),
        ),
      }),
      v.metadata({
        examples: [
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
    ),
    v.pipe(
      v.strictObject({
        options: v.optional(
          v.pipe(
            v.object({
              calculateDurationsFrom: v.optional(
                v.pipe(
                  v.picklist(['actuals', 'providedEstimate', 'calculatedEstimate']),
                  v.description(
                    'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                  ),
                ),
              ),
              copyTrackingIds: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
                ),
              ),
            }),
            v.description('Optional parameters for plan creation'),
          ),
        ),
        shipmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment ID'),
        ),
      }),
      v.metadata({
        examples: [
          {
            options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
            shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
          },
        ],
      }),
    ),
  ]),
  v.metadata({ ref: 'createShipmentPlanBody' }),
)

export type CreateShipmentPlanBody = v.InferOutput<typeof CreateShipmentPlanBodySchema>

export const CreateShipmentReportBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      endedAfter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
        ),
      ),
      endedBefore: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
        ),
      ),
      shipmentPlanIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ),
              v.description('Shipment plan ID'),
            ),
          ),
          v.minLength(1),
          v.maxLength(100),
        ),
        v.description(
          'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
        ),
      ),
      startedAfter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
        ),
      ),
      startedBefore: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'createShipmentReportBody' }),
)

export type CreateShipmentReportBody = v.InferOutput<typeof CreateShipmentReportBodySchema>

export const CreateShipmentReportResponseSchema = v.pipe(
  v.strictObject({
    shipmentReportId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
      ),
      v.description('Shipment report ID'),
    ),
  }),
  v.metadata({ ref: 'createShipmentReportResponse' }),
)

export type CreateShipmentReportResponse = v.InferOutput<typeof CreateShipmentReportResponseSchema>

export const CreateUploadRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description('Large data object description'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Large data object name'),
        ),
      }),
    ),
    v.description('Data upload creation request'),
    v.metadata({
      examples: [{ description: 'Description for my large data', name: 'My large data' }],
    }),
  ),
  v.metadata({ ref: 'createUploadRequest' }),
)

export type CreateUploadRequest = v.InferOutput<typeof CreateUploadRequestSchema>

export const CreateUploadResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dataId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Large data object identifier'),
      ),
    }),
    v.description('Response to data upload creation request'),
    v.metadata({ examples: [{ dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991' }] }),
  ),
  v.metadata({ ref: 'createUploadResponse' }),
)

export type CreateUploadResponse = v.InferOutput<typeof CreateUploadResponseSchema>

export const DataSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('Metadata JSON object\n'),
    v.metadata({ examples: [{ priority: 'high' }] }),
  ),
  v.metadata({ ref: 'data' }),
)

export type Data = v.InferOutput<typeof DataSchema>

export const DataCountSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10485760)),
    v.description('Number of bytes of the data to download'),
  ),
  v.metadata({ ref: 'dataCount' }),
)

export type DataCount = v.InferOutput<typeof DataCountSchema>

export const DataDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
    v.description('Large data object description'),
  ),
  v.metadata({ ref: 'dataDescription' }),
)

export type DataDescription = v.InferOutput<typeof DataDescriptionSchema>

export const DataIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ),
    v.description('Large data object identifier'),
  ),
  v.metadata({ ref: 'dataId' }),
)

export type DataId = v.InferOutput<typeof DataIdSchema>

export const DataNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('Large data object name'),
  ),
  v.metadata({ ref: 'dataName' }),
)

export type DataName = v.InferOutput<typeof DataNameSchema>

export const DataOffsetSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('Byte offset to the data to be downloaded (inclusive, starts at zero)'),
  ),
  v.metadata({ ref: 'dataOffset' }),
)

export type DataOffset = v.InferOutput<typeof DataOffsetSchema>

export const DataSizeSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('Total size of the data in bytes'),
  ),
  v.metadata({ ref: 'dataSize' }),
)

export type DataSize = v.InferOutput<typeof DataSizeSchema>

export const DataUploadStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['preparing', 'pending', 'ongoing', 'completed', 'failed']),
    v.description('State of the data upload'),
  ),
  v.metadata({ ref: 'dataUploadStatus' }),
)

export type DataUploadStatus = v.InferOutput<typeof DataUploadStatusSchema>

export const DateV4Schema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'dateV4' }),
)

export type DateV4 = v.InferOutput<typeof DateV4Schema>

export const DeleteDevicesRequestBodySchema = v.pipe(
  v.array(
    v.union([
      v.strictObject({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('This is a unique ID associated with the device data in HERE Tracking.'),
        ),
        unclaimOnly: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
          ),
        ),
      }),
      v.strictObject({
        externalId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Virtual device external ID, only present when the device is virtual'),
        ),
        unclaimOnly: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
          ),
        ),
      }),
      v.strictObject({
        connectorId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Identifier of the connector.'),
        ),
        externalDeviceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Identifier of the device on the external cloud.'),
        ),
        removeFromConnectorOnly: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
          ),
        ),
        unclaimOnly: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
          ),
        ),
      }),
    ]),
  ),
  v.metadata({ ref: 'deleteDevicesRequestBody' }),
)

export type DeleteDevicesRequestBody = v.InferOutput<typeof DeleteDevicesRequestBodySchema>

export const DeleteDevicesRequestBodyConnectorIdVariantSchema = v.pipe(
  v.strictObject({
    connectorId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('Identifier of the connector.'),
    ),
    externalDeviceId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('Identifier of the device on the external cloud.'),
    ),
    removeFromConnectorOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
      ),
    ),
    unclaimOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'deleteDevicesRequestBodyConnectorIdVariant' }),
)

export type DeleteDevicesRequestBodyConnectorIdVariant = v.InferOutput<
  typeof DeleteDevicesRequestBodyConnectorIdVariantSchema
>

export const DeleteDevicesRequestBodyExternalIdVariantSchema = v.pipe(
  v.strictObject({
    externalId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('Virtual device external ID, only present when the device is virtual'),
    ),
    unclaimOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'deleteDevicesRequestBodyExternalIdVariant' }),
)

export type DeleteDevicesRequestBodyExternalIdVariant = v.InferOutput<
  typeof DeleteDevicesRequestBodyExternalIdVariantSchema
>

export const DeleteDevicesRequestBodyTrackingIdVariantSchema = v.pipe(
  v.strictObject({
    trackingId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('This is a unique ID associated with the device data in HERE Tracking.'),
    ),
    unclaimOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'deleteDevicesRequestBodyTrackingIdVariant' }),
)

export type DeleteDevicesRequestBodyTrackingIdVariant = v.InferOutput<
  typeof DeleteDevicesRequestBodyTrackingIdVariantSchema
>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const DestinationSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ),
    v.description('Destination location of this segment'),
  ),
  v.metadata({ ref: 'destination' }),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const DetentionCountSchema = v.pipe(
  v.intersect([
    v.object({
      DETENTION_ENDED: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      DETENTION_STARTED: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      eventSource: v.literal('detention'),
    }),
    v.object({
      ruleId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      total: v.pipe(
        v.number(),
        v.description('Number of devices associated to the respective rule or rules.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'detentionCount' }),
)

export type DetentionCount = v.InferOutput<typeof DetentionCountSchema>

export const DeviceSchema = v.pipe(
  v.pipe(
    v.object({
      appId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(8)),
          v.description('Virtual device application ID, only present when the device is virtual'),
        ),
      ),
      externalId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Virtual device external ID, only present when the device is virtual'),
        ),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
    }),
    v.description('Response body contains a single device object.\n'),
  ),
  v.metadata({ ref: 'device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceCountsResponseJsonSchema = v.pipe(
  v.intersect([
    v.object({
      count: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 1000),
        v.description('The number of items in the response.'),
      ),
      pageToken: v.optional(
        v.pipe(
          v.string(),
          v.description('A token that can be used to retrieve the next page of the response.'),
        ),
      ),
    }),
    v.partial(
      v.object({
        data: v.array(
          v.union([
            v.intersect([
              v.object({
                FALSE_TO_TRUE: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                TRUE_TO_FALSE: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                eventSource: v.picklist(['attach', 'tamper', 'online']),
              }),
              v.object({
                ruleId: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                total: v.pipe(
                  v.number(),
                  v.description('Number of devices associated to the respective rule or rules.'),
                ),
              }),
            ]),
            v.intersect([
              v.object({
                ABOVE_RANGE: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                BELOW_RANGE: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                IN_RANGE: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                eventSource: v.picklist(['battery', 'humidity', 'pressure', 'temperature']),
              }),
              v.object({
                ruleId: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                total: v.pipe(
                  v.number(),
                  v.description('Number of devices associated to the respective rule or rules.'),
                ),
              }),
            ]),
            v.intersect([
              v.object({
                EVENT: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                eventSource: v.literal('acceleration'),
              }),
              v.object({
                ruleId: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                total: v.pipe(
                  v.number(),
                  v.description('Number of devices associated to the respective rule or rules.'),
                ),
              }),
            ]),
            v.intersect([
              v.object({
                INSIDE_GEOFENCE: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                OUTSIDE_GEOFENCE: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                eventSource: v.literal('geofence'),
              }),
              v.object({
                ruleId: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                total: v.pipe(
                  v.number(),
                  v.description('Number of devices associated to the respective rule or rules.'),
                ),
              }),
            ]),
            v.intersect([
              v.object({
                DWELLING_ENDED: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                DWELLING_STARTED: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                eventSource: v.literal('dwelling'),
              }),
              v.object({
                ruleId: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                total: v.pipe(
                  v.number(),
                  v.description('Number of devices associated to the respective rule or rules.'),
                ),
              }),
            ]),
            v.intersect([
              v.object({
                DETENTION_ENDED: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                DETENTION_STARTED: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                eventSource: v.literal('detention'),
              }),
              v.object({
                ruleId: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                total: v.pipe(
                  v.number(),
                  v.description('Number of devices associated to the respective rule or rules.'),
                ),
              }),
            ]),
            v.intersect([
              v.object({
                UNUTILIZED: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                UTILIZED: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                eventSource: v.literal('utilization'),
              }),
              v.object({
                ruleId: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                total: v.pipe(
                  v.number(),
                  v.description('Number of devices associated to the respective rule or rules.'),
                ),
              }),
            ]),
            v.intersect([
              v.object({
                SHIPMENT_DELAYED: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                SHIPMENT_EARLY: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                SHIPMENT_ON_TIME: v.pipe(
                  v.number(),
                  v.description('Number of devices currently in this event state.\n'),
                ),
                eventSource: v.literal('shipmentSchedule'),
              }),
              v.object({
                ruleId: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                total: v.pipe(
                  v.number(),
                  v.description('Number of devices associated to the respective rule or rules.'),
                ),
              }),
            ]),
          ]),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'deviceCountsResponseJson' }),
)

export type DeviceCountsResponseJson = v.InferOutput<typeof DeviceCountsResponseJsonSchema>

export const DeviceEnabledSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
    ),
  ),
  v.metadata({ ref: 'deviceEnabled' }),
)

export type DeviceEnabled = v.InferOutput<typeof DeviceEnabledSchema>

export const DeviceIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('Device ID of a provisioned device'),
  ),
  v.metadata({ ref: 'deviceId' }),
)

export type DeviceId = v.InferOutput<typeof DeviceIdSchema>

export const DeviceNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('The name of the device. Must be unique within a project.'),
  ),
  v.metadata({ ref: 'deviceName' }),
)

export type DeviceName = v.InferOutput<typeof DeviceNameSchema>

export const DeviceSecretSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
    ),
  ),
  v.metadata({ ref: 'deviceSecret' }),
)

export type DeviceSecret = v.InferOutput<typeof DeviceSecretSchema>

export const DistanceMSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description(
      'Send an update if the device has moved farther than the specified distance in meters',
    ),
  ),
  v.metadata({ ref: 'distanceM' }),
)

export type DistanceM = v.InferOutput<typeof DistanceMSchema>

export const DriverIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('Identifier of the driver.'),
  ),
  v.metadata({ ref: 'driverId' }),
)

export type DriverId = v.InferOutput<typeof DriverIdSchema>

export const DriverInfoSchema = v.pipe(
  v.pipe(
    v.strictObject({
      autoProvisionCallbackDevices: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, it indicates that this one is a self-provisioning callback driver.',
          ),
        ),
      ),
      driverId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Identifier of the driver.'),
      ),
      driverSyncMethod: v.pipe(
        v.picklist(['push', 'pull', 'none']),
        v.description('Driver synchronization method'),
      ),
      driverType: v.pipe(
        v.picklist(['tracker-device', 'transporter', 'internal']),
        v.description('Driver type.'),
      ),
      externalCloudInfoSchema: v.array(
        v.object({
          hidden: v.optional(
            v.pipe(v.boolean(), v.description('Indicates whether cloud info parameter is hidden.')),
          ),
          key: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('Key of external cloud info parameter.'),
          ),
          label: v.pipe(v.string(), v.description('Label of external cloud info parameter.')),
        }),
      ),
      provider: v.pipe(
        v.string(),
        v.description('Name/description of the external cloud that the driver represents.\n'),
      ),
      strategy: v.partial(
        v.object({
          managerId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Identifier of the manager.'),
          ),
          name: v.pipe(v.string(), v.description('A strategy name')),
        }),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Version number of the driver.'),
      ),
    }),
    v.metadata({
      examples: [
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
  v.metadata({ ref: 'driverInfo' }),
)

export type DriverInfo = v.InferOutput<typeof DriverInfoSchema>

export const DurationSSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('Segment duration in seconds.'),
  ),
  v.metadata({ ref: 'durationS' }),
)

export type DurationS = v.InferOutput<typeof DurationSSchema>

export const DwellingCountSchema = v.pipe(
  v.intersect([
    v.object({
      DWELLING_ENDED: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      DWELLING_STARTED: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      eventSource: v.literal('dwelling'),
    }),
    v.object({
      ruleId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      total: v.pipe(
        v.number(),
        v.description('Number of devices associated to the respective rule or rules.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'dwellingCount' }),
)

export type DwellingCount = v.InferOutput<typeof DwellingCountSchema>

export const EmailBounceSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
    ),
  ),
  v.metadata({ ref: 'emailBounce' }),
)

export type EmailBounce = v.InferOutput<typeof EmailBounceSchema>

export const EndIndexSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 100),
    v.description('End of returned block from a list. Default 100.'),
  ),
  v.metadata({ ref: 'endIndex' }),
)

export type EndIndex = v.InferOutput<typeof EndIndexSchema>

export const EndedAfterSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
    ),
  ),
  v.metadata({ ref: 'endedAfter' }),
)

export type EndedAfter = v.InferOutput<typeof EndedAfterSchema>

export const EndedBeforeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
    ),
  ),
  v.metadata({ ref: 'endedBefore' }),
)

export type EndedBefore = v.InferOutput<typeof EndedBeforeSchema>

export const EpoSliceSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
    v.description(
      'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
    ),
  ),
  v.metadata({ ref: 'epoSlice' }),
)

export type EpoSlice = v.InferOutput<typeof EpoSliceSchema>

export const EpoTypeEpoSchema = v.pipe(
  v.pipe(v.literal('epo'), v.description('3-30 days prediction orbit (ephemeris)')),
  v.metadata({ ref: 'epoTypeEpo' }),
)

export type EpoTypeEpo = v.InferOutput<typeof EpoTypeEpoSchema>

export const EpoTypeQepoSchema = v.pipe(
  v.pipe(v.literal('qepo'), v.description('6-hour prediction orbit (ephemeris)')),
  v.metadata({ ref: 'epoTypeQepo' }),
)

export type EpoTypeQepo = v.InferOutput<typeof EpoTypeQepoSchema>

export const EventSourceWithoutStockSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Source of the event.\n'),
  ),
  v.metadata({ ref: 'eventSourceWithoutStock' }),
)

export type EventSourceWithoutStock = v.InferOutput<typeof EventSourceWithoutStockSchema>

export const EventTypeDeviceCountSchema = v.pipe(
  v.pipe(v.number(), v.description('Number of devices currently in this event state.\n')),
  v.metadata({ ref: 'eventTypeDeviceCount' }),
)

export type EventTypeDeviceCount = v.InferOutput<typeof EventTypeDeviceCountSchema>

export const ExternalCloudInfoSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
    ),
  ),
  v.metadata({ ref: 'externalCloudInfo' }),
)

export type ExternalCloudInfo = v.InferOutput<typeof ExternalCloudInfoSchema>

export const ExternalCloudInfoSchemaSchema = v.pipe(
  v.array(
    v.object({
      hidden: v.optional(
        v.pipe(v.boolean(), v.description('Indicates whether cloud info parameter is hidden.')),
      ),
      key: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('Key of external cloud info parameter.'),
      ),
      label: v.pipe(v.string(), v.description('Label of external cloud info parameter.')),
    }),
  ),
  v.metadata({ ref: 'externalCloudInfoSchema' }),
)

export type ExternalCloudInfoSchema = v.InferOutput<typeof ExternalCloudInfoSchemaSchema>

export const ExternalCloudInfoSchemaItemSchema = v.pipe(
  v.object({
    hidden: v.optional(
      v.pipe(v.boolean(), v.description('Indicates whether cloud info parameter is hidden.')),
    ),
    key: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Key of external cloud info parameter.'),
    ),
    label: v.pipe(v.string(), v.description('Label of external cloud info parameter.')),
  }),
  v.metadata({ ref: 'externalCloudInfoSchemaItem' }),
)

export type ExternalCloudInfoSchemaItem = v.InferOutput<typeof ExternalCloudInfoSchemaItemSchema>

export const ExternalDeviceSchema = v.pipe(
  v.strictObject({
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
        ),
      ),
    ),
    externalDeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    externalDeviceInfo: v.optional(
      v.pipe(
        v.object({}),
        v.description('Other extra information related to the external device or shipment ID.'),
      ),
    ),
  }),
  v.metadata({ ref: 'externalDevice' }),
)

export type ExternalDevice = v.InferOutput<typeof ExternalDeviceSchema>

export const ExternalDeviceDetailsSchema = v.pipe(
  v.strictObject({
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
      ),
    ),
    externalDeviceId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('Identifier of the device on the external cloud.'),
    ),
    externalDeviceInfo: v.optional(
      v.pipe(
        v.object({}),
        v.description('Other extra information related to the external device or shipment ID.'),
      ),
    ),
    info: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
        ),
      ),
    ),
    localDeviceId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Device id in TC. Either trackingId or shipmentId.'),
      ),
    ),
    provisioning: v.pipe(
      v.picklist(['provisioning', 'provisioned', 'failed']),
      v.description(
        'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'externalDeviceDetails' }),
)

export type ExternalDeviceDetails = v.InferOutput<typeof ExternalDeviceDetailsSchema>

export const ExternalDeviceIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('Identifier of the device on the external cloud.'),
  ),
  v.metadata({ ref: 'externalDeviceId' }),
)

export type ExternalDeviceId = v.InferOutput<typeof ExternalDeviceIdSchema>

export const ExternalDeviceInfoSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('Other extra information related to the external device or shipment ID.'),
  ),
  v.metadata({ ref: 'externalDeviceInfo' }),
)

export type ExternalDeviceInfo = v.InferOutput<typeof ExternalDeviceInfoSchema>

export const ExternalIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('Virtual device external ID, only present when the device is virtual'),
  ),
  v.metadata({ ref: 'externalId' }),
)

export type ExternalId = v.InferOutput<typeof ExternalIdSchema>

export const ExternalLocationIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('External location id in external cloud'),
  ),
  v.metadata({ ref: 'externalLocationId' }),
)

export type ExternalLocationId = v.InferOutput<typeof ExternalLocationIdSchema>

export const FailedSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of devices for which all planned upload operations failed.'),
  ),
  v.metadata({ ref: 'failed' }),
)

export type Failed = v.InferOutput<typeof FailedSchema>

export const FileNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('The name of the upload file.'),
  ),
  v.metadata({ ref: 'fileName' }),
)

export type FileName = v.InferOutput<typeof FileNameSchema>

export const GeofenceCountSchema = v.pipe(
  v.intersect([
    v.object({
      INSIDE_GEOFENCE: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      OUTSIDE_GEOFENCE: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      eventSource: v.literal('geofence'),
    }),
    v.object({
      ruleId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      total: v.pipe(
        v.number(),
        v.description('Number of devices associated to the respective rule or rules.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'geofenceCount' }),
)

export type GeofenceCount = v.InferOutput<typeof GeofenceCountSchema>

export const GeofenceIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Geofence ID'),
  ),
  v.metadata({ ref: 'geofenceId' }),
)

export type GeofenceId = v.InferOutput<typeof GeofenceIdSchema>

export const GeofenceIdValueSchema = v.pipe(
  v.object({
    geofenceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Geofence ID on which the `value` is calculated\n'),
    ),
    value: v.pipe(
      v.number(),
      v.description(
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'geofenceIdValue' }),
)

export type GeofenceIdValue = v.InferOutput<typeof GeofenceIdValueSchema>

export const GeofencesSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Geofence ID'),
        ),
      ),
      v.maxLength(10),
    ),
    v.description('Geofence IDs to be associated with the device'),
  ),
  v.metadata({ ref: 'geofences' }),
)

export type Geofences = v.InferOutput<typeof GeofencesSchema>

export const GetConnectorExternalDevicesResponseSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.strictObject({
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
          ),
        ),
        externalDeviceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Identifier of the device on the external cloud.'),
        ),
        externalDeviceInfo: v.optional(
          v.pipe(
            v.object({}),
            v.description('Other extra information related to the external device or shipment ID.'),
          ),
        ),
        info: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
            ),
          ),
        ),
        localDeviceId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Device id in TC. Either trackingId or shipmentId.'),
          ),
        ),
        provisioning: v.pipe(
          v.picklist(['provisioning', 'provisioned', 'failed']),
          v.description(
            'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
          ),
        ),
      }),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
  }),
  v.metadata({ ref: 'getConnectorExternalDevicesResponse' }),
)

export type GetConnectorExternalDevicesResponse = v.InferOutput<
  typeof GetConnectorExternalDevicesResponseSchema
>

export const GetConnectorForExternalDeviceResponseSchema = v.pipe(
  v.strictObject({
    items: v.array(
      v.strictObject({
        connectorId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Identifier of the connector.'),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'getConnectorForExternalDeviceResponse' }),
)

export type GetConnectorForExternalDeviceResponse = v.InferOutput<
  typeof GetConnectorForExternalDeviceResponseSchema
>

export const GetMetadataResponseSchema = v.pipe(
  v.pipe(
    v.object({
      completedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time when data upload was completed'),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time when data upload was created'),
      ),
      dataId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Large data object identifier'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description('Large data object description'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Large data object name'),
        ),
      ),
      numberOfParts: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of parts')),
      size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Total size of the data in bytes'),
        ),
      ),
      status: v.pipe(
        v.picklist(['preparing', 'pending', 'ongoing', 'completed', 'failed']),
        v.description('State of the data upload'),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('ID of the device that produced this data'),
      ),
    }),
    v.description('Metadata for a large data object'),
    v.metadata({
      examples: [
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
  v.metadata({ ref: 'getMetadataResponse' }),
)

export type GetMetadataResponse = v.InferOutput<typeof GetMetadataResponseSchema>

export const GetResultsResponseSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.partial(
        v.strictObject({
          connectorId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Identifier of the connector.'),
          ),
          deviceId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Device ID of a provisioned device'),
          ),
          deviceSecret: v.pipe(
            v.string(),
            v.description(
              'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
            ),
          ),
          errors: v.array(
            v.partial(
              v.strictObject({
                code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code')),
                details: v.pipe(v.string(), v.description('Error details')),
                message: v.pipe(v.string(), v.description('Error description')),
              }),
            ),
          ),
          externalDeviceId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Identifier of the device on the external cloud.'),
          ),
          externalId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Virtual device external ID, only present when the device is virtual'),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The name of the device. Must be unique within a project.'),
          ),
          trackingId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        }),
      ),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
    status: v.pipe(
      v.picklist(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged']),
      v.description('Status of the bulk upload.'),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['create', 'delete']),
        v.description('Type of bulk job (either `create` or `delete`)'),
      ),
    ),
  }),
  v.metadata({ ref: 'getResultsResponse' }),
)

export type GetResultsResponse = v.InferOutput<typeof GetResultsResponseSchema>

export const GetShipmentReportResultForMetricResponseSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Number of items returned in the response'),
      ),
      items: v.array(
        v.partial(
          v.object({
            ids: v.pipe(
              v.partial(
                v.strictObject({
                  locationId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Location ID'),
                  ),
                  segmentId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Segment ID'),
                  ),
                  segmentPlanId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Segment plan ID'),
                  ),
                  shipmentId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Shipment ID'),
                  ),
                  shipmentPlanId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Shipment plan ID'),
                  ),
                }),
              ),
              v.description(
                'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
              ),
            ),
            statistics: v.pipe(
              v.partial(
                v.strictObject({
                  avg: v.pipe(
                    v.number(),
                    v.description('Average value taken over metric values.\n'),
                  ),
                  val: v.pipe(v.number(), v.description('Value of a metric.\n')),
                }),
              ),
              v.description('Calculated statistics of the given metric.\n'),
            ),
            statisticsCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('How many inputs were used to calculate the given metric.\n'),
            ),
          }),
        ),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('Maximum number of items as specified in request'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Total number of items'),
      ),
    }),
  ),
  v.metadata({ ref: 'getShipmentReportResultForMetricResponse' }),
)

export type GetShipmentReportResultForMetricResponse = v.InferOutput<
  typeof GetShipmentReportResultForMetricResponseSchema
>

export const GetShipmentReportStatusResponseSchema = v.pipe(
  v.strictObject({
    error: v.optional(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.description('An HTTP status code')),
        details: v.optional(
          v.pipe(
            v.any(),
            v.description('An optional object containing more information about the error'),
          ),
        ),
        error: v.pipe(v.string(), v.description('An HTTP error description')),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('An error ID that allows you to trace the error details'),
        ),
        message: v.optional(
          v.pipe(v.string(), v.description('Descriptive text that explains the error')),
        ),
      }),
    ),
    status: v.picklist(['completed', 'failed', 'ongoing', 'pending']),
  }),
  v.metadata({ ref: 'getShipmentReportStatusResponse' }),
)

export type GetShipmentReportStatusResponse = v.InferOutput<
  typeof GetShipmentReportStatusResponseSchema
>

export const GetShipmentReportSummaryResponseSchema = v.pipe(
  v.strictObject({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When generation of the shipment report was completed.\n'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When generation of the shipment report was started.\n'),
    ),
    totalLocationCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of locations over all segment plans in the shipment report.\n'),
    ),
    totalSegmentPlanCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of segment plans in the shipments report.\n'),
    ),
    totalSegmentsCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of segments over all segment plans in the shipment report.\n'),
    ),
    totalShipmentPlanCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of shipment plans in the shipments report.\n'),
    ),
    totalShipmentsCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of shipments over all shipment plans in the shipment report.\n'),
    ),
  }),
  v.metadata({ ref: 'getShipmentReportSummaryResponse' }),
)

export type GetShipmentReportSummaryResponse = v.InferOutput<
  typeof GetShipmentReportSummaryResponseSchema
>

export const GetStatusResponseSchema = v.pipe(
  v.strictObject({
    failed: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of devices for which all planned upload operations failed.'),
    ),
    fileName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('The name of the upload file.'),
      ),
    ),
    partiallySucceeded: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of devices for which some upload operations succeeded.'),
    ),
    pending: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of devices that are still waiting upload operations to be done.'),
    ),
    progress: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
      v.description('The percentage of the job that was completed at the time of the request.'),
    ),
    status: v.pipe(
      v.picklist(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged']),
      v.description('Status of the bulk upload.'),
    ),
    succeeded: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of devices for which all planned upload operations succeeded.'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of devices to be uploaded in this job.'),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['create', 'delete']),
        v.description('Type of bulk job (either `create` or `delete`)'),
      ),
    ),
  }),
  v.metadata({ ref: 'getStatusResponse' }),
)

export type GetStatusResponse = v.InferOutput<typeof GetStatusResponseSchema>

export const GnssTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['gps', 'gpsAndGlonass']),
    v.description(
      'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
    ),
  ),
  v.metadata({ ref: 'gnssType' }),
)

export type GnssType = v.InferOutput<typeof GnssTypeSchema>

export const IdsSchema = v.pipe(
  v.partial(
    v.strictObject({
      locationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Location ID'),
      ),
      segmentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Segment ID'),
      ),
      segmentPlanId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Segment plan ID'),
      ),
      shipmentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Shipment ID'),
      ),
      shipmentPlanId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Shipment plan ID'),
      ),
    }),
  ),
  v.metadata({ ref: 'ids' }),
)

export type Ids = v.InferOutput<typeof IdsSchema>

export const IngestSegmentBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      calculatedEta: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Estimated time of arrival for the segment'),
        ),
      ),
      calculatedEtd: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Estimated time of departure for the segment'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the segment'),
        ),
      ),
      destination: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Destination location of this segment'),
      ),
      endedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when the segment ended'),
        ),
      ),
      name: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the segment')),
      origin: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Origin location of this segment'),
      ),
      providedEta: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('User provided ETA for the segment'),
        ),
      ),
      providedEtd: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('User provided ETD for the segment'),
        ),
      ),
      startedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when the segment started'),
        ),
      ),
      status: v.pipe(
        v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
        v.description('Status of the segment'),
      ),
      trackingId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('ID of the tracking device that produces data for this segment'),
        ),
      ),
      transportMode: v.pipe(
        v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
        v.description('Transport mode of the segment'),
      ),
    }),
    v.description('Last known segments for a shipment'),
  ),
  v.metadata({ ref: 'ingestSegmentBody' }),
)

export type IngestSegmentBody = v.InferOutput<typeof IngestSegmentBodySchema>

export const IngestShipmentBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        segments: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  calculatedEta: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Estimated time of arrival for the segment'),
                    ),
                  ),
                  calculatedEtd: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Estimated time of departure for the segment'),
                    ),
                  ),
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(1000)),
                      v.description('Description of the segment'),
                    ),
                  ),
                  destination: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Destination location of this segment'),
                  ),
                  endedAt: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Timestamp indicating when the segment ended'),
                    ),
                  ),
                  name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('Name of the segment'),
                  ),
                  origin: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Origin location of this segment'),
                  ),
                  providedEta: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('User provided ETA for the segment'),
                    ),
                  ),
                  providedEtd: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('User provided ETD for the segment'),
                    ),
                  ),
                  startedAt: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Timestamp indicating when the segment started'),
                    ),
                  ),
                  status: v.pipe(
                    v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
                    v.description('Status of the segment'),
                  ),
                  trackingId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description(
                        'ID of the tracking device that produces data for this segment',
                      ),
                    ),
                  ),
                  transportMode: v.pipe(
                    v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                    v.description('Transport mode of the segment'),
                  ),
                }),
                v.description('Last known segments for a shipment'),
              ),
            ),
            v.minLength(1),
            v.maxLength(20),
          ),
          v.description('Array of objects each defining the origin and destination of the segment'),
        ),
      }),
    ),
    v.description('Last known shipment data'),
  ),
  v.metadata({ ref: 'ingestShipmentBody' }),
)

export type IngestShipmentBody = v.InferOutput<typeof IngestShipmentBodySchema>

export const JobIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ),
    v.description('Bulk upload job ID'),
  ),
  v.metadata({ ref: 'jobId' }),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const LicenseInfoResultSchema = v.pipe(
  v.object({
    end: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 100),
      v.description('End of returned block from a list. Default 100.'),
    ),
    licenses: v.pipe(
      v.array(
        v.partial(
          v.object({
            appId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(8)),
              v.description('A project application id.'),
            ),
            expired: v.pipe(v.boolean(), v.description('True if a license has expired.')),
            expiryDate: v.pipe(v.string(), v.description('A license expiration date.')),
            features: v.pipe(
              v.array(v.string()),
              v.description('Features supported by the license plan.'),
            ),
            projectDescription: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
              v.description('Project description'),
            ),
            projectHrn: v.pipe(
              v.pipe(v.string(), v.regex(/^hrn:here.*$/)),
              v.description('Project HRN'),
            ),
            projectId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              ),
            ),
            projectName: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('Project name'),
            ),
            quota: v.partial(
              v.object({
                provisioning: v.pipe(
                  v.number(),
                  v.description('The number of devices that can still be provisioned.'),
                ),
              }),
            ),
            realm: v.pipe(v.string(), v.description('Platform application realm.')),
            type: v.pipe(
              v.picklist(['evaluation', 'commercial', 'platformApp', 'platform']),
              v.description('A license type.'),
            ),
          }),
        ),
      ),
      v.description('Developer plan licenses for HERE Tracking'),
    ),
    start: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      v.description('Start of returned block from a list. Default 0.'),
    ),
    total: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      v.description('Total number of elements that can be received with current query.'),
    ),
  }),
  v.metadata({ ref: 'licenseInfoResult' }),
)

export type LicenseInfoResult = v.InferOutput<typeof LicenseInfoResultSchema>

export const ListMetadatasResponseSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.pipe(
        v.object({
          completedAt: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time when data upload was completed'),
            ),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time when data upload was created'),
          ),
          dataId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('Large data object identifier'),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
              v.description('Large data object description'),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('Large data object name'),
            ),
          ),
          numberOfParts: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of parts')),
          size: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('Total size of the data in bytes'),
            ),
          ),
          status: v.pipe(
            v.picklist(['preparing', 'pending', 'ongoing', 'completed', 'failed']),
            v.description('State of the data upload'),
          ),
          trackingId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('ID of the device that produced this data'),
          ),
        }),
        v.description('Metadata for a large data object'),
        v.metadata({
          examples: [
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
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
  }),
  v.metadata({ ref: 'listMetadatasResponse' }),
)

export type ListMetadatasResponse = v.InferOutput<typeof ListMetadatasResponseSchema>

export const ListOfPeriodsSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the beginning of the event\n'),
    ),
    trackingId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description(
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      ),
    ),
    value: v.pipe(v.number(), v.description('Duration of the event in seconds')),
  }),
  v.metadata({ ref: 'listOfPeriods' }),
)

export type ListOfPeriods = v.InferOutput<typeof ListOfPeriodsSchema>

export const ListPartsResponseSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.pipe(
        v.partial(
          v.object({
            md5: v.pipe(
              v.pipe(v.string(), v.codePoints(32)),
              v.description('MD5 digest of the data (hexadecimal representation)'),
            ),
            partNumber: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
              v.description('Part number for a large data object'),
            ),
            size: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('Part size in bytes'),
            ),
            status: v.pipe(
              v.picklist(['pending', 'ongoing', 'completed', 'failed']),
              v.description('State of the data part upload'),
            ),
          }),
        ),
        v.description('Information about uploaded part'),
        v.metadata({
          examples: [
            {
              md5: 'b026324c6904b2a9cb4b88d6d61c81d1',
              partNumber: 1,
              size: 1,
              status: 'completed',
            },
          ],
        }),
      ),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
  }),
  v.metadata({ ref: 'listPartsResponse' }),
)

export type ListPartsResponse = v.InferOutput<typeof ListPartsResponseSchema>

export const ListProjectsJobsResponseSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.strictObject({
        jobId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Bulk upload job ID'),
        ),
        status: v.pipe(
          v.picklist(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged']),
          v.description('Status of the bulk upload.'),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['create', 'delete']),
            v.description('Type of bulk job (either `create` or `delete`)'),
          ),
        ),
      }),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
  }),
  v.metadata({ ref: 'listProjectsJobsResponse' }),
)

export type ListProjectsJobsResponse = v.InferOutput<typeof ListProjectsJobsResponseSchema>

export const LocalDeviceIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('Device id in TC. Either trackingId or shipmentId.'),
  ),
  v.metadata({ ref: 'localDeviceId' }),
)

export type LocalDeviceId = v.InferOutput<typeof LocalDeviceIdSchema>

export const ManagerIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('Identifier of the manager.'),
  ),
  v.metadata({ ref: 'managerId' }),
)

export type ManagerId = v.InferOutput<typeof ManagerIdSchema>

export const Md5DigestSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.codePoints(32)),
    v.description('MD5 digest of the data (hexadecimal representation)'),
  ),
  v.metadata({ ref: 'md5Digest' }),
)

export type Md5Digest = v.InferOutput<typeof Md5DigestSchema>

export const MediatekEpoConfigSchema = v.pipe(
  v.object({
    epoSlice: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
      v.description(
        'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
      ),
    ),
    epoType: v.pipe(v.literal('epo'), v.description('3-30 days prediction orbit (ephemeris)')),
    gnssType: v.pipe(
      v.picklist(['gps', 'gpsAndGlonass']),
      v.description(
        'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
      ),
    ),
    provider: v.pipe(v.literal('mediatek'), v.description('Assistance data provider MediaTek')),
  }),
  v.metadata({ ref: 'mediatekEpoConfig' }),
)

export type MediatekEpoConfig = v.InferOutput<typeof MediatekEpoConfigSchema>

export const MediatekQepoConfigSchema = v.pipe(
  v.object({
    epoType: v.pipe(v.literal('qepo'), v.description('6-hour prediction orbit (ephemeris)')),
    gnssType: v.pipe(
      v.picklist(['gps', 'gpsAndGlonass']),
      v.description(
        'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
      ),
    ),
    provider: v.pipe(v.literal('mediatek'), v.description('Assistance data provider MediaTek')),
  }),
  v.metadata({ ref: 'mediatekQepoConfig' }),
)

export type MediatekQepoConfig = v.InferOutput<typeof MediatekQepoConfigSchema>

export const MetadataItemSchema = v.pipe(
  v.pipe(
    v.object({
      completedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time when data upload was completed'),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time when data upload was created'),
      ),
      dataId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Large data object identifier'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description('Large data object description'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Large data object name'),
        ),
      ),
      numberOfParts: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of parts')),
      size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Total size of the data in bytes'),
        ),
      ),
      status: v.pipe(
        v.picklist(['preparing', 'pending', 'ongoing', 'completed', 'failed']),
        v.description('State of the data upload'),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('ID of the device that produced this data'),
      ),
    }),
    v.description('Metadata for a large data object'),
    v.metadata({
      examples: [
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
  v.metadata({ ref: 'metadataItem' }),
)

export type MetadataItem = v.InferOutput<typeof MetadataItemSchema>

export const MetricSchema = v.pipe(
  v.picklist([
    'shipmentPlanPunctualityAtOrigin',
    'shipmentPlanPunctualityAtDestination',
    'segmentPlanPunctualityAtOrigin',
    'segmentPlanPunctualityAtDestination',
    'shipmentPunctualityAtOrigin',
    'shipmentPunctualityAtDestination',
    'segmentPunctualityAtOrigin',
    'segmentPunctualityAtDestination',
    'locationDwelling',
  ]),
  v.metadata({ ref: 'metric' }),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const MetricStatisticsSchema = v.pipe(
  v.partial(
    v.strictObject({
      avg: v.pipe(v.number(), v.description('Average value taken over metric values.\n')),
      val: v.pipe(v.number(), v.description('Value of a metric.\n')),
    }),
  ),
  v.metadata({ ref: 'metricStatistics' }),
)

export type MetricStatistics = v.InferOutput<typeof MetricStatisticsSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(50)),
  v.metadata({ ref: 'name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const NumberOfPartsSchema = v.pipe(
  v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of parts')),
  v.metadata({ ref: 'numberOfParts' }),
)

export type NumberOfParts = v.InferOutput<typeof NumberOfPartsSchema>

export const OriginSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ),
    v.description('Origin location of this segment'),
  ),
  v.metadata({ ref: 'origin' }),
)

export type Origin = v.InferOutput<typeof OriginSchema>

export const Paginated1000ResponseCountSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
    v.description('Number of items returned in the response'),
  ),
  v.metadata({ ref: 'paginated1000ResponseCount' }),
)

export type Paginated1000ResponseCount = v.InferOutput<typeof Paginated1000ResponseCountSchema>

export const Paginated1000ResponseLimitSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
    v.description('Maximum number of items as specified in request'),
  ),
  v.metadata({ ref: 'paginated1000ResponseLimit' }),
)

export type Paginated1000ResponseLimit = v.InferOutput<typeof Paginated1000ResponseLimitSchema>

export const PaginatedResponseTotalSchema = v.pipe(
  v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.description('Total number of items')),
  v.metadata({ ref: 'paginatedResponseTotal' }),
)

export type PaginatedResponseTotal = v.InferOutput<typeof PaginatedResponseTotalSchema>

export const PartItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        md5: v.pipe(
          v.pipe(v.string(), v.codePoints(32)),
          v.description('MD5 digest of the data (hexadecimal representation)'),
        ),
        partNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
          v.description('Part number for a large data object'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Part size in bytes'),
        ),
        status: v.pipe(
          v.picklist(['pending', 'ongoing', 'completed', 'failed']),
          v.description('State of the data part upload'),
        ),
      }),
    ),
    v.description('Information about uploaded part'),
    v.metadata({
      examples: [
        { md5: 'b026324c6904b2a9cb4b88d6d61c81d1', partNumber: 1, size: 1, status: 'completed' },
      ],
    }),
  ),
  v.metadata({ ref: 'partItem' }),
)

export type PartItem = v.InferOutput<typeof PartItemSchema>

export const PartNumberSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
    v.description('Part number for a large data object'),
  ),
  v.metadata({ ref: 'partNumber' }),
)

export type PartNumber = v.InferOutput<typeof PartNumberSchema>

export const PartSizeSchema = v.pipe(
  v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.description('Part size in bytes')),
  v.metadata({ ref: 'partSize' }),
)

export type PartSize = v.InferOutput<typeof PartSizeSchema>

export const PartStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['pending', 'ongoing', 'completed', 'failed']),
    v.description('State of the data part upload'),
  ),
  v.metadata({ ref: 'partStatus' }),
)

export type PartStatus = v.InferOutput<typeof PartStatusSchema>

export const PartiallySucceededSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of devices for which some upload operations succeeded.'),
  ),
  v.metadata({ ref: 'partiallySucceeded' }),
)

export type PartiallySucceeded = v.InferOutput<typeof PartiallySucceededSchema>

export const PendingSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of devices that are still waiting upload operations to be done.'),
  ),
  v.metadata({ ref: 'pending' }),
)

export type Pending = v.InferOutput<typeof PendingSchema>

export const PlanFromBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      autoStart: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the shipment'),
        ),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the shipment')),
      ),
      ruleIds: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Must be a valid UUIDv4.\n'),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('Array of `ruleId`s to associate with the shipment'),
        ),
      ),
      segments: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.strictObject({
                description: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1000)),
                    v.description('Description of the segment'),
                  ),
                ),
                destination: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('Destination location of this segment'),
                ),
                durationS: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                    v.description('Segment duration in seconds.'),
                  ),
                ),
                name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('Name of the segment'),
                  ),
                ),
                origin: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('Origin location of this segment'),
                ),
                trackingId: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description('ID of the tracking device that produces data for this segment'),
                  ),
                ),
                transportMode: v.pipe(
                  v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                  v.description('Transport mode of the segment'),
                ),
              }),
              v.description('A segment of a shipment.'),
              v.metadata({
                examples: [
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
            ),
          ),
          v.minLength(1),
          v.maxLength(20),
        ),
        v.description('Array of objects each defining the origin and destination of the segment'),
      ),
      subShipment: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Flag telling if shipment is a subShipment.'),
      ),
    }),
    v.metadata({
      examples: [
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
  ),
  v.metadata({ ref: 'planFromBody' }),
)

export type PlanFromBody = v.InferOutput<typeof PlanFromBodySchema>

export const PlanFromShipmentIdSchema = v.pipe(
  v.pipe(
    v.strictObject({
      options: v.optional(
        v.pipe(
          v.object({
            calculateDurationsFrom: v.optional(
              v.pipe(
                v.picklist(['actuals', 'providedEstimate', 'calculatedEstimate']),
                v.description(
                  'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                ),
              ),
            ),
            copyTrackingIds: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
              ),
            ),
          }),
          v.description('Optional parameters for plan creation'),
        ),
      ),
      shipmentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Shipment ID'),
      ),
    }),
    v.metadata({
      examples: [
        {
          options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
          shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'planFromShipmentId' }),
)

export type PlanFromShipmentId = v.InferOutput<typeof PlanFromShipmentIdSchema>

export const PolygonSchema = v.pipe(
  v.pipe(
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
  v.metadata({ ref: 'polygon' }),
)

export type Polygon = v.InferOutput<typeof PolygonSchema>

export const PostRequestBodySchema = v.pipe(
  v.object({
    end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'End date of the report period. The end date should be greater than the start date.',
      ),
    ),
    ruleId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Rule ID of a dwelling or detention rule.'),
    ),
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Start date and time of the report period. When getting reports per interval, this timestamp\ndefines the start of the interval day, week or month.\n\nFor example, to make the report week start on Monday midnight 1st March 2021 in timezone UTC+1:00,\nset the `start` parameter to be `2021-02-28T23:00:00.000Z` (GMT). Now when getting interval reports,\nthe first week would contain data between `2021-02-28T23:00:00.000Z` and `2021-03-07T23:00:00.000Z` (GMT).\n',
      ),
    ),
  }),
  v.metadata({ ref: 'postRequestBody' }),
)

export type PostRequestBody = v.InferOutput<typeof PostRequestBodySchema>

export const PostResponseBodySchema = v.pipe(
  v.object({
    reportId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        v.minCodePoints(1),
        v.maxCodePoints(50),
      ),
      v.description('Report ID'),
    ),
  }),
  v.metadata({ ref: 'postResponseBody' }),
)

export type PostResponseBody = v.InferOutput<typeof PostResponseBodySchema>

export const ProgressSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
    v.description('The percentage of the job that was completed at the time of the request.'),
  ),
  v.metadata({ ref: 'progress' }),
)

export type Progress = v.InferOutput<typeof ProgressSchema>

export const ProjectIdsSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        ),
      ),
      v.minLength(1),
      v.maxLength(20),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('Project id list'),
  ),
  v.metadata({ ref: 'projectIds' }),
)

export type ProjectIds = v.InferOutput<typeof ProjectIdsSchema>

export const ProjectTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['indoor', 'tracking', 'trackingAzure', 'lastmile']),
    v.description('Project type'),
  ),
  v.metadata({ ref: 'projectType' }),
)

export type ProjectType = v.InferOutput<typeof ProjectTypeSchema>

export const ProjectTypesSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.picklist(['indoor', 'tracking', 'trackingAzure', 'lastmile']),
          v.description('Project type'),
        ),
      ),
      v.minLength(1),
      v.maxLength(4),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('Project types array'),
  ),
  v.metadata({ ref: 'projectTypes' }),
)

export type ProjectTypes = v.InferOutput<typeof ProjectTypesSchema>

export const ProviderMediatekSchema = v.pipe(
  v.pipe(v.literal('mediatek'), v.description('Assistance data provider MediaTek')),
  v.metadata({ ref: 'providerMediatek' }),
)

export type ProviderMediatek = v.InferOutput<typeof ProviderMediatekSchema>

export const ProvisionedAndClaimedDeviceSchema = v.pipe(
  v.pipe(
    v.strictObject({
      deviceId: v.pipe(v.string(), v.description('A newly created device ID.')),
      deviceSecret: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
          ),
        ),
      ),
      trackingId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      ),
    }),
    v.description('A JSON object containing the newly created device credentials'),
    v.metadata({
      examples: [
        {
          deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
          deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
          trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'provisionedAndClaimedDevice' }),
)

export type ProvisionedAndClaimedDevice = v.InferOutput<typeof ProvisionedAndClaimedDeviceSchema>

export const ProvisionedDeviceSchema = v.pipe(
  v.pipe(
    v.strictObject({
      deviceId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'A newly created device ID. A physical device license is a pair of `deviceId` and `deviceSecret` credentials.',
        ),
      ),
      deviceSecret: v.pipe(
        v.string(),
        v.description(
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
        ),
      ),
    }),
    v.description('A JSON object containing the newly created device credentials'),
    v.metadata({
      examples: [
        {
          deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
          deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'provisionedDevice' }),
)

export type ProvisionedDevice = v.InferOutput<typeof ProvisionedDeviceSchema>

export const ProvisionedDevicesResultsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
          v.description('The number of items in the response.'),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token that can be used to retrieve the next page of the response.'),
          ),
        ),
      }),
      v.object({
        data: v.array(
          v.strictObject({
            appId: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Virtual device application ID, only present when the device is virtual',
                ),
              ),
            ),
            deviceId: v.pipe(v.string(), v.description('The provisioned device ID')),
            externalId: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Virtual device external ID, only present when the device is virtual',
                ),
              ),
            ),
            timestamp: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              ),
            ),
          }),
        ),
      }),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'provisionedDevicesResults' }),
)

export type ProvisionedDevicesResults = v.InferOutput<typeof ProvisionedDevicesResultsSchema>

export const RangeCountSchema = v.pipe(
  v.intersect([
    v.object({
      ABOVE_RANGE: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      BELOW_RANGE: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      IN_RANGE: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      eventSource: v.picklist(['battery', 'humidity', 'pressure', 'temperature']),
    }),
    v.object({
      ruleId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      total: v.pipe(
        v.number(),
        v.description('Number of devices associated to the respective rule or rules.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'rangeCount' }),
)

export type RangeCount = v.InferOutput<typeof RangeCountSchema>

export const RegisterRequestBodyV3Schema = v.pipe(
  v.object({
    channelType: v.pipe(
      v.picklist(['webhook', 'email', 'browserPull']),
      v.description('The type of notification channel.'),
    ),
    eventSource: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('The event source rule type.\n'),
      ),
    ),
    eventType: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
        ),
      ),
    ),
    initialState: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        ),
      ),
    ),
    ruleId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('A webhook URL that will receive notifications POST requests.\n'),
      ),
    ),
  }),
  v.metadata({ ref: 'registerRequestBodyV3' }),
)

export type RegisterRequestBodyV3 = v.InferOutput<typeof RegisterRequestBodyV3Schema>

export const RegisterResponseBodyV3Schema = v.pipe(
  v.partial(
    v.object({
      registration: v.union([
        v.object({
          channelId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('channel ID\n'),
          ),
          channelType: v.literal('webhook'),
          eventSource: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description('The event source rule type.\n'),
            ),
          ),
          eventType: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description(
                'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              ),
            ),
          ),
          initialState: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
              ),
            ),
          ),
          ruleId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Must be a valid UUIDv4.\n'),
            ),
          ),
          url: v.pipe(
            v.string(),
            v.description('A URL for webhook notifications capable of receiving POST requests.\n'),
          ),
        }),
        v.object({
          channelId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('channel ID\n'),
          ),
          channelType: v.literal('email'),
          emailBounce: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
              ),
            ),
          ),
          eventSource: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description('The event source rule type.\n'),
            ),
          ),
          eventType: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description(
                'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              ),
            ),
          ),
          initialState: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
              ),
            ),
          ),
          ruleId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Must be a valid UUIDv4.\n'),
            ),
          ),
          userId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('User Id.\n'),
          ),
        }),
        v.object({
          channelId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('channel ID\n'),
          ),
          channelType: v.literal('browserPull'),
          eventSource: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description('The event source rule type.\n'),
            ),
          ),
          eventType: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description(
                'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              ),
            ),
          ),
          initialState: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
              ),
            ),
          ),
          ruleId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Must be a valid UUIDv4.\n'),
            ),
          ),
          userId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('User Id.\n'),
          ),
        }),
      ]),
    }),
  ),
  v.metadata({ ref: 'registerResponseBodyV3' }),
)

export type RegisterResponseBodyV3 = v.InferOutput<typeof RegisterResponseBodyV3Schema>

export const RegistrationInfoSchema = v.pipe(
  v.union([
    v.object({
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('channel ID\n'),
      ),
      channelType: v.literal('webhook'),
      eventSource: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('The event source rule type.\n'),
        ),
      ),
      eventType: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
          ),
        ),
      ),
      initialState: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
          ),
        ),
      ),
      ruleId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description('A URL for webhook notifications capable of receiving POST requests.\n'),
      ),
    }),
    v.object({
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('channel ID\n'),
      ),
      channelType: v.literal('email'),
      emailBounce: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
          ),
        ),
      ),
      eventSource: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('The event source rule type.\n'),
        ),
      ),
      eventType: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
          ),
        ),
      ),
      initialState: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
          ),
        ),
      ),
      ruleId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('User Id.\n'),
      ),
    }),
    v.object({
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('channel ID\n'),
      ),
      channelType: v.literal('browserPull'),
      eventSource: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('The event source rule type.\n'),
        ),
      ),
      eventType: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
          ),
        ),
      ),
      initialState: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
          ),
        ),
      ),
      ruleId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('User Id.\n'),
      ),
    }),
  ]),
  v.metadata({ ref: 'registrationInfo' }),
)

export type RegistrationInfo = v.InferOutput<typeof RegistrationInfoSchema>

export const RemoveExternalDeviceBatchSchema = v.pipe(
  v.partial(
    v.object({
      externalDeviceIds: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Identifier of the device on the external cloud.'),
          ),
        ),
        v.minLength(1),
        v.maxLength(100),
      ),
    }),
  ),
  v.metadata({ ref: 'removeExternalDeviceBatch' }),
)

export type RemoveExternalDeviceBatch = v.InferOutput<typeof RemoveExternalDeviceBatchSchema>

export const RemoveFromConnectorOnlySchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
    ),
  ),
  v.metadata({ ref: 'removeFromConnectorOnly' }),
)

export type RemoveFromConnectorOnly = v.InferOutput<typeof RemoveFromConnectorOnlySchema>

export const ReportIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
      v.minCodePoints(1),
      v.maxCodePoints(50),
    ),
    v.description('Report ID'),
  ),
  v.metadata({ ref: 'reportId' }),
)

export type ReportId = v.InferOutput<typeof ReportIdSchema>

export const ReportItemsSchema = v.pipe(
  v.union([
    v.object({
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of the beginning of the interval\n'),
      ),
      value: v.pipe(
        v.number(),
        v.description(
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
        ),
      ),
    }),
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Tracking ID on which the `value` is calculated\n'),
      ),
      value: v.pipe(
        v.number(),
        v.description(
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
        ),
      ),
    }),
    v.object({
      geofenceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Geofence ID on which the `value` is calculated\n'),
      ),
      value: v.pipe(
        v.number(),
        v.description(
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
        ),
      ),
    }),
    v.object({
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of the beginning of the event\n'),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      value: v.pipe(v.number(), v.description('Duration of the event in seconds')),
    }),
  ]),
  v.metadata({ ref: 'reportItems' }),
)

export type ReportItems = v.InferOutput<typeof ReportItemsSchema>

export const RequestBodyProjectFeaturesSchema = v.pipe(
  v.union([
    v.partial(
      v.object({ data: v.pipe(v.object({}), v.description('Object describing project features')) }),
    ),
    v.partial(
      v.object({
        indoorPositioning: v.pipe(
          v.boolean(),
          v.description(
            'Flag telling if indoor positioning is enabled. Can be updated only by a HITA user.',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'requestBodyProjectFeatures' }),
)

export type RequestBodyProjectFeatures = v.InferOutput<typeof RequestBodyProjectFeaturesSchema>

export const RequestBodyResourcesSchema = v.pipe(
  v.strictObject({
    filters: v.pipe(
      v.array(
        v.union([
          v.strictObject({ key: v.picklist(['onlyShipments', 'onlyShipmentPlans']) }),
          v.strictObject({
            key: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('aliasType|labelKey'),
            ),
            storage: v.picklist(['aliases', 'labels']),
            value: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('value with wildcards'),
            ),
          }),
        ]),
      ),
      v.minLength(1),
      v.maxLength(10),
    ),
  }),
  v.metadata({ ref: 'requestBodyResources' }),
)

export type RequestBodyResources = v.InferOutput<typeof RequestBodyResourcesSchema>

export const RequestLoginSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The email address of the user'),
      ),
      password: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The password of the user'),
      ),
      realm: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('A case-insensitive requested realm ID'),
        ),
      ),
    }),
    v.description(
      "An object containing user's email address, password and (optionally) requested realm ID.",
    ),
  ),
  v.metadata({ ref: 'requestLogin' }),
)

export type RequestLogin = v.InferOutput<typeof RequestLoginSchema>

export const RequestRefreshSchema = v.pipe(
  v.pipe(
    v.object({
      accessToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The access token obtained in a previous login'),
      ),
      refreshToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The refresh token obtained in a previous login'),
      ),
    }),
    v.description('An object containing an accessToken and a refreshToken'),
  ),
  v.metadata({ ref: 'requestRefresh' }),
)

export type RequestRefresh = v.InferOutput<typeof RequestRefreshSchema>

export const RequestRetrieveBatchSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      ),
      v.minLength(1),
      v.maxLength(100),
    ),
    v.description('An array of trackingIds of devices'),
    v.metadata({
      examples: [
        ['HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6', 'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85'],
      ],
    }),
  ),
  v.metadata({ ref: 'requestRetrieveBatch' }),
)

export type RequestRetrieveBatch = v.InferOutput<typeof RequestRetrieveBatchSchema>

export const RequestTokenExchangeSchema = v.pipe(
  v.pipe(
    v.object({
      accessToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('HERE Account user access token, obtained from login endpoint.'),
      ),
      scope: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
        ),
      ),
    }),
    v.description(
      'An object containing user access token and requested scope of the access token.',
    ),
    v.metadata({
      examples: [
        {
          accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
          scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'requestTokenExchange' }),
)

export type RequestTokenExchange = v.InferOutput<typeof RequestTokenExchangeSchema>

export const ResourceIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n'),
  ),
  v.metadata({ ref: 'resourceId' }),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const ResourceTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
    v.description('The resource type, for example "device", "geofence".'),
  ),
  v.metadata({ ref: 'resourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ResponseAliasesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
          v.description('The number of items in the response.'),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token that can be used to retrieve the next page of the response.'),
          ),
        ),
      }),
      v.partial(
        v.object({
          data: v.pipe(
            v.object({}),
            v.description(
              'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
            ),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
        {
          data: {
            cargoId: ['123-456'],
            engines: [
              'de7a0e9a-2e86-11e8-b20f-6c400892e894',
              'dfee3968-2e86-11e8-b4e0-6c400892e894',
            ],
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'responseAliases' }),
)

export type ResponseAliases = v.InferOutput<typeof ResponseAliasesSchema>

export const ResponseAllAliasesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
          v.description('The number of items in the response.'),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token that can be used to retrieve the next page of the response.'),
          ),
        ),
      }),
      v.partial(
        v.object({
          data: v.array(
            v.object({
              aliases: v.pipe(
                v.object({}),
                v.description(
                  'A map of key-value pairs where the key is the type of the alias\nand the value is an array of externalIds.\n',
                ),
              ),
              trackingId: v.string(),
            }),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'responseAllAliases' }),
)

export type ResponseAllAliases = v.InferOutput<typeof ResponseAllAliasesSchema>

export const ResponseAllLocationsSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.pipe(
        v.strictObject({
          address: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  city: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('City')),
                  country: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description('Country'),
                  ),
                  postalCode: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(10)),
                    v.description('Postal code'),
                  ),
                  state: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('State')),
                  street: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description('Street address'),
                  ),
                }),
              ),
              v.description('Location address.'),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Description of the location.'),
            ),
          ),
          externalLocationId: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
              v.description('External location id in external cloud'),
            ),
          ),
          geofenceId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
              ),
            ),
          ),
          location: v.optional(
            v.pipe(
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
              v.description('Location coordinates.'),
            ),
          ),
          locationId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('Location ID'),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the location.')),
          ),
        }),
        v.description('Location object body.'),
        v.metadata({
          examples: [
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
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
    total: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of locations for query')),
    ),
  }),
  v.metadata({ ref: 'responseAllLocations' }),
)

export type ResponseAllLocations = v.InferOutput<typeof ResponseAllLocationsSchema>

export const ResponseAllShadowsV4Schema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.object({
        appId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(8)),
            v.description('Virtual device application ID, only present when the device is virtual'),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Virtual device external ID, only present when the device is virtual'),
          ),
        ),
        shadow: v.object({
          desired: v.pipe(
            v.partial(
              v.object({
                payload: v.pipe(
                  v.object({}),
                  v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                ),
                system: v.pipe(
                  v.object({
                    detectOutliers: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description('A boolean value that sets outlier detection on or off'),
                      ),
                    ),
                    disableTracking: v.optional(
                      v.pipe(
                        v.partial(
                          v.object({
                            periods: v.pipe(
                              v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      begin: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                        ),
                                      ),
                                      end: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                v.minLength(0),
                                v.maxLength(1),
                              ),
                              v.description(
                                'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                              ),
                            ),
                            position: v.pipe(
                              v.union([
                                v.pipe(
                                  v.literal('all'),
                                  v.description(
                                    'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                  ),
                                ),
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.picklist([
                                        'bt',
                                        'country',
                                        'gsm',
                                        'wcdma',
                                        'tdscdma',
                                        'lte',
                                        'cdma',
                                        'wlan',
                                        'gps',
                                      ]),
                                      v.description(
                                        'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                      ),
                                    ),
                                  ),
                                  v.minLength(1),
                                ),
                                v.pipe(
                                  v.literal(''),
                                  v.description(
                                    'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                  ),
                                ),
                              ]),
                              v.description('Define position methods to be disabled'),
                            ),
                            sensors: v.pipe(
                              v.union([
                                v.pipe(
                                  v.literal('all'),
                                  v.description(
                                    'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                  ),
                                ),
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.picklist([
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
                                      v.description(
                                        'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                      ),
                                    ),
                                  ),
                                  v.minLength(1),
                                ),
                                v.pipe(
                                  v.literal(''),
                                  v.description(
                                    'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                  ),
                                ),
                              ]),
                              v.description('Define sensors to be disabled'),
                            ),
                          }),
                        ),
                        v.description(
                          'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                        ),
                      ),
                    ),
                    lastModifiedGeofenceTimestamp: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                      ),
                    ),
                    rate: v.optional(
                      v.pipe(
                        v.partial(
                          v.object({
                            distanceM: v.pipe(
                              v.pipe(v.number(), v.minValue(0)),
                              v.description(
                                'Send an update if the device has moved farther than the specified distance in meters',
                              ),
                            ),
                            sampleMs: v.pipe(
                              v.pipe(v.number(), v.minValue(0)),
                              v.description('The rate at which to sample signals in milliseconds'),
                            ),
                            sendMs: v.pipe(
                              v.pipe(v.number(), v.minValue(0)),
                              v.description(
                                'The rate at which to send sample results in milliseconds',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'This can be used to specify the rates at which the device performs certain tasks.',
                        ),
                      ),
                    ),
                    sensorAlarmConfig: v.optional(
                      v.pipe(
                        v.object({
                          alertAccelerationGMax: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'An upper threshold value for acceleration in g-forces.',
                              ),
                            ),
                          ),
                          alertAccelerationGMin: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'A lower threshold value for acceleration in g-forces.',
                              ),
                            ),
                          ),
                          alertBatteryLevelPMax: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'An upper threshold value for battery level percentage.',
                              ),
                            ),
                          ),
                          alertBatteryLevelPMin: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'A lower threshold value for battery level percentage.',
                              ),
                            ),
                          ),
                          alertPressureHpaMax: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'An upper threshold value for pressure in hectopascals.',
                              ),
                            ),
                          ),
                          alertPressureHpaMin: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'A lower threshold value for pressure in hectopascals.',
                              ),
                            ),
                          ),
                          alertRelativeHumidityMax: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'An upper threshold value for relative humidity percentage.',
                              ),
                            ),
                          ),
                          alertRelativeHumidityMin: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'A lower threshold value for relative humidity percentage.',
                              ),
                            ),
                          ),
                          alertTemperatureCMax: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'An upper threshold value for temperature in degrees Celsius.',
                              ),
                            ),
                          ),
                          alertTemperatureCMin: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'A lower threshold value for temperature in degrees Celsius.',
                              ),
                            ),
                          ),
                          alertTiltDegreeMax: v.optional(
                            v.pipe(
                              v.number(),
                              v.description('An upper threshold value for tilt in degrees.'),
                            ),
                          ),
                          alertTiltDegreeMin: v.optional(
                            v.pipe(
                              v.number(),
                              v.description('A lower threshold value for tilt in degrees.'),
                            ),
                          ),
                          isAttachAlertEnabled: v.pipe(
                            v.optional(v.boolean(), false),
                            v.description('True if attach sensor alert in device is enabled.'),
                          ),
                          isTamperAlertEnabled: v.pipe(
                            v.optional(v.boolean(), false),
                            v.description('True if tamper sensor alert in device is enabled.'),
                          ),
                        }),
                        v.description('The device sensors alarm configuration.\n'),
                      ),
                    ),
                    sensorLoggingConfigurations: v.optional(
                      v.pipe(
                        v.pipe(
                          v.array(
                            v.strictObject({
                              samplingFrequency: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.minValue(1)),
                                  v.description(
                                    'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                  ),
                                ),
                              ),
                              type: v.pipe(
                                v.picklist([
                                  'acceleration',
                                  'pressure',
                                  'temperature',
                                  'humidity',
                                  'gnss',
                                ]),
                                v.description('Type of single sensor logging configuration'),
                              ),
                            }),
                          ),
                          v.minLength(0),
                          v.maxLength(5),
                        ),
                        v.description(
                          'An array of objects that holds sensor logging configurations',
                        ),
                      ),
                    ),
                    sensorLoggingEnabled: v.optional(
                      v.pipe(v.boolean(), v.description('Flag that sets sensor logging on or off')),
                    ),
                    stateVersion: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                      v.description(
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                      ),
                    ),
                    syncGeofences: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description('A boolean value that sets efficient geofencing on or off'),
                      ),
                    ),
                    wlanConfigurations: v.optional(
                      v.pipe(
                        v.pipe(
                          v.array(
                            v.strictObject({
                              password: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                                  v.description(
                                    "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                  ),
                                ),
                              ),
                              securityMode: v.pipe(
                                v.picklist(['none', 'wpa2psk']),
                                v.description('Selected security mode'),
                              ),
                              ssid: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                                v.description(
                                  'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                ),
                              ),
                              ssidIsHidden: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description('Flag that informs if SSID is hidden'),
                                ),
                              ),
                            }),
                          ),
                          v.minLength(0),
                          v.maxLength(10),
                        ),
                        v.description('An array of objects that holds wlan configurations'),
                      ),
                    ),
                    wlanConnectivityEnabled: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description('A boolean value that sets wlan connectivity on or off'),
                      ),
                    ),
                  }),
                  v.description('Contains device configuration settings.\n'),
                ),
                timestamp: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The time of the last update to the desired shadow.\n'),
                ),
              }),
            ),
            v.description('The desired shadow of the device.\n'),
          ),
          reported: v.pipe(
            v.partial(
              v.object({
                payload: v.pipe(
                  v.object({}),
                  v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                ),
                position: v.pipe(
                  v.object({
                    accuracy: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description(
                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                      ),
                    ),
                    alt: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                        ),
                      ),
                    ),
                    altaccuracy: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description(
                          "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                        ),
                      ),
                    ),
                    confidence: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                        v.description(
                          'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                        ),
                      ),
                    ),
                    floor: v.optional(
                      v.pipe(
                        v.object({
                          id: v.pipe(v.string(), v.description('The building id')),
                          level: v.pipe(
                            v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                            v.description('The floor in the building in integer format'),
                          ),
                          name: v.pipe(v.string(), v.description('The building name')),
                        }),
                        v.description('The building where the measurements were taken'),
                      ),
                    ),
                    heading: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                        v.description(
                          'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                        ),
                      ),
                    ),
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
                    satellitecount: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                        v.description(
                          "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                        ),
                      ),
                    ),
                    speed: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0)),
                        v.description(
                          'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                        ),
                      ),
                    ),
                    timestamp: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Timestamp of the position'),
                      ),
                    ),
                    type: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                        ),
                      ),
                    ),
                    wlancount: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                        v.description(
                          "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                        ),
                      ),
                    ),
                  }),
                  v.description('The device location'),
                ),
                system: v.pipe(
                  v.partial(
                    v.object({
                      client: v.pipe(
                        v.partial(
                          v.object({
                            accelerometerSensorRange: v.pipe(
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-1000),
                                    v.maxValue(1000),
                                  ),
                                ),
                                v.maxLength(5),
                              ),
                              v.description(
                                'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                              ),
                            ),
                            diagnosticscode: v.pipe(
                              v.number(),
                              v.description('Device diagnostics code.'),
                            ),
                            diskquota: v.pipe(
                              v.pipe(v.number(), v.minValue(0)),
                              v.description('Available disk quota in kilobytes.'),
                            ),
                            firmware: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                              v.description('Device firmware version information'),
                            ),
                            hasAccelerometerSensor: v.pipe(
                              v.boolean(),
                              v.description(
                                'True if a device has a sensor to measure acceleration.',
                              ),
                            ),
                            hasAttachSensor: v.pipe(
                              v.boolean(),
                              v.description(
                                'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                              ),
                            ),
                            hasHumiditySensor: v.pipe(
                              v.boolean(),
                              v.description('True if a device has a sensor to measure humidity.'),
                            ),
                            hasNoBattery: v.pipe(
                              v.boolean(),
                              v.description('False if a device has a battery.'),
                            ),
                            hasPressureSensor: v.pipe(
                              v.boolean(),
                              v.description('True if a device has a sensor to measure pressure.'),
                            ),
                            hasTamperSensor: v.pipe(
                              v.boolean(),
                              v.description(
                                'True if a device has a sensor to detect if device is disassembled.',
                              ),
                            ),
                            hasTemperatureSensor: v.pipe(
                              v.boolean(),
                              v.description(
                                'True if a device has a sensor to measure temperature.',
                              ),
                            ),
                            homenetwork: v.pipe(
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        mcc: v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(200),
                                            v.maxValue(999),
                                          ),
                                          v.description('Mobile Country Code'),
                                        ),
                                        mnc: v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(0),
                                            v.maxValue(999),
                                          ),
                                          v.description('Mobile Network Code'),
                                        ),
                                        nid: v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(0),
                                            v.maxValue(65535),
                                          ),
                                          v.description('Network Id, NID'),
                                        ),
                                        sid: v.pipe(
                                          v.pipe(
                                            v.number(),
                                            v.integer(),
                                            v.minValue(1),
                                            v.maxValue(32767),
                                          ),
                                          v.description('System Id, SID'),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                    ),
                                  ),
                                ),
                                v.maxLength(2),
                              ),
                              v.description(
                                'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                              ),
                            ),
                            manufacturer: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                              v.description('Manufacturer of the device (hardware)'),
                            ),
                            model: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                              v.description('Model of the device (hardware)'),
                            ),
                            modules: v.pipe(
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        firmwareVersion: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(3),
                                            v.maxCodePoints(60),
                                          ),
                                          v.description('Installed firmware version'),
                                        ),
                                        manufacturer: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(2),
                                            v.maxCodePoints(50),
                                          ),
                                          v.description('Manufacturer name'),
                                        ),
                                        model: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(50),
                                          ),
                                          v.description('Model or chip name'),
                                        ),
                                      }),
                                    ),
                                    v.description('Software information of an updateable chip.'),
                                  ),
                                ),
                                v.maxLength(10),
                              ),
                              v.description('Software information of all updateable chips.'),
                            ),
                            name: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                              v.description('Name of the client software accessing the HERE API'),
                            ),
                            platform: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                              v.description(
                                'Software platform information of the device, for example operating system name and version.',
                              ),
                            ),
                            version: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                              v.description(
                                'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                              ),
                            ),
                          }),
                        ),
                        v.description('Information about the client device.\n'),
                        v.metadata({
                          examples: [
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
                      computed: v.pipe(
                        v.partial(
                          v.object({
                            lastMovedTimestamp: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              ),
                            ),
                            moving: v.pipe(
                              v.boolean(),
                              v.description(
                                'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              ),
                            ),
                            online: v.pipe(
                              v.boolean(),
                              v.description(
                                "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                              ),
                            ),
                            outlier: v.pipe(
                              v.object({
                                correctedPosition: v.optional(
                                  v.pipe(
                                    v.object({
                                      accuracy: v.pipe(
                                        v.pipe(v.number(), v.minValue(0)),
                                        v.description(
                                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                        ),
                                      ),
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
                                      timestamp: v.optional(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                            ),
                                          ),
                                          v.description('Timestamp for the corrected position'),
                                        ),
                                      ),
                                    }),
                                    v.description(
                                      'HERE Tracking estimate of more correct position.',
                                    ),
                                  ),
                                ),
                                reason: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Reason why position was considered to be an outlier.',
                                  ),
                                ),
                              }),
                              v.description(
                                'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'Values computed by HERE Tracking based on other data available.',
                        ),
                      ),
                      iccid: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                        v.description('SIM card integrated circuit card identifier (ICCID)'),
                      ),
                      imsi: v.pipe(
                        v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                        v.description("The IMSI of the device's SIM card.\n"),
                        v.metadata({ examples: ['123456789012345'] }),
                      ),
                      mode: v.pipe(
                        v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                        v.description(
                          "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                        ),
                      ),
                      phoneNumber: v.pipe(
                        v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                        v.description(
                          'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                        ),
                        v.metadata({ examples: ['+491234567890'] }),
                      ),
                      reportedSensorData: v.pipe(
                        v.partial(
                          v.object({
                            accelerationG: v.pipe(
                              v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                              v.description('A g-force value of acceleration.'),
                            ),
                            batteryIsCharging: v.pipe(
                              v.boolean(),
                              v.description('True if device battery is charging.'),
                            ),
                            batteryLevel: v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                              v.description('A value of percentage battery level.'),
                            ),
                            deviceIsAttached: v.pipe(
                              v.boolean(),
                              v.description('True if device is attached to an object.'),
                            ),
                            deviceIsStationary: v.pipe(
                              v.boolean(),
                              v.description("True if device hasn't detected movement."),
                            ),
                            deviceIsTampered: v.pipe(
                              v.boolean(),
                              v.description('True if device is tampered.'),
                            ),
                            pressureHpa: v.pipe(
                              v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                              v.description('A value of pressure in hectopascal.'),
                            ),
                            relativeHumidity: v.pipe(
                              v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                              v.description('A value of relative humidity in percent.'),
                            ),
                            temperatureC: v.pipe(
                              v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                              v.description('A value of temperature in celcius.'),
                            ),
                            tiltDegree: v.pipe(
                              v.number(),
                              v.description('A value of tilt in degrees.'),
                            ),
                          }),
                        ),
                        v.description(
                          'The last known device sensor data reported by the device.\n',
                        ),
                      ),
                      stateVersion: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0)),
                        v.description(
                          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                  ),
                ),
                timestamp: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('This describes when the reported measurements were taken.\n'),
                ),
              }),
            ),
            v.description(
              'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
            ),
          ),
        }),
        trackingId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        ),
      }),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
  }),
  v.metadata({ ref: 'responseAllShadowsV4' }),
)

export type ResponseAllShadowsV4 = v.InferOutput<typeof ResponseAllShadowsV4Schema>

export const ResponseAllShipmentPlansSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.pipe(
        v.strictObject({
          autoStart: v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            ),
          ),
          createdAt: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp indicating when the shipment plan has been created'),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Description of the shipment'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the shipment')),
          ),
          ruleIds: v.optional(
            v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                v.maxLength(10),
              ),
              v.description('Array of `ruleId`s to associate with the shipment'),
            ),
          ),
          segments: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      description: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(1000)),
                        v.description('Description of the segment'),
                      ),
                      destination: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Destination location of this segment'),
                      ),
                      durationS: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0)),
                        v.description('Segment duration in seconds.'),
                      ),
                      name: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(50)),
                        v.description('Name of the segment'),
                      ),
                      origin: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Origin location of this segment'),
                      ),
                      segmentPlanId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Segment plan ID'),
                      ),
                      trackingId: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                        v.description(
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                        ),
                      ),
                      transportMode: v.pipe(
                        v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                        v.description('Transport mode of the segment'),
                      ),
                    }),
                  ),
                  v.description('Segment plan details'),
                  v.metadata({
                    examples: [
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
                ),
              ),
              v.minLength(1),
              v.maxLength(20),
            ),
            v.description(
              'Array of objects each defining the origin and destination of the segment',
            ),
          ),
          shipmentPlanId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('Shipment plan ID'),
          ),
          subShipment: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Flag telling if shipment is a subShipment.'),
          ),
        }),
        v.metadata({
          examples: [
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
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Total count of matching results'),
    ),
  }),
  v.metadata({ ref: 'responseAllShipmentPlans' }),
)

export type ResponseAllShipmentPlans = v.InferOutput<typeof ResponseAllShipmentPlansSchema>

export const ResponseAllShipmentsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Number of items returned in the response'),
      ),
      items: v.array(
        v.pipe(
          v.strictObject({
            autoStart: v.pipe(
              v.boolean(),
              v.description(
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              ),
            ),
            calculatedEta: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Calculated  ETA for the shipment'),
              ),
            ),
            calculatedEtd: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Calculated ETD for the shipment'),
              ),
            ),
            createdAt: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp indicating when the shipment has been created'),
              ),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Description of the shipment'),
              ),
            ),
            endedAt: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp indicating when the shipment ended'),
              ),
            ),
            name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('Name of the shipment'),
              ),
            ),
            providedEta: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('User provided ETA for the shipment'),
              ),
            ),
            providedEtd: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('User provided ETD for the shipment'),
              ),
            ),
            ruleIds: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('Must be a valid UUIDv4.\n'),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description('Array of `ruleId`s to associate with the shipment'),
              ),
            ),
            segments: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      calculatedEta: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Calculated  ETA for the segment'),
                      ),
                      calculatedEtd: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Calculated ETD for the segment'),
                      ),
                      createdAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Timestamp indicating when this segment created'),
                      ),
                      description: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(1000)),
                        v.description('Description of the segment'),
                      ),
                      destination: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Destination location of this segment'),
                      ),
                      endedAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Timestamp indicating when this segment ended'),
                      ),
                      name: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(50)),
                        v.description('Name of the segment'),
                      ),
                      origin: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Origin location of this segment'),
                      ),
                      providedEta: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('User provided ETA for the segment'),
                      ),
                      providedEtd: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('User provided ETD for the segment'),
                      ),
                      segmentId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Segment ID'),
                      ),
                      startedAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Timestamp indicating when this segment started'),
                      ),
                      status: v.pipe(
                        v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
                        v.description('Status of the segment'),
                      ),
                      trackingId: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                        v.description(
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                        ),
                      ),
                      transportMode: v.pipe(
                        v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                        v.description('Transport mode of the segment'),
                      ),
                    }),
                  ),
                  v.description('Segment details'),
                  v.metadata({
                    examples: [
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
                ),
              ),
              v.description('Array containing the segment details'),
            ),
            shipmentId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ),
              v.description('Shipment ID'),
            ),
            shipmentPlanId: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ),
                v.description("A shipment plan's id that the shipment was generated from."),
              ),
            ),
            startedAt: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp indicating when the shipment started'),
              ),
            ),
            status: v.pipe(
              v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
              v.description('Status of the shipment'),
            ),
            subShipment: v.optional(
              v.pipe(v.boolean(), v.description('Flag telling if shipment is a subShipment.')),
            ),
          }),
          v.description('Shipment details'),
          v.metadata({
            examples: [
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
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('Maximum number of items as specified in request'),
      ),
      nextPageToken: v.optional(
        v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
      ),
      total: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of shipments for query'),
        ),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'responseAllShipments' }),
)

export type ResponseAllShipments = v.InferOutput<typeof ResponseAllShipmentsSchema>

export const ResponseAssociationRuleSchema = v.pipe(
  v.object({
    rule: v.union([
      v.strictObject({
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
        ),
        threshold: v.pipe(
          v.strictObject({
            durationS: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('Duration in seconds'),
            ),
          }),
          v.description(
            'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
          ),
        ),
        type: v.pipe(v.literal('detention'), v.description('The rule type')),
      }),
      v.strictObject({
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
        ),
        threshold: v.pipe(
          v.strictObject({
            durationS: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('Duration in seconds'),
            ),
          }),
          v.description(
            'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
          ),
        ),
        type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
      }),
      v.strictObject({
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
        ),
        threshold: v.pipe(
          v.strictObject({
            durationS: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('Duration in seconds'),
            ),
          }),
          v.description(
            'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
          ),
        ),
        type: v.pipe(v.literal('utilization'), v.description('The rule type')),
      }),
      v.strictObject({
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
        ),
        type: v.pipe(v.literal('online'), v.description('The rule type')),
      }),
    ]),
    ruleId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Must be a valid UUIDv4.\n'),
    ),
  }),
  v.metadata({ ref: 'responseAssociationRule' }),
)

export type ResponseAssociationRule = v.InferOutput<typeof ResponseAssociationRuleSchema>

export const ResponseCountSchema = v.pipe(
  v.pipe(
    v.strictObject({
      count: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('The number of created device licenses for given `appId`'),
      ),
      updatedAt: v.pipe(v.string(), v.description('Timestamp of the last `count` update')),
    }),
    v.metadata({ examples: [{ count: 1337, updatedAt: '2018-04-03T12:08:56.501Z' }] }),
  ),
  v.metadata({ ref: 'responseCount' }),
)

export type ResponseCount = v.InferOutput<typeof ResponseCountSchema>

export const ResponseCreateDeviceLicensesSchema = v.pipe(
  v.pipe(
    v.strictObject({
      jobId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The batch job ID, needed for subsequent requests. Valid for 24 hours.'),
      ),
    }),
    v.metadata({ examples: [{ jobId: '344a17a4-1b19-4420-bb6f-8400b87071fd' }] }),
  ),
  v.metadata({ ref: 'responseCreateDeviceLicenses' }),
)

export type ResponseCreateDeviceLicenses = v.InferOutput<typeof ResponseCreateDeviceLicensesSchema>

export const ResponseCreateGeofenceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Geofence ID'),
    ),
    message: v.optional(v.string()),
  }),
  v.metadata({ ref: 'responseCreateGeofence' }),
)

export type ResponseCreateGeofence = v.InferOutput<typeof ResponseCreateGeofenceSchema>

export const ResponseCreateLocationSchema = v.pipe(
  v.object({
    locationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
      ),
      v.description('Location ID'),
    ),
  }),
  v.metadata({ ref: 'responseCreateLocation' }),
)

export type ResponseCreateLocation = v.InferOutput<typeof ResponseCreateLocationSchema>

export const ResponseCreateRuleSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Must be a valid UUIDv4.\n'),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description('Set to `created` if the sensor rule creation was successful.'),
      ),
    ),
  }),
  v.metadata({ ref: 'responseCreateRule' }),
)

export type ResponseCreateRule = v.InferOutput<typeof ResponseCreateRuleSchema>

export const ResponseCreateShipmentSchema = v.pipe(
  v.pipe(
    v.strictObject({
      shipmentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Shipment ID'),
      ),
    }),
    v.metadata({ examples: [{ shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001' }] }),
  ),
  v.metadata({ ref: 'responseCreateShipment' }),
)

export type ResponseCreateShipment = v.InferOutput<typeof ResponseCreateShipmentSchema>

export const ResponseCreateShipmentPlanSchema = v.pipe(
  v.pipe(
    v.strictObject({
      shipmentPlanId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Shipment plan ID'),
      ),
    }),
    v.metadata({ examples: [{ shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a' }] }),
  ),
  v.metadata({ ref: 'responseCreateShipmentPlan' }),
)

export type ResponseCreateShipmentPlan = v.InferOutput<typeof ResponseCreateShipmentPlanSchema>

export const ResponseDevicesAssociatedWithRuleSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
          v.description('The number of items in the response.'),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token that can be used to retrieve the next page of the response.'),
          ),
        ),
      }),
      v.partial(
        v.object({
          data: v.array(
            v.pipe(
              v.object({
                appId: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(8)),
                    v.description(
                      'Virtual device application ID, only present when the device is virtual',
                    ),
                  ),
                ),
                externalId: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'Virtual device external ID, only present when the device is virtual',
                    ),
                  ),
                ),
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                  ),
                ),
              }),
              v.description('Response body contains a single device object.\n'),
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
    ),
  ),
  v.metadata({ ref: 'responseDevicesAssociatedWithRule' }),
)

export type ResponseDevicesAssociatedWithRule = v.InferOutput<
  typeof ResponseDevicesAssociatedWithRuleSchema
>

export const ResponseGetMetadataBatchDevicesSchema = v.pipe(
  v.intersect([
    v.object({
      count: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        v.description('The number of items in the response.'),
      ),
      pageToken: v.optional(
        v.pipe(
          v.string(),
          v.description('A token that can be used to retrieve the next page of the response.'),
        ),
      ),
    }),
    v.object({
      data: v.array(
        v.strictObject({
          data: v.pipe(
            v.object({}),
            v.description('Metadata JSON object\n'),
            v.metadata({ examples: [{ priority: 'high' }] }),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            ),
          ),
        }),
      ),
    }),
  ]),
  v.metadata({ ref: 'responseGetMetadataBatchDevices' }),
)

export type ResponseGetMetadataBatchDevices = v.InferOutput<
  typeof ResponseGetMetadataBatchDevicesSchema
>

export const ResponseGetMetadataBatchGeofencesSchema = v.pipe(
  v.intersect([
    v.object({
      count: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        v.description('The number of items in the response.'),
      ),
      pageToken: v.optional(
        v.pipe(
          v.string(),
          v.description('A token that can be used to retrieve the next page of the response.'),
        ),
      ),
    }),
    v.object({
      data: v.array(
        v.strictObject({
          data: v.pipe(
            v.object({}),
            v.description('Metadata JSON object\n'),
            v.metadata({ examples: [{ priority: 'high' }] }),
          ),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID'),
          ),
        }),
      ),
    }),
  ]),
  v.metadata({ ref: 'responseGetMetadataBatchGeofences' }),
)

export type ResponseGetMetadataBatchGeofences = v.InferOutput<
  typeof ResponseGetMetadataBatchGeofencesSchema
>

export const ResponseGetMetadataBatchSensorRulesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
          v.description('The number of items in the response.'),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token that can be used to retrieve the next page of the response.'),
          ),
        ),
      }),
      v.object({
        data: v.array(
          v.strictObject({
            data: v.pipe(
              v.object({}),
              v.description('Metadata JSON object\n'),
              v.metadata({ examples: [{ priority: 'high' }] }),
            ),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Sensor rule ID'),
            ),
          }),
        ),
      }),
    ]),
    v.metadata({
      examples: [
        {
          count: 2,
          data: [
            { data: { blob: 'SEVSRSBUcmFja2luZw==' }, id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3' },
            { data: { externalId: 'EXT-1234' }, id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3' },
          ],
          pageToken: '018ffffea253d64ba',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'responseGetMetadataBatchSensorRules' }),
)

export type ResponseGetMetadataBatchSensorRules = v.InferOutput<
  typeof ResponseGetMetadataBatchSensorRulesSchema
>

export const ResponseGetMetadataDevicesSchema = v.pipe(
  v.strictObject({
    data: v.pipe(
      v.object({}),
      v.description('Metadata JSON object\n'),
      v.metadata({ examples: [{ priority: 'high' }] }),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description(
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      ),
    ),
  }),
  v.metadata({ ref: 'responseGetMetadataDevices' }),
)

export type ResponseGetMetadataDevices = v.InferOutput<typeof ResponseGetMetadataDevicesSchema>

export const ResponseGetMetadataGeofencesSchema = v.pipe(
  v.strictObject({
    data: v.pipe(
      v.object({}),
      v.description('Metadata JSON object\n'),
      v.metadata({ examples: [{ priority: 'high' }] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Geofence ID'),
    ),
  }),
  v.metadata({ ref: 'responseGetMetadataGeofences' }),
)

export type ResponseGetMetadataGeofences = v.InferOutput<typeof ResponseGetMetadataGeofencesSchema>

export const ResponseGetMetadataSensorRulesSchema = v.pipe(
  v.strictObject({
    data: v.pipe(
      v.object({}),
      v.description('Metadata JSON object\n'),
      v.metadata({ examples: [{ priority: 'high' }] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Sensor rule ID'),
    ),
  }),
  v.metadata({ ref: 'responseGetMetadataSensorRules' }),
)

export type ResponseGetMetadataSensorRules = v.InferOutput<
  typeof ResponseGetMetadataSensorRulesSchema
>

export const ResponseGetMetadataUserSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.object({}),
      v.description('Metadata JSON object\n'),
      v.metadata({ examples: [{ priority: 'high' }] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
      ),
      v.description('The HERE Account ID of a user.'),
    ),
  }),
  v.metadata({ ref: 'responseGetMetadataUser' }),
)

export type ResponseGetMetadataUser = v.InferOutput<typeof ResponseGetMetadataUserSchema>

export const ResponseGetconnectorsSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.intersect([
        v.partial(
          v.object({
            connectorId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('Identifier of the connector.'),
            ),
            projectId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              ),
            ),
          }),
        ),
        v.pipe(
          v.object({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(200)),
                v.description('Brief description of the connector.'),
              ),
            ),
            driverId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('Identifier of the driver to be used with this connector.'),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description(
                'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
              ),
            ),
            externalCloudInfo: v.pipe(
              v.object({}),
              v.description(
                "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
              ),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
              v.description('Name of the connector.'),
            ),
            refreshIntervalS: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(60)),
                v.description(
                  "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                ),
              ),
            ),
          }),
          v.metadata({
            examples: [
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
          }),
        ),
        v.partial(
          v.object({
            lastExecTs: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('Timestamp of the last connection execution.'),
            ),
          }),
        ),
        v.object({
          totalAddedDevices: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Number of external devices added to the connector.'),
          ),
        }),
        v.object({
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Timestamp of the connector creation.'),
          ),
        }),
      ]),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
  }),
  v.metadata({ ref: 'responseGetconnectors' }),
)

export type ResponseGetconnectors = v.InferOutput<typeof ResponseGetconnectorsSchema>

export const ResponseJobResultsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
          v.description('The number of items in the response.'),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token that can be used to retrieve the next page of the response.'),
          ),
        ),
      }),
      v.partial(
        v.object({
          data: v.array(
            v.pipe(
              v.strictObject({
                deviceId: v.pipe(
                  v.string(),
                  v.description(
                    'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                  ),
                ),
                deviceSecret: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                    ),
                  ),
                ),
                externalId: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Virtual device external ID, only present when provisioning virtual devices.',
                    ),
                  ),
                ),
                trackingId: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    ),
                  ),
                ),
              }),
              v.description('A JSON object containing the newly created device credentials'),
              v.metadata({
                examples: [
                  {
                    deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
                    deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
                    trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
                  },
                ],
              }),
            ),
          ),
          errors: v.array(
            v.partial(
              v.object({
                error: v.pipe(
                  v.object({
                    code: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('An HTTP status code'),
                    ),
                    details: v.optional(
                      v.pipe(
                        v.any(),
                        v.description(
                          'An optional object containing more information about the error',
                        ),
                      ),
                    ),
                    error: v.pipe(v.string(), v.description('An HTTP error description')),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('An error ID that allows you to trace the error details'),
                    ),
                    message: v.optional(
                      v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                    ),
                  }),
                  v.metadata({
                    examples: [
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
                id: v.pipe(v.string(), v.description('ID for the device to which error occurred')),
              }),
            ),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'responseJobResults' }),
)

export type ResponseJobResults = v.InferOutput<typeof ResponseJobResultsSchema>

export const ResponseJobStatusSchema = v.pipe(
  v.pipe(
    v.strictObject({
      percent: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description('The percentage of the job that was completed at the time of the request.'),
      ),
      status: v.pipe(
        v.picklist(['started', 'complete']),
        v.description(
          'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
        ),
      ),
    }),
    v.metadata({ examples: [{ percent: 10, status: 'started' }] }),
  ),
  v.metadata({ ref: 'responseJobStatus' }),
)

export type ResponseJobStatus = v.InferOutput<typeof ResponseJobStatusSchema>

export const ResponseLabelByJsonSchema = v.pipe(
  v.object({
    labels: v.optional(
      v.pipe(v.object({}), v.description('An object containing label key-value pairs.')),
    ),
    resourceId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description(
        'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
      ),
    ),
    resourceType: v.optional(
      v.pipe(
        v.picklist(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        v.description('The resource type, for example "device", "geofence".'),
      ),
    ),
  }),
  v.metadata({ ref: 'responseLabelByJson' }),
)

export type ResponseLabelByJson = v.InferOutput<typeof ResponseLabelByJsonSchema>

export const ResponseLabelsByJsonSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.object({
        labels: v.optional(
          v.pipe(v.object({}), v.description('An object containing label key-value pairs.')),
        ),
        resourceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          ),
        ),
        resourceType: v.optional(
          v.pipe(
            v.picklist(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
            v.description('The resource type, for example "device", "geofence".'),
          ),
        ),
      }),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
  }),
  v.metadata({ ref: 'responseLabelsByJson' }),
)

export type ResponseLabelsByJson = v.InferOutput<typeof ResponseLabelsByJsonSchema>

export const ResponseListDevicesSchema = v.pipe(
  v.intersect([
    v.object({
      count: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
        v.description('The number of items in the response.'),
      ),
      pageToken: v.optional(
        v.pipe(
          v.string(),
          v.description('A token that can be used to retrieve the next page of the response.'),
        ),
      ),
    }),
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              appId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(8)),
                v.description(
                  'Virtual device application ID, only present when the device is virtual',
                ),
              ),
              externalId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'Virtual device external ID, only present when the device is virtual',
                ),
              ),
              shadow: v.pipe(
                v.partial(
                  v.object({
                    desired: v.pipe(
                      v.partial(
                        v.object({
                          payload: v.pipe(
                            v.object({}),
                            v.description(
                              'A free format JSON object.\nThe maximum size is 1000B.\n',
                            ),
                          ),
                          system: v.pipe(
                            v.object({
                              detectOutliers: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'A boolean value that sets outlier detection on or off',
                                  ),
                                ),
                              ),
                              disableTracking: v.optional(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      periods: v.pipe(
                                        v.pipe(
                                          v.array(
                                            v.partial(
                                              v.object({
                                                begin: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(2),
                                                    v.maxValue(4102448400000),
                                                  ),
                                                  v.description(
                                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                                  ),
                                                ),
                                                end: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.integer(),
                                                    v.minValue(2),
                                                    v.maxValue(4102448400000),
                                                  ),
                                                  v.description(
                                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                                  ),
                                                ),
                                              }),
                                            ),
                                          ),
                                          v.minLength(0),
                                          v.maxLength(1),
                                        ),
                                        v.description(
                                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                        ),
                                      ),
                                      position: v.pipe(
                                        v.union([
                                          v.pipe(
                                            v.literal('all'),
                                            v.description(
                                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                            ),
                                          ),
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.picklist([
                                                  'bt',
                                                  'country',
                                                  'gsm',
                                                  'wcdma',
                                                  'tdscdma',
                                                  'lte',
                                                  'cdma',
                                                  'wlan',
                                                  'gps',
                                                ]),
                                                v.description(
                                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                                ),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.pipe(
                                            v.literal(''),
                                            v.description(
                                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                            ),
                                          ),
                                        ]),
                                        v.description('Define position methods to be disabled'),
                                      ),
                                      sensors: v.pipe(
                                        v.union([
                                          v.pipe(
                                            v.literal('all'),
                                            v.description(
                                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                            ),
                                          ),
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.picklist([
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
                                                v.description(
                                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                                ),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.pipe(
                                            v.literal(''),
                                            v.description(
                                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                            ),
                                          ),
                                        ]),
                                        v.description('Define sensors to be disabled'),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                                  ),
                                ),
                              ),
                              lastModifiedGeofenceTimestamp: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(0),
                                  v.maxValue(4102448400000),
                                ),
                                v.description(
                                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                                ),
                              ),
                              rate: v.optional(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      distanceM: v.pipe(
                                        v.pipe(v.number(), v.minValue(0)),
                                        v.description(
                                          'Send an update if the device has moved farther than the specified distance in meters',
                                        ),
                                      ),
                                      sampleMs: v.pipe(
                                        v.pipe(v.number(), v.minValue(0)),
                                        v.description(
                                          'The rate at which to sample signals in milliseconds',
                                        ),
                                      ),
                                      sendMs: v.pipe(
                                        v.pipe(v.number(), v.minValue(0)),
                                        v.description(
                                          'The rate at which to send sample results in milliseconds',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'This can be used to specify the rates at which the device performs certain tasks.',
                                  ),
                                ),
                              ),
                              sensorAlarmConfig: v.optional(
                                v.pipe(
                                  v.object({
                                    alertAccelerationGMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for acceleration in g-forces.',
                                        ),
                                      ),
                                    ),
                                    alertAccelerationGMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for acceleration in g-forces.',
                                        ),
                                      ),
                                    ),
                                    alertBatteryLevelPMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for battery level percentage.',
                                        ),
                                      ),
                                    ),
                                    alertBatteryLevelPMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for battery level percentage.',
                                        ),
                                      ),
                                    ),
                                    alertPressureHpaMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for pressure in hectopascals.',
                                        ),
                                      ),
                                    ),
                                    alertPressureHpaMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for pressure in hectopascals.',
                                        ),
                                      ),
                                    ),
                                    alertRelativeHumidityMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for relative humidity percentage.',
                                        ),
                                      ),
                                    ),
                                    alertRelativeHumidityMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for relative humidity percentage.',
                                        ),
                                      ),
                                    ),
                                    alertTemperatureCMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for temperature in degrees Celsius.',
                                        ),
                                      ),
                                    ),
                                    alertTemperatureCMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for temperature in degrees Celsius.',
                                        ),
                                      ),
                                    ),
                                    alertTiltDegreeMax: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'An upper threshold value for tilt in degrees.',
                                        ),
                                      ),
                                    ),
                                    alertTiltDegreeMin: v.optional(
                                      v.pipe(
                                        v.number(),
                                        v.description(
                                          'A lower threshold value for tilt in degrees.',
                                        ),
                                      ),
                                    ),
                                    isAttachAlertEnabled: v.pipe(
                                      v.optional(v.boolean(), false),
                                      v.description(
                                        'True if attach sensor alert in device is enabled.',
                                      ),
                                    ),
                                    isTamperAlertEnabled: v.pipe(
                                      v.optional(v.boolean(), false),
                                      v.description(
                                        'True if tamper sensor alert in device is enabled.',
                                      ),
                                    ),
                                  }),
                                  v.description('The device sensors alarm configuration.\n'),
                                ),
                              ),
                              sensorLoggingConfigurations: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.strictObject({
                                        samplingFrequency: v.optional(
                                          v.pipe(
                                            v.pipe(v.number(), v.minValue(1)),
                                            v.description(
                                              'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                            ),
                                          ),
                                        ),
                                        type: v.pipe(
                                          v.picklist([
                                            'acceleration',
                                            'pressure',
                                            'temperature',
                                            'humidity',
                                            'gnss',
                                          ]),
                                          v.description(
                                            'Type of single sensor logging configuration',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.minLength(0),
                                    v.maxLength(5),
                                  ),
                                  v.description(
                                    'An array of objects that holds sensor logging configurations',
                                  ),
                                ),
                              ),
                              sensorLoggingEnabled: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description('Flag that sets sensor logging on or off'),
                                ),
                              ),
                              stateVersion: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0)),
                                v.description(
                                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                ),
                              ),
                              syncGeofences: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'A boolean value that sets efficient geofencing on or off',
                                  ),
                                ),
                              ),
                              wlanConfigurations: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.array(
                                      v.strictObject({
                                        password: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(8),
                                              v.maxCodePoints(63),
                                            ),
                                            v.description(
                                              "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                            ),
                                          ),
                                        ),
                                        securityMode: v.pipe(
                                          v.picklist(['none', 'wpa2psk']),
                                          v.description('Selected security mode'),
                                        ),
                                        ssid: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(32),
                                          ),
                                          v.description(
                                            'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                          ),
                                        ),
                                        ssidIsHidden: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description('Flag that informs if SSID is hidden'),
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.minLength(0),
                                    v.maxLength(10),
                                  ),
                                  v.description(
                                    'An array of objects that holds wlan configurations',
                                  ),
                                ),
                              ),
                              wlanConnectivityEnabled: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'A boolean value that sets wlan connectivity on or off',
                                  ),
                                ),
                              ),
                            }),
                            v.description('Contains device configuration settings.\n'),
                          ),
                          timestamp: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(2),
                              v.maxValue(4102448400000),
                            ),
                            v.description(
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description('The desired shadow of the device.\n'),
                    ),
                    reported: v.pipe(
                      v.partial(
                        v.object({
                          payload: v.pipe(
                            v.object({}),
                            v.description(
                              'A free format JSON object.\nThe maximum size is 1000B.\n',
                            ),
                          ),
                          position: v.pipe(
                            v.object({
                              accuracy: v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description(
                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                ),
                              ),
                              alt: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                  ),
                                ),
                              ),
                              altaccuracy: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.minValue(0)),
                                  v.description(
                                    "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                  ),
                                ),
                              ),
                              confidence: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                                  v.description(
                                    'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                  ),
                                ),
                              ),
                              floor: v.optional(
                                v.pipe(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('The building id')),
                                    level: v.pipe(
                                      v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                      v.description('The floor in the building in integer format'),
                                    ),
                                    name: v.pipe(v.string(), v.description('The building name')),
                                  }),
                                  v.description('The building where the measurements were taken'),
                                ),
                              ),
                              heading: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                                  v.description(
                                    'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                  ),
                                ),
                              ),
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
                              satellitecount: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                                  v.description(
                                    "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                  ),
                                ),
                              ),
                              speed: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                                  v.description(
                                    'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                  ),
                                ),
                              ),
                              timestamp: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(2),
                                    v.maxValue(4102448400000),
                                  ),
                                  v.description('Timestamp of the position'),
                                ),
                              ),
                              type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                  ),
                                ),
                              ),
                              wlancount: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                                  v.description(
                                    "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                  ),
                                ),
                              ),
                            }),
                            v.description('The device location'),
                          ),
                          system: v.pipe(
                            v.partial(
                              v.object({
                                client: v.pipe(
                                  v.partial(
                                    v.object({
                                      accelerometerSensorRange: v.pipe(
                                        v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(-1000),
                                              v.maxValue(1000),
                                            ),
                                          ),
                                          v.maxLength(5),
                                        ),
                                        v.description(
                                          'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                        ),
                                      ),
                                      diagnosticscode: v.pipe(
                                        v.number(),
                                        v.description('Device diagnostics code.'),
                                      ),
                                      diskquota: v.pipe(
                                        v.pipe(v.number(), v.minValue(0)),
                                        v.description('Available disk quota in kilobytes.'),
                                      ),
                                      firmware: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.minCodePoints(1),
                                          v.maxCodePoints(150),
                                        ),
                                        v.description('Device firmware version information'),
                                      ),
                                      hasAccelerometerSensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to measure acceleration.',
                                        ),
                                      ),
                                      hasAttachSensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                        ),
                                      ),
                                      hasHumiditySensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to measure humidity.',
                                        ),
                                      ),
                                      hasNoBattery: v.pipe(
                                        v.boolean(),
                                        v.description('False if a device has a battery.'),
                                      ),
                                      hasPressureSensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to measure pressure.',
                                        ),
                                      ),
                                      hasTamperSensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to detect if device is disassembled.',
                                        ),
                                      ),
                                      hasTemperatureSensor: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'True if a device has a sensor to measure temperature.',
                                        ),
                                      ),
                                      homenetwork: v.pipe(
                                        v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.partial(
                                                v.object({
                                                  mcc: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(200),
                                                      v.maxValue(999),
                                                    ),
                                                    v.description('Mobile Country Code'),
                                                  ),
                                                  mnc: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(999),
                                                    ),
                                                    v.description('Mobile Network Code'),
                                                  ),
                                                  nid: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(65535),
                                                    ),
                                                    v.description('Network Id, NID'),
                                                  ),
                                                  sid: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(1),
                                                      v.maxValue(32767),
                                                    ),
                                                    v.description('System Id, SID'),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                              ),
                                            ),
                                          ),
                                          v.maxLength(2),
                                        ),
                                        v.description(
                                          'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                        ),
                                      ),
                                      manufacturer: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                        v.description('Manufacturer of the device (hardware)'),
                                      ),
                                      model: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                        v.description('Model of the device (hardware)'),
                                      ),
                                      modules: v.pipe(
                                        v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.partial(
                                                v.object({
                                                  firmwareVersion: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(3),
                                                      v.maxCodePoints(60),
                                                    ),
                                                    v.description('Installed firmware version'),
                                                  ),
                                                  manufacturer: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(2),
                                                      v.maxCodePoints(50),
                                                    ),
                                                    v.description('Manufacturer name'),
                                                  ),
                                                  model: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(50),
                                                    ),
                                                    v.description('Model or chip name'),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'Software information of an updateable chip.',
                                              ),
                                            ),
                                          ),
                                          v.maxLength(10),
                                        ),
                                        v.description(
                                          'Software information of all updateable chips.',
                                        ),
                                      ),
                                      name: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                        v.description(
                                          'Name of the client software accessing the HERE API',
                                        ),
                                      ),
                                      platform: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                        v.description(
                                          'Software platform information of the device, for example operating system name and version.',
                                        ),
                                      ),
                                      version: v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                        v.description(
                                          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Information about the client device.\n'),
                                  v.metadata({
                                    examples: [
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
                                computed: v.pipe(
                                  v.partial(
                                    v.object({
                                      lastMovedTimestamp: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                        ),
                                      ),
                                      moving: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                        ),
                                      ),
                                      online: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                        ),
                                      ),
                                      outlier: v.pipe(
                                        v.object({
                                          correctedPosition: v.optional(
                                            v.pipe(
                                              v.object({
                                                accuracy: v.pipe(
                                                  v.pipe(v.number(), v.minValue(0)),
                                                  v.description(
                                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                                  ),
                                                ),
                                                lat: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-90),
                                                    v.maxValue(90),
                                                  ),
                                                  v.description(
                                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                  ),
                                                ),
                                                lng: v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-180),
                                                    v.maxValue(180),
                                                  ),
                                                  v.description(
                                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                  ),
                                                ),
                                                timestamp: v.optional(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(2),
                                                      v.maxValue(4102448400000),
                                                    ),
                                                    v.description(
                                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'HERE Tracking estimate of more correct position.',
                                              ),
                                            ),
                                          ),
                                          reason: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Reason why position was considered to be an outlier.',
                                            ),
                                          ),
                                        }),
                                        v.description(
                                          'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Values computed by HERE Tracking based on other data available.',
                                  ),
                                ),
                                iccid: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                                  v.description(
                                    'SIM card integrated circuit card identifier (ICCID)',
                                  ),
                                ),
                                imsi: v.pipe(
                                  v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                                  v.description("The IMSI of the device's SIM card.\n"),
                                  v.metadata({ examples: ['123456789012345'] }),
                                ),
                                mode: v.pipe(
                                  v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                                  v.description(
                                    "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                  ),
                                ),
                                phoneNumber: v.pipe(
                                  v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                                  v.description(
                                    'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                  ),
                                  v.metadata({ examples: ['+491234567890'] }),
                                ),
                                reportedSensorData: v.pipe(
                                  v.partial(
                                    v.object({
                                      accelerationG: v.pipe(
                                        v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                                        v.description('A g-force value of acceleration.'),
                                      ),
                                      batteryIsCharging: v.pipe(
                                        v.boolean(),
                                        v.description('True if device battery is charging.'),
                                      ),
                                      batteryLevel: v.pipe(
                                        v.pipe(
                                          v.number(),
                                          v.integer(),
                                          v.minValue(0),
                                          v.maxValue(100),
                                        ),
                                        v.description('A value of percentage battery level.'),
                                      ),
                                      deviceIsAttached: v.pipe(
                                        v.boolean(),
                                        v.description('True if device is attached to an object.'),
                                      ),
                                      deviceIsStationary: v.pipe(
                                        v.boolean(),
                                        v.description("True if device hasn't detected movement."),
                                      ),
                                      deviceIsTampered: v.pipe(
                                        v.boolean(),
                                        v.description('True if device is tampered.'),
                                      ),
                                      pressureHpa: v.pipe(
                                        v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                                        v.description('A value of pressure in hectopascal.'),
                                      ),
                                      relativeHumidity: v.pipe(
                                        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                                        v.description('A value of relative humidity in percent.'),
                                      ),
                                      temperatureC: v.pipe(
                                        v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                                        v.description('A value of temperature in celcius.'),
                                      ),
                                      tiltDegree: v.pipe(
                                        v.number(),
                                        v.description('A value of tilt in degrees.'),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'The last known device sensor data reported by the device.\n',
                                  ),
                                ),
                                stateVersion: v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                                  v.description(
                                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                            ),
                          ),
                          timestamp: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(2),
                              v.maxValue(4102448400000),
                            ),
                            v.description(
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                      ),
                    ),
                  }),
                ),
                v.description('The data that Shadows persists for each device.\n'),
              ),
              trackingId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'responseListDevices' }),
)

export type ResponseListDevices = v.InferOutput<typeof ResponseListDevicesSchema>

export const ResponseLocationBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      address: v.optional(
        v.pipe(
          v.partial(
            v.object({
              city: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('City')),
              country: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('Country')),
              postalCode: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(10)),
                v.description('Postal code'),
              ),
              state: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('State')),
              street: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(100)),
                v.description('Street address'),
              ),
            }),
          ),
          v.description('Location address.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the location.'),
        ),
      ),
      externalLocationId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('External location id in external cloud'),
        ),
      ),
      geofenceId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
          ),
        ),
      ),
      location: v.optional(
        v.pipe(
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
          v.description('Location coordinates.'),
        ),
      ),
      locationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Location ID'),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the location.')),
      ),
    }),
    v.description('Location object body.'),
    v.metadata({
      examples: [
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
  v.metadata({ ref: 'responseLocationBody' }),
)

export type ResponseLocationBody = v.InferOutput<typeof ResponseLocationBodySchema>

export const ResponseLoginSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessToken: v.string(),
        expiresIn: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
          ),
        ),
        realm: v.pipe(v.string(), v.description('Current realm ID')),
        refreshToken: v.string(),
        tokenType: v.pipe(v.string(), v.description('The token type is bearer')),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('The HERE Account ID of a user.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
          expiresIn: 86400,
          realm: 'here',
          refreshToken: '5qlkthf8mgl5lsrn8br5vdisco',
          userId: 'HERE-12345678-9abc-4def-0123-456789abcdef',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'responseLogin' }),
)

export type ResponseLogin = v.InferOutput<typeof ResponseLoginSchema>

export const ResponseProjectFeaturesSchema = v.pipe(
  v.strictObject({
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description('Project specific data that can be set by a project admin'),
      ),
    ),
    indoorPositioning: v.pipe(
      v.boolean(),
      v.description('Flag telling if indoor positioning is enabled for the project.'),
    ),
    licenseStatus: v.pipe(
      v.object({
        expired: v.pipe(v.boolean(), v.description('True if a license has expired.')),
        expiryDate: v.optional(v.pipe(v.string(), v.description('A license expiration date.'))),
      }),
      v.description('License status of the project'),
    ),
    licenseType: v.pipe(v.string(), v.description('License type of the project')),
  }),
  v.metadata({ ref: 'responseProjectFeatures' }),
)

export type ResponseProjectFeatures = v.InferOutput<typeof ResponseProjectFeaturesSchema>

export const ResponseRegistrationsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ count: v.number(), data: v.array(v.string()) })),
    v.metadata({ examples: [{ count: 1, data: ['webhook'] }] }),
  ),
  v.metadata({ ref: 'responseRegistrations' }),
)

export type ResponseRegistrations = v.InferOutput<typeof ResponseRegistrationsSchema>

export const ResponseRegistrationsV3Schema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
          v.description('The number of items in the response.'),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token that can be used to retrieve the next page of the response.'),
          ),
        ),
      }),
      v.partial(
        v.object({
          data: v.array(
            v.union([
              v.object({
                channelId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('channel ID\n'),
                ),
                channelType: v.literal('webhook'),
                eventSource: v.optional(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('The event source rule type.\n'),
                  ),
                ),
                eventType: v.optional(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description(
                      'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                    ),
                  ),
                ),
                initialState: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                    ),
                  ),
                ),
                ruleId: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'A URL for webhook notifications capable of receiving POST requests.\n',
                  ),
                ),
              }),
              v.object({
                channelId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('channel ID\n'),
                ),
                channelType: v.literal('email'),
                emailBounce: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
                    ),
                  ),
                ),
                eventSource: v.optional(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('The event source rule type.\n'),
                  ),
                ),
                eventType: v.optional(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description(
                      'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                    ),
                  ),
                ),
                initialState: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                    ),
                  ),
                ),
                ruleId: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                userId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('User Id.\n'),
                ),
              }),
              v.object({
                channelId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('channel ID\n'),
                ),
                channelType: v.literal('browserPull'),
                eventSource: v.optional(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('The event source rule type.\n'),
                  ),
                ),
                eventType: v.optional(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description(
                      'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                    ),
                  ),
                ),
                initialState: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                    ),
                  ),
                ),
                ruleId: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                userId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('User Id.\n'),
                ),
              }),
            ]),
          ),
        }),
      ),
    ]),
    v.description(
      'Response body contains an array of notification registration objects, count indicating the number of registrations,\nand pageToken if available. If no registrations are found, an object with empty data array is returned.\n',
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'responseRegistrationsV3' }),
)

export type ResponseRegistrationsV3 = v.InferOutput<typeof ResponseRegistrationsV3Schema>

export const ResponseRelevantShipmentsSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.array(
        v.partial(
          v.strictObject({
            currentSegmentCalculatedEta: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            currentSegmentCalculatedEtd: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            currentSegmentId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ),
              v.description('Segment ID'),
            ),
            currentSegmentProvidedEta: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            currentSegmentProvidedEtd: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            currentSegmentStartedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            currentSegmentStatus: v.pipe(
              v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
              v.description('Status of the segment'),
            ),
            shipmentId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ),
              v.description('Shipment ID'),
            ),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'responseRelevantShipments' }),
)

export type ResponseRelevantShipments = v.InferOutput<typeof ResponseRelevantShipmentsSchema>

export const ResponseReportsByJsonSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.union([
        v.object({
          timestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Timestamp of the beginning of the interval\n'),
          ),
          value: v.pipe(
            v.number(),
            v.description(
              'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
            ),
          ),
        }),
        v.object({
          trackingId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Tracking ID on which the `value` is calculated\n'),
          ),
          value: v.pipe(
            v.number(),
            v.description(
              'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
            ),
          ),
        }),
        v.object({
          geofenceId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID on which the `value` is calculated\n'),
          ),
          value: v.pipe(
            v.number(),
            v.description(
              'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
            ),
          ),
        }),
        v.object({
          timestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Timestamp of the beginning of the event\n'),
          ),
          trackingId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
          value: v.pipe(v.number(), v.description('Duration of the event in seconds')),
        }),
      ]),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
    status: v.pipe(
      v.picklist(['pending', 'started', 'completed', 'failed']),
      v.description(
        "Status of the report creation. \nWhen the status is `pending` or `started`, re-check the status later again. \nThe actual reports can be queried only when the report creation status is 'completed'.\n",
      ),
    ),
  }),
  v.metadata({ ref: 'responseReportsByJson' }),
)

export type ResponseReportsByJson = v.InferOutput<typeof ResponseReportsByJsonSchema>

export const ResponseResourcesSchema = v.pipe(
  v.pipe(
    v.strictObject({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of items returned in the response'),
      ),
      items: v.pipe(
        v.array(
          v.pipe(v.object({ resourceId: v.string() }), v.description('matching resource id')),
        ),
        v.description('Array of matching resource ids'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of items as specified in request'),
      ),
      nextPageToken: v.optional(v.pipe(v.string(), v.description('token to fetch the next page'))),
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('total number of items at the moment when the first page was requested'),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'responseResources' }),
)

export type ResponseResources = v.InferOutput<typeof ResponseResourcesSchema>

export const ResponseRetrieveBatchSchema = v.pipe(
  v.pipe(
    v.array(
      v.partial(
        v.object({
          appId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(8)),
            v.description('Virtual device application ID, only present when the device is virtual'),
          ),
          body: v.pipe(
            v.partial(
              v.object({
                desired: v.pipe(
                  v.partial(
                    v.object({
                      payload: v.pipe(
                        v.object({}),
                        v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                      ),
                      system: v.pipe(
                        v.object({
                          detectOutliers: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'A boolean value that sets outlier detection on or off',
                              ),
                            ),
                          ),
                          disableTracking: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  periods: v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.partial(
                                          v.object({
                                            begin: v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(2),
                                                v.maxValue(4102448400000),
                                              ),
                                              v.description(
                                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                              ),
                                            ),
                                            end: v.pipe(
                                              v.pipe(
                                                v.number(),
                                                v.integer(),
                                                v.minValue(2),
                                                v.maxValue(4102448400000),
                                              ),
                                              v.description(
                                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                              ),
                                            ),
                                          }),
                                        ),
                                      ),
                                      v.minLength(0),
                                      v.maxLength(1),
                                    ),
                                    v.description(
                                      'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                    ),
                                  ),
                                  position: v.pipe(
                                    v.union([
                                      v.pipe(
                                        v.literal('all'),
                                        v.description(
                                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                        ),
                                      ),
                                      v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.picklist([
                                              'bt',
                                              'country',
                                              'gsm',
                                              'wcdma',
                                              'tdscdma',
                                              'lte',
                                              'cdma',
                                              'wlan',
                                              'gps',
                                            ]),
                                            v.description(
                                              'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                            ),
                                          ),
                                        ),
                                        v.minLength(1),
                                      ),
                                      v.pipe(
                                        v.literal(''),
                                        v.description(
                                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                        ),
                                      ),
                                    ]),
                                    v.description('Define position methods to be disabled'),
                                  ),
                                  sensors: v.pipe(
                                    v.union([
                                      v.pipe(
                                        v.literal('all'),
                                        v.description(
                                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                        ),
                                      ),
                                      v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.picklist([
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
                                            v.description(
                                              'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                            ),
                                          ),
                                        ),
                                        v.minLength(1),
                                      ),
                                      v.pipe(
                                        v.literal(''),
                                        v.description(
                                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                        ),
                                      ),
                                    ]),
                                    v.description('Define sensors to be disabled'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                              ),
                            ),
                          ),
                          lastModifiedGeofenceTimestamp: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(0),
                              v.maxValue(4102448400000),
                            ),
                            v.description(
                              "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                            ),
                          ),
                          rate: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  distanceM: v.pipe(
                                    v.pipe(v.number(), v.minValue(0)),
                                    v.description(
                                      'Send an update if the device has moved farther than the specified distance in meters',
                                    ),
                                  ),
                                  sampleMs: v.pipe(
                                    v.pipe(v.number(), v.minValue(0)),
                                    v.description(
                                      'The rate at which to sample signals in milliseconds',
                                    ),
                                  ),
                                  sendMs: v.pipe(
                                    v.pipe(v.number(), v.minValue(0)),
                                    v.description(
                                      'The rate at which to send sample results in milliseconds',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'This can be used to specify the rates at which the device performs certain tasks.',
                              ),
                            ),
                          ),
                          sensorAlarmConfig: v.optional(
                            v.pipe(
                              v.object({
                                alertAccelerationGMax: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'An upper threshold value for acceleration in g-forces.',
                                    ),
                                  ),
                                ),
                                alertAccelerationGMin: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'A lower threshold value for acceleration in g-forces.',
                                    ),
                                  ),
                                ),
                                alertBatteryLevelPMax: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'An upper threshold value for battery level percentage.',
                                    ),
                                  ),
                                ),
                                alertBatteryLevelPMin: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'A lower threshold value for battery level percentage.',
                                    ),
                                  ),
                                ),
                                alertPressureHpaMax: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'An upper threshold value for pressure in hectopascals.',
                                    ),
                                  ),
                                ),
                                alertPressureHpaMin: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'A lower threshold value for pressure in hectopascals.',
                                    ),
                                  ),
                                ),
                                alertRelativeHumidityMax: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'An upper threshold value for relative humidity percentage.',
                                    ),
                                  ),
                                ),
                                alertRelativeHumidityMin: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'A lower threshold value for relative humidity percentage.',
                                    ),
                                  ),
                                ),
                                alertTemperatureCMax: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'An upper threshold value for temperature in degrees Celsius.',
                                    ),
                                  ),
                                ),
                                alertTemperatureCMin: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description(
                                      'A lower threshold value for temperature in degrees Celsius.',
                                    ),
                                  ),
                                ),
                                alertTiltDegreeMax: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description('An upper threshold value for tilt in degrees.'),
                                  ),
                                ),
                                alertTiltDegreeMin: v.optional(
                                  v.pipe(
                                    v.number(),
                                    v.description('A lower threshold value for tilt in degrees.'),
                                  ),
                                ),
                                isAttachAlertEnabled: v.pipe(
                                  v.optional(v.boolean(), false),
                                  v.description(
                                    'True if attach sensor alert in device is enabled.',
                                  ),
                                ),
                                isTamperAlertEnabled: v.pipe(
                                  v.optional(v.boolean(), false),
                                  v.description(
                                    'True if tamper sensor alert in device is enabled.',
                                  ),
                                ),
                              }),
                              v.description('The device sensors alarm configuration.\n'),
                            ),
                          ),
                          sensorLoggingConfigurations: v.optional(
                            v.pipe(
                              v.pipe(
                                v.array(
                                  v.strictObject({
                                    samplingFrequency: v.optional(
                                      v.pipe(
                                        v.pipe(v.number(), v.minValue(1)),
                                        v.description(
                                          'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                        ),
                                      ),
                                    ),
                                    type: v.pipe(
                                      v.picklist([
                                        'acceleration',
                                        'pressure',
                                        'temperature',
                                        'humidity',
                                        'gnss',
                                      ]),
                                      v.description('Type of single sensor logging configuration'),
                                    ),
                                  }),
                                ),
                                v.minLength(0),
                                v.maxLength(5),
                              ),
                              v.description(
                                'An array of objects that holds sensor logging configurations',
                              ),
                            ),
                          ),
                          sensorLoggingEnabled: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description('Flag that sets sensor logging on or off'),
                            ),
                          ),
                          stateVersion: v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0)),
                            v.description(
                              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                            ),
                          ),
                          syncGeofences: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'A boolean value that sets efficient geofencing on or off',
                              ),
                            ),
                          ),
                          wlanConfigurations: v.optional(
                            v.pipe(
                              v.pipe(
                                v.array(
                                  v.strictObject({
                                    password: v.optional(
                                      v.pipe(
                                        v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                                        v.description(
                                          "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                        ),
                                      ),
                                    ),
                                    securityMode: v.pipe(
                                      v.picklist(['none', 'wpa2psk']),
                                      v.description('Selected security mode'),
                                    ),
                                    ssid: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                                      v.description(
                                        'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                      ),
                                    ),
                                    ssidIsHidden: v.optional(
                                      v.pipe(
                                        v.boolean(),
                                        v.description('Flag that informs if SSID is hidden'),
                                      ),
                                    ),
                                  }),
                                ),
                                v.minLength(0),
                                v.maxLength(10),
                              ),
                              v.description('An array of objects that holds wlan configurations'),
                            ),
                          ),
                          wlanConnectivityEnabled: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'A boolean value that sets wlan connectivity on or off',
                              ),
                            ),
                          ),
                        }),
                        v.description('Contains device configuration settings.\n'),
                      ),
                      timestamp: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                        v.description(
                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description('The desired shadow of the device.\n'),
                ),
                reported: v.pipe(
                  v.partial(
                    v.object({
                      payload: v.pipe(
                        v.object({}),
                        v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                      ),
                      position: v.pipe(
                        v.object({
                          accuracy: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description(
                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                            ),
                          ),
                          alt: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                              ),
                            ),
                          ),
                          altaccuracy: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.minValue(0)),
                              v.description(
                                "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                              ),
                            ),
                          ),
                          confidence: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                              v.description(
                                'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                              ),
                            ),
                          ),
                          floor: v.optional(
                            v.pipe(
                              v.object({
                                id: v.pipe(v.string(), v.description('The building id')),
                                level: v.pipe(
                                  v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                  v.description('The floor in the building in integer format'),
                                ),
                                name: v.pipe(v.string(), v.description('The building name')),
                              }),
                              v.description('The building where the measurements were taken'),
                            ),
                          ),
                          heading: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                              v.description(
                                'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                              ),
                            ),
                          ),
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
                          satellitecount: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                              v.description(
                                "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                              ),
                            ),
                          ),
                          speed: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(0)),
                              v.description(
                                'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                              ),
                            ),
                          ),
                          timestamp: v.optional(
                            v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(2),
                                v.maxValue(4102448400000),
                              ),
                              v.description('Timestamp of the position'),
                            ),
                          ),
                          type: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                              ),
                            ),
                          ),
                          wlancount: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                              v.description(
                                "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                              ),
                            ),
                          ),
                        }),
                        v.description('The device location'),
                      ),
                      system: v.pipe(
                        v.partial(
                          v.object({
                            client: v.pipe(
                              v.partial(
                                v.object({
                                  accelerometerSensorRange: v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.number(),
                                          v.integer(),
                                          v.minValue(-1000),
                                          v.maxValue(1000),
                                        ),
                                      ),
                                      v.maxLength(5),
                                    ),
                                    v.description(
                                      'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                    ),
                                  ),
                                  diagnosticscode: v.pipe(
                                    v.number(),
                                    v.description('Device diagnostics code.'),
                                  ),
                                  diskquota: v.pipe(
                                    v.pipe(v.number(), v.minValue(0)),
                                    v.description('Available disk quota in kilobytes.'),
                                  ),
                                  firmware: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                                    v.description('Device firmware version information'),
                                  ),
                                  hasAccelerometerSensor: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'True if a device has a sensor to measure acceleration.',
                                    ),
                                  ),
                                  hasAttachSensor: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                    ),
                                  ),
                                  hasHumiditySensor: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'True if a device has a sensor to measure humidity.',
                                    ),
                                  ),
                                  hasNoBattery: v.pipe(
                                    v.boolean(),
                                    v.description('False if a device has a battery.'),
                                  ),
                                  hasPressureSensor: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'True if a device has a sensor to measure pressure.',
                                    ),
                                  ),
                                  hasTamperSensor: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'True if a device has a sensor to detect if device is disassembled.',
                                    ),
                                  ),
                                  hasTemperatureSensor: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'True if a device has a sensor to measure temperature.',
                                    ),
                                  ),
                                  homenetwork: v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              mcc: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(200),
                                                  v.maxValue(999),
                                                ),
                                                v.description('Mobile Country Code'),
                                              ),
                                              mnc: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(999),
                                                ),
                                                v.description('Mobile Network Code'),
                                              ),
                                              nid: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(65535),
                                                ),
                                                v.description('Network Id, NID'),
                                              ),
                                              sid: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(1),
                                                  v.maxValue(32767),
                                                ),
                                                v.description('System Id, SID'),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                          ),
                                        ),
                                      ),
                                      v.maxLength(2),
                                    ),
                                    v.description(
                                      'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                    ),
                                  ),
                                  manufacturer: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                    v.description('Manufacturer of the device (hardware)'),
                                  ),
                                  model: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                    v.description('Model of the device (hardware)'),
                                  ),
                                  modules: v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              firmwareVersion: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(3),
                                                  v.maxCodePoints(60),
                                                ),
                                                v.description('Installed firmware version'),
                                              ),
                                              manufacturer: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(2),
                                                  v.maxCodePoints(50),
                                                ),
                                                v.description('Manufacturer name'),
                                              ),
                                              model: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(50),
                                                ),
                                                v.description('Model or chip name'),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'Software information of an updateable chip.',
                                          ),
                                        ),
                                      ),
                                      v.maxLength(10),
                                    ),
                                    v.description('Software information of all updateable chips.'),
                                  ),
                                  name: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                    v.description(
                                      'Name of the client software accessing the HERE API',
                                    ),
                                  ),
                                  platform: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                    v.description(
                                      'Software platform information of the device, for example operating system name and version.',
                                    ),
                                  ),
                                  version: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                    v.description(
                                      'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Information about the client device.\n'),
                              v.metadata({
                                examples: [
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
                            computed: v.pipe(
                              v.partial(
                                v.object({
                                  lastMovedTimestamp: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                    ),
                                  ),
                                  moving: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                    ),
                                  ),
                                  online: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                    ),
                                  ),
                                  outlier: v.pipe(
                                    v.object({
                                      correctedPosition: v.optional(
                                        v.pipe(
                                          v.object({
                                            accuracy: v.pipe(
                                              v.pipe(v.number(), v.minValue(0)),
                                              v.description(
                                                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                              ),
                                            ),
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
                                            timestamp: v.optional(
                                              v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(2),
                                                  v.maxValue(4102448400000),
                                                ),
                                                v.description(
                                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                                ),
                                              ),
                                            ),
                                          }),
                                          v.description(
                                            'HERE Tracking estimate of more correct position.',
                                          ),
                                        ),
                                      ),
                                      reason: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Reason why position was considered to be an outlier.',
                                        ),
                                      ),
                                    }),
                                    v.description(
                                      'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Values computed by HERE Tracking based on other data available.',
                              ),
                            ),
                            iccid: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                              v.description('SIM card integrated circuit card identifier (ICCID)'),
                            ),
                            imsi: v.pipe(
                              v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                              v.description("The IMSI of the device's SIM card.\n"),
                              v.metadata({ examples: ['123456789012345'] }),
                            ),
                            mode: v.pipe(
                              v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                              v.description(
                                "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                              ),
                            ),
                            phoneNumber: v.pipe(
                              v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                              v.description(
                                'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                              ),
                              v.metadata({ examples: ['+491234567890'] }),
                            ),
                            reportedSensorData: v.pipe(
                              v.partial(
                                v.object({
                                  accelerationG: v.pipe(
                                    v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                                    v.description('A g-force value of acceleration.'),
                                  ),
                                  batteryIsCharging: v.pipe(
                                    v.boolean(),
                                    v.description('True if device battery is charging.'),
                                  ),
                                  batteryLevel: v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                                    v.description('A value of percentage battery level.'),
                                  ),
                                  deviceIsAttached: v.pipe(
                                    v.boolean(),
                                    v.description('True if device is attached to an object.'),
                                  ),
                                  deviceIsStationary: v.pipe(
                                    v.boolean(),
                                    v.description("True if device hasn't detected movement."),
                                  ),
                                  deviceIsTampered: v.pipe(
                                    v.boolean(),
                                    v.description('True if device is tampered.'),
                                  ),
                                  pressureHpa: v.pipe(
                                    v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                                    v.description('A value of pressure in hectopascal.'),
                                  ),
                                  relativeHumidity: v.pipe(
                                    v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                                    v.description('A value of relative humidity in percent.'),
                                  ),
                                  temperatureC: v.pipe(
                                    v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                                    v.description('A value of temperature in celcius.'),
                                  ),
                                  tiltDegree: v.pipe(
                                    v.number(),
                                    v.description('A value of tilt in degrees.'),
                                  ),
                                }),
                              ),
                              v.description(
                                'The last known device sensor data reported by the device.\n',
                              ),
                            ),
                            stateVersion: v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(0)),
                              v.description(
                                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                        ),
                      ),
                      timestamp: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                        v.description(
                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                  ),
                ),
              }),
            ),
            v.description('The data that Shadows persists for each device.\n'),
          ),
          externalId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Virtual device external ID, only present when the device is virtual'),
          ),
          statusCode: v.pipe(v.number(), v.integer()),
          trackingId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        }),
      ),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'responseRetrieveBatch' }),
)

export type ResponseRetrieveBatch = v.InferOutput<typeof ResponseRetrieveBatchSchema>

export const ResponseRuleByJsonSchema = v.pipe(
  v.object({
    rule: v.union([
      v.strictObject({
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
        ),
        threshold: v.pipe(
          v.strictObject({
            durationS: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('Duration in seconds'),
            ),
          }),
          v.description(
            'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
          ),
        ),
        type: v.pipe(v.literal('utilization'), v.description('The rule type')),
      }),
      v.strictObject({
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
        ),
        threshold: v.pipe(
          v.strictObject({
            durationS: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('Duration in seconds'),
            ),
          }),
          v.description(
            'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
          ),
        ),
        type: v.pipe(v.literal('detention'), v.description('The rule type')),
      }),
      v.strictObject({
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
        ),
        threshold: v.pipe(
          v.strictObject({
            durationS: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('Duration in seconds'),
            ),
          }),
          v.description(
            'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
          ),
        ),
        type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
      }),
      v.strictObject({
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
        ),
        geofenceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Geofence ID'),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
        ),
        threshold: v.partial(
          v.strictObject({
            maxVolume: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('A maximum volume of stock'),
            ),
            minVolume: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('A minimum volume of stock'),
            ),
          }),
        ),
        type: v.pipe(v.literal('stock'), v.description('The rule type')),
      }),
      v.strictObject({
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
        ),
        type: v.pipe(v.literal('online'), v.description('The rule type')),
      }),
      v.strictObject({
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
        ),
        threshold: v.partial(
          v.strictObject({
            after: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description(
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              ),
            ),
            before: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description(
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              ),
            ),
          }),
        ),
        type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
      }),
    ]),
    ruleId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Must be a valid UUIDv4.\n'),
    ),
  }),
  v.metadata({ ref: 'responseRuleByJson' }),
)

export type ResponseRuleByJson = v.InferOutput<typeof ResponseRuleByJsonSchema>

export const ResponseRulesByJsonSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.description('Number of items returned in the response'),
    ),
    items: v.array(
      v.object({
        rule: v.union([
          v.strictObject({
            description: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
            ),
            threshold: v.pipe(
              v.strictObject({
                durationS: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                  v.description('Duration in seconds'),
                ),
              }),
              v.description(
                'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
              ),
            ),
            type: v.pipe(v.literal('utilization'), v.description('The rule type')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
            ),
            threshold: v.pipe(
              v.strictObject({
                durationS: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                  v.description('Duration in seconds'),
                ),
              }),
              v.description(
                'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
              ),
            ),
            type: v.pipe(v.literal('detention'), v.description('The rule type')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
            ),
            threshold: v.pipe(
              v.strictObject({
                durationS: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                  v.description('Duration in seconds'),
                ),
              }),
              v.description(
                'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
              ),
            ),
            type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
            ),
            geofenceId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Geofence ID'),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
            ),
            threshold: v.partial(
              v.strictObject({
                maxVolume: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description('A maximum volume of stock'),
                ),
                minVolume: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description('A minimum volume of stock'),
                ),
              }),
            ),
            type: v.pipe(v.literal('stock'), v.description('The rule type')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
            ),
            type: v.pipe(v.literal('online'), v.description('The rule type')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
            ),
            threshold: v.partial(
              v.strictObject({
                after: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                  v.description(
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                  ),
                ),
                before: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                  v.description(
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                  ),
                ),
              }),
            ),
            type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
          }),
        ]),
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.description('Maximum number of items as specified in request'),
    ),
    nextPageToken: v.optional(
      v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    ),
  }),
  v.metadata({ ref: 'responseRulesByJson' }),
)

export type ResponseRulesByJson = v.InferOutput<typeof ResponseRulesByJsonSchema>

export const ResponseSegmentBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        calculatedEta: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Calculated  ETA for the segment'),
        ),
        calculatedEtd: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Calculated ETD for the segment'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when this segment created'),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the segment'),
        ),
        destination: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Destination location of this segment'),
        ),
        endedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when this segment ended'),
        ),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the segment')),
        origin: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Origin location of this segment'),
        ),
        providedEta: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('User provided ETA for the segment'),
        ),
        providedEtd: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('User provided ETD for the segment'),
        ),
        segmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Segment ID'),
        ),
        startedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when this segment started'),
        ),
        status: v.pipe(
          v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
          v.description('Status of the segment'),
        ),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        transportMode: v.pipe(
          v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
          v.description('Transport mode of the segment'),
        ),
      }),
    ),
    v.description('Segment details'),
    v.metadata({
      examples: [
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
  ),
  v.metadata({ ref: 'responseSegmentBody' }),
)

export type ResponseSegmentBody = v.InferOutput<typeof ResponseSegmentBodySchema>

export const ResponseSegmentPlanBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the segment'),
        ),
        destination: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Destination location of this segment'),
        ),
        durationS: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Segment duration in seconds.'),
        ),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the segment')),
        origin: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Origin location of this segment'),
        ),
        segmentPlanId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Segment plan ID'),
        ),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
        transportMode: v.pipe(
          v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
          v.description('Transport mode of the segment'),
        ),
      }),
    ),
    v.description('Segment plan details'),
    v.metadata({
      examples: [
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
  ),
  v.metadata({ ref: 'responseSegmentPlanBody' }),
)

export type ResponseSegmentPlanBody = v.InferOutput<typeof ResponseSegmentPlanBodySchema>

export const ResponseSegmentsWithShipmentIdSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Number of items returned in the response'),
      ),
      items: v.array(
        v.pipe(
          v.partial(
            v.object({
              calculatedEta: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Calculated  ETA for the segment'),
              ),
              calculatedEtd: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Calculated ETD for the segment'),
              ),
              createdAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp indicating when this segment created'),
              ),
              description: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Description of the segment'),
              ),
              destination: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ),
                v.description('Destination location of this segment'),
              ),
              endedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp indicating when this segment ended'),
              ),
              name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('Name of the segment'),
              ),
              origin: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ),
                v.description('Origin location of this segment'),
              ),
              providedEta: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('User provided ETA for the segment'),
              ),
              providedEtd: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('User provided ETD for the segment'),
              ),
              segmentId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ),
                v.description('Segment ID'),
              ),
              shipmentId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ),
                v.description('Shipment ID'),
              ),
              startedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp indicating when this segment started'),
              ),
              status: v.pipe(
                v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
                v.description('Status of the segment'),
              ),
              trackingId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                ),
              ),
              transportMode: v.pipe(
                v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                v.description('Transport mode of the segment'),
              ),
            }),
          ),
          v.description('Segment details with shipmentId'),
        ),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('Maximum number of items as specified in request'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
    }),
  ),
  v.metadata({ ref: 'responseSegmentsWithShipmentId' }),
)

export type ResponseSegmentsWithShipmentId = v.InferOutput<
  typeof ResponseSegmentsWithShipmentIdSchema
>

export const ResponseSensorRuleByJsonSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(v.string()),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
      name: v.optional(v.string()),
      range: v.optional(
        v.object({
          begin: v.pipe(v.number(), v.description('The lower threshold value.')),
          end: v.pipe(v.number(), v.description('The upper threshold value.')),
        }),
      ),
      threshold: v.optional(
        v.object({ value: v.pipe(v.number(), v.description('Threshold value')) }),
      ),
      type: v.pipe(
        v.picklist([
          'attach',
          'battery',
          'humidity',
          'pressure',
          'tamper',
          'temperature',
          'acceleration',
        ]),
        v.description('The sensor type.'),
      ),
    }),
    v.description('Response body contains a single sensor rule object'),
  ),
  v.metadata({ ref: 'responseSensorRuleByJson' }),
)

export type ResponseSensorRuleByJson = v.InferOutput<typeof ResponseSensorRuleByJsonSchema>

export const ResponseSensorRulesByJsonSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
          v.description('The number of items in the response.'),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token that can be used to retrieve the next page of the response.'),
          ),
        ),
      }),
      v.partial(
        v.object({
          data: v.array(
            v.pipe(
              v.object({
                description: v.optional(v.string()),
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
                name: v.optional(v.string()),
                range: v.optional(
                  v.object({
                    begin: v.pipe(v.number(), v.description('The lower threshold value.')),
                    end: v.pipe(v.number(), v.description('The upper threshold value.')),
                  }),
                ),
                threshold: v.optional(
                  v.object({ value: v.pipe(v.number(), v.description('Threshold value')) }),
                ),
                type: v.pipe(
                  v.picklist([
                    'attach',
                    'battery',
                    'humidity',
                    'pressure',
                    'tamper',
                    'temperature',
                    'acceleration',
                  ]),
                  v.description('The sensor type.'),
                ),
              }),
              v.description('Response body contains a single sensor rule object'),
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
    ),
  ),
  v.metadata({ ref: 'responseSensorRulesByJson' }),
)

export type ResponseSensorRulesByJson = v.InferOutput<typeof ResponseSensorRulesByJsonSchema>

export const ResponseShipmentBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      autoStart: v.pipe(
        v.boolean(),
        v.description(
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        ),
      ),
      calculatedEta: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Calculated  ETA for the shipment'),
        ),
      ),
      calculatedEtd: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Calculated ETD for the shipment'),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when the shipment has been created'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the shipment'),
        ),
      ),
      endedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when the shipment ended'),
        ),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the shipment')),
      ),
      providedEta: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('User provided ETA for the shipment'),
        ),
      ),
      providedEtd: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('User provided ETD for the shipment'),
        ),
      ),
      ruleIds: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Must be a valid UUIDv4.\n'),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('Array of `ruleId`s to associate with the shipment'),
        ),
      ),
      segments: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.strictObject({
                calculatedEta: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Calculated  ETA for the segment'),
                ),
                calculatedEtd: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Calculated ETD for the segment'),
                ),
                createdAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp indicating when this segment created'),
                ),
                description: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1000)),
                  v.description('Description of the segment'),
                ),
                destination: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('Destination location of this segment'),
                ),
                endedAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp indicating when this segment ended'),
                ),
                name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(50)),
                  v.description('Name of the segment'),
                ),
                origin: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('Origin location of this segment'),
                ),
                providedEta: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('User provided ETA for the segment'),
                ),
                providedEtd: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('User provided ETD for the segment'),
                ),
                segmentId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('Segment ID'),
                ),
                startedAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp indicating when this segment started'),
                ),
                status: v.pipe(
                  v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
                  v.description('Status of the segment'),
                ),
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  ),
                ),
                transportMode: v.pipe(
                  v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                  v.description('Transport mode of the segment'),
                ),
              }),
            ),
            v.description('Segment details'),
            v.metadata({
              examples: [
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
          ),
        ),
        v.description('Array containing the segment details'),
      ),
      shipmentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Shipment ID'),
      ),
      shipmentPlanId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description("A shipment plan's id that the shipment was generated from."),
        ),
      ),
      startedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when the shipment started'),
        ),
      ),
      status: v.pipe(
        v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
        v.description('Status of the shipment'),
      ),
      subShipment: v.optional(
        v.pipe(v.boolean(), v.description('Flag telling if shipment is a subShipment.')),
      ),
    }),
    v.description('Shipment details'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'responseShipmentBody' }),
)

export type ResponseShipmentBody = v.InferOutput<typeof ResponseShipmentBodySchema>

export const ResponseShipmentPlanSchema = v.pipe(
  v.pipe(
    v.strictObject({
      autoStart: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when the shipment plan has been created'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the shipment'),
        ),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the shipment')),
      ),
      ruleIds: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Must be a valid UUIDv4.\n'),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('Array of `ruleId`s to associate with the shipment'),
        ),
      ),
      segments: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.strictObject({
                  description: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1000)),
                    v.description('Description of the segment'),
                  ),
                  destination: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Destination location of this segment'),
                  ),
                  durationS: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                    v.description('Segment duration in seconds.'),
                  ),
                  name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('Name of the segment'),
                  ),
                  origin: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Origin location of this segment'),
                  ),
                  segmentPlanId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Segment plan ID'),
                  ),
                  trackingId: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    ),
                  ),
                  transportMode: v.pipe(
                    v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                    v.description('Transport mode of the segment'),
                  ),
                }),
              ),
              v.description('Segment plan details'),
              v.metadata({
                examples: [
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
            ),
          ),
          v.minLength(1),
          v.maxLength(20),
        ),
        v.description('Array of objects each defining the origin and destination of the segment'),
      ),
      shipmentPlanId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Shipment plan ID'),
      ),
      subShipment: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Flag telling if shipment is a subShipment.'),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'responseShipmentPlan' }),
)

export type ResponseShipmentPlan = v.InferOutput<typeof ResponseShipmentPlanSchema>

export const ResponseShipmentsAssociatedWithRuleSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
          v.description('The number of items in the response.'),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token that can be used to retrieve the next page of the response.'),
          ),
        ),
      }),
      v.partial(
        v.object({
          data: v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ),
                v.description('Shipment ID'),
              ),
            ),
            v.description('Array of shipment IDs'),
          ),
        }),
      ),
    ]),
    v.description(
      'Response body contains an array of shipment IDs, count indicating the number of returned devices,\nand pageToken if available. If no shipments are found, an object with empty data array is returned.\n',
    ),
  ),
  v.metadata({ ref: 'responseShipmentsAssociatedWithRule' }),
)

export type ResponseShipmentsAssociatedWithRule = v.InferOutput<
  typeof ResponseShipmentsAssociatedWithRuleSchema
>

export const ResponseTelemetrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payload: v.pipe(
          v.object({}),
          v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
        ),
        system: v.pipe(
          v.object({
            detectOutliers: v.optional(
              v.pipe(
                v.boolean(),
                v.description('A boolean value that sets outlier detection on or off'),
              ),
            ),
            disableTracking: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    periods: v.pipe(
                      v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              begin: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(2),
                                  v.maxValue(4102448400000),
                                ),
                                v.description(
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                ),
                              ),
                              end: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(2),
                                  v.maxValue(4102448400000),
                                ),
                                v.description(
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.minLength(0),
                        v.maxLength(1),
                      ),
                      v.description(
                        'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                      ),
                    ),
                    position: v.pipe(
                      v.union([
                        v.pipe(
                          v.literal('all'),
                          v.description(
                            'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                          ),
                        ),
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.picklist([
                                'bt',
                                'country',
                                'gsm',
                                'wcdma',
                                'tdscdma',
                                'lte',
                                'cdma',
                                'wlan',
                                'gps',
                              ]),
                              v.description(
                                'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                              ),
                            ),
                          ),
                          v.minLength(1),
                        ),
                        v.pipe(
                          v.literal(''),
                          v.description(
                            'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                          ),
                        ),
                      ]),
                      v.description('Define position methods to be disabled'),
                    ),
                    sensors: v.pipe(
                      v.union([
                        v.pipe(
                          v.literal('all'),
                          v.description(
                            'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                          ),
                        ),
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.picklist([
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
                              v.description(
                                'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                              ),
                            ),
                          ),
                          v.minLength(1),
                        ),
                        v.pipe(
                          v.literal(''),
                          v.description(
                            'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                          ),
                        ),
                      ]),
                      v.description('Define sensors to be disabled'),
                    ),
                  }),
                ),
                v.description(
                  'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                ),
              ),
            ),
            lastModifiedGeofenceTimestamp: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4102448400000)),
              v.description(
                "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
              ),
            ),
            rate: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    distanceM: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description(
                        'Send an update if the device has moved farther than the specified distance in meters',
                      ),
                    ),
                    sampleMs: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description('The rate at which to sample signals in milliseconds'),
                    ),
                    sendMs: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description('The rate at which to send sample results in milliseconds'),
                    ),
                  }),
                ),
                v.description(
                  'This can be used to specify the rates at which the device performs certain tasks.',
                ),
              ),
            ),
            sensorAlarmConfig: v.optional(
              v.pipe(
                v.object({
                  alertAccelerationGMax: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('An upper threshold value for acceleration in g-forces.'),
                    ),
                  ),
                  alertAccelerationGMin: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('A lower threshold value for acceleration in g-forces.'),
                    ),
                  ),
                  alertBatteryLevelPMax: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('An upper threshold value for battery level percentage.'),
                    ),
                  ),
                  alertBatteryLevelPMin: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('A lower threshold value for battery level percentage.'),
                    ),
                  ),
                  alertPressureHpaMax: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('An upper threshold value for pressure in hectopascals.'),
                    ),
                  ),
                  alertPressureHpaMin: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('A lower threshold value for pressure in hectopascals.'),
                    ),
                  ),
                  alertRelativeHumidityMax: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('An upper threshold value for relative humidity percentage.'),
                    ),
                  ),
                  alertRelativeHumidityMin: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('A lower threshold value for relative humidity percentage.'),
                    ),
                  ),
                  alertTemperatureCMax: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('An upper threshold value for temperature in degrees Celsius.'),
                    ),
                  ),
                  alertTemperatureCMin: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('A lower threshold value for temperature in degrees Celsius.'),
                    ),
                  ),
                  alertTiltDegreeMax: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('An upper threshold value for tilt in degrees.'),
                    ),
                  ),
                  alertTiltDegreeMin: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('A lower threshold value for tilt in degrees.'),
                    ),
                  ),
                  isAttachAlertEnabled: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description('True if attach sensor alert in device is enabled.'),
                  ),
                  isTamperAlertEnabled: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description('True if tamper sensor alert in device is enabled.'),
                  ),
                }),
                v.description('The device sensors alarm configuration.\n'),
              ),
            ),
            sensorLoggingConfigurations: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.strictObject({
                      samplingFrequency: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.minValue(1)),
                          v.description(
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                          ),
                        ),
                      ),
                      type: v.pipe(
                        v.picklist(['acceleration', 'pressure', 'temperature', 'humidity', 'gnss']),
                        v.description('Type of single sensor logging configuration'),
                      ),
                    }),
                  ),
                  v.minLength(0),
                  v.maxLength(5),
                ),
                v.description('An array of objects that holds sensor logging configurations'),
              ),
            ),
            sensorLoggingEnabled: v.optional(
              v.pipe(v.boolean(), v.description('Flag that sets sensor logging on or off')),
            ),
            stateVersion: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              ),
            ),
            syncGeofences: v.optional(
              v.pipe(
                v.boolean(),
                v.description('A boolean value that sets efficient geofencing on or off'),
              ),
            ),
            wlanConfigurations: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.strictObject({
                      password: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                          v.description(
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                          ),
                        ),
                      ),
                      securityMode: v.pipe(
                        v.picklist(['none', 'wpa2psk']),
                        v.description('Selected security mode'),
                      ),
                      ssid: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                        v.description(
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                        ),
                      ),
                      ssidIsHidden: v.optional(
                        v.pipe(v.boolean(), v.description('Flag that informs if SSID is hidden')),
                      ),
                    }),
                  ),
                  v.minLength(0),
                  v.maxLength(10),
                ),
                v.description('An array of objects that holds wlan configurations'),
              ),
            ),
            wlanConnectivityEnabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description('A boolean value that sets wlan connectivity on or off'),
              ),
            ),
          }),
          v.description('Contains device configuration settings.\n'),
        ),
        timestamp: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
          v.description(
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
          ),
        ),
      }),
    ),
    v.description('The desired shadow of the device.\n'),
  ),
  v.metadata({ ref: 'responseTelemetry' }),
)

export type ResponseTelemetry = v.InferOutput<typeof ResponseTelemetrySchema>

export const ResponseTokenSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ accessToken: v.string(), expiresIn: v.pipe(v.number(), v.integer()) })),
    v.metadata({
      examples: [
        {
          accessToken:
            'h1.ySDEpBjW2fXM0Nk1IyBohA.6YOv1MfQUd1K7MCg9elZrrVTT5fKfqYECYUrD7Y77d-p9KqIZrVfjpIrkMqVC9MmfUILOm7xk7VuhCH59o0oLJCl6M8Q8cGHTKVrPcpqiEzUQKs7pSZXxVbIui0O5caUgJ3GHrS1X4aZQuB1KSsngvWMcIz0M0a4g4x8bICUHNRbISbQOWNTc7CcxRIJegIlj24dUawrhtnuQh50JUUY2pHYpSh_t8R0AVkm8JO-WEtWW3SZiLa30IR0gz2121vlRjdNolnJYsuJzHoaEKEkrMj9ffybtcBVWo9dkY1qmDQ-DRg_loVenJK45kjHJijkQ902r_vhH8jtoXTrZ1RBFHuZtwLW8xXBw70BCWPu4OYGgthjaq61mpE8iP1s7MG7gbAiW_S249aaoWMUxQN6djw8cNoTP6YPM-ivSieRMxwPl56mhRQ5GRjQa8AYkuOvoCFg-LCMIxTYhrDZM4HFWQ.duHFPjvWUQbdArCL5CU7bTowK5fD07ro83r6CRWjuB_1TK2VyO1lvfNFZIZePWLyTlN0y9uqD7Uro6t87h_a0zfpeU8_529KrB9vgpcBARF5LGBo8Rh7y2islYxCGJ2pAxHADtxkfiZ8TCoEatg0F3jkeggOl8YUFkeaI2g7WtnhZwrXBwW9QizQH3EM_Djnu66-kv_aM-uddpzZJJ7CmrJiwhucaEJeYRDSpuzzZWT6_NwBg6_xLjyseCv5AGs8EmsuStCFP0Ey7UDIqo9V2RA9uDP64Q0mvEw3EUTHmJGHF_8E2s4iIpjKJCvUGsGYAy8XrjeW10EBAMkfrn6cwA',
          expiresIn: 86399,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'responseToken' }),
)

export type ResponseToken = v.InferOutput<typeof ResponseTokenSchema>

export const ResponseTokenExchangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessToken: v.pipe(v.string(), v.description('Project-scoped access token.')),
        expiresIn: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
          ),
        ),
        issuedTokenType: v.pipe(
          v.string(),
          v.description(
            'The type of token issued when grantType is "urn:ietf:params:oauth:grant-type:token-exchange".',
          ),
        ),
        scope: v.pipe(
          v.string(),
          v.description(
            'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
          ),
        ),
        tokenType: v.pipe(v.string(), v.description("The token type is 'Bearer'.")),
      }),
    ),
    v.metadata({
      examples: [
        {
          accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
          expiresIn: 86400,
          issuedTokenType: 'urn:ietf:params:oauth:token-type:access_token',
          scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
          tokenType: 'Bearer',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'responseTokenExchange' }),
)

export type ResponseTokenExchange = v.InferOutput<typeof ResponseTokenExchangeSchema>

export const ResponseTracesSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 1000),
          v.description('The number of items in the response.'),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token that can be used to retrieve the next page of the response.'),
          ),
        ),
      }),
      v.partial(v.object({})),
      v.partial(
        v.object({
          data: v.array(
            v.pipe(
              v.partial(
                v.object({
                  payload: v.pipe(
                    v.object({}),
                    v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
                  ),
                  position: v.pipe(
                    v.object({
                      accuracy: v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description(
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                        ),
                      ),
                      alt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                          ),
                        ),
                      ),
                      altaccuracy: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.minValue(0)),
                          v.description(
                            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                          ),
                        ),
                      ),
                      confidence: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                          v.description(
                            'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                          ),
                        ),
                      ),
                      floor: v.optional(
                        v.pipe(
                          v.object({
                            id: v.pipe(v.string(), v.description('The building id')),
                            level: v.pipe(
                              v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                              v.description('The floor in the building in integer format'),
                            ),
                            name: v.pipe(v.string(), v.description('The building name')),
                          }),
                          v.description('The building where the measurements were taken'),
                        ),
                      ),
                      heading: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                          v.description(
                            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                          ),
                        ),
                      ),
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
                      satellitecount: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                          v.description(
                            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                          ),
                        ),
                      ),
                      speed: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0)),
                          v.description(
                            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                          ),
                        ),
                      ),
                      timestamp: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                          v.description('Timestamp of the position'),
                        ),
                      ),
                      type: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                          ),
                        ),
                      ),
                      wlancount: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                          v.description(
                            "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                          ),
                        ),
                      ),
                    }),
                    v.description('The device location'),
                  ),
                  serverTimestamp: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                    v.description(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThis describes when the measurements were processed by the backend.\n',
                    ),
                  ),
                  system: v.pipe(
                    v.partial(
                      v.object({
                        client: v.pipe(
                          v.partial(
                            v.object({
                              accelerometerSensorRange: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(-1000),
                                      v.maxValue(1000),
                                    ),
                                  ),
                                  v.maxLength(5),
                                ),
                                v.description(
                                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                ),
                              ),
                              diagnosticscode: v.pipe(
                                v.number(),
                                v.description('Device diagnostics code.'),
                              ),
                              diskquota: v.pipe(
                                v.pipe(v.number(), v.minValue(0)),
                                v.description('Available disk quota in kilobytes.'),
                              ),
                              firmware: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                                v.description('Device firmware version information'),
                              ),
                              hasAccelerometerSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to measure acceleration.',
                                ),
                              ),
                              hasAttachSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                ),
                              ),
                              hasHumiditySensor: v.pipe(
                                v.boolean(),
                                v.description('True if a device has a sensor to measure humidity.'),
                              ),
                              hasNoBattery: v.pipe(
                                v.boolean(),
                                v.description('False if a device has a battery.'),
                              ),
                              hasPressureSensor: v.pipe(
                                v.boolean(),
                                v.description('True if a device has a sensor to measure pressure.'),
                              ),
                              hasTamperSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to detect if device is disassembled.',
                                ),
                              ),
                              hasTemperatureSensor: v.pipe(
                                v.boolean(),
                                v.description(
                                  'True if a device has a sensor to measure temperature.',
                                ),
                              ),
                              homenetwork: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          mcc: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(200),
                                              v.maxValue(999),
                                            ),
                                            v.description('Mobile Country Code'),
                                          ),
                                          mnc: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(999),
                                            ),
                                            v.description('Mobile Network Code'),
                                          ),
                                          nid: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(0),
                                              v.maxValue(65535),
                                            ),
                                            v.description('Network Id, NID'),
                                          ),
                                          sid: v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(1),
                                              v.maxValue(32767),
                                            ),
                                            v.description('System Id, SID'),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                      ),
                                    ),
                                  ),
                                  v.maxLength(2),
                                ),
                                v.description(
                                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                ),
                              ),
                              manufacturer: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                v.description('Manufacturer of the device (hardware)'),
                              ),
                              model: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                v.description('Model of the device (hardware)'),
                              ),
                              modules: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          firmwareVersion: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(3),
                                              v.maxCodePoints(60),
                                            ),
                                            v.description('Installed firmware version'),
                                          ),
                                          manufacturer: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(2),
                                              v.maxCodePoints(50),
                                            ),
                                            v.description('Manufacturer name'),
                                          ),
                                          model: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(50),
                                            ),
                                            v.description('Model or chip name'),
                                          ),
                                        }),
                                      ),
                                      v.description('Software information of an updateable chip.'),
                                    ),
                                  ),
                                  v.maxLength(10),
                                ),
                                v.description('Software information of all updateable chips.'),
                              ),
                              name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                v.description('Name of the client software accessing the HERE API'),
                              ),
                              platform: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                                v.description(
                                  'Software platform information of the device, for example operating system name and version.',
                                ),
                              ),
                              version: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                v.description(
                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Information about the client device.\n'),
                          v.metadata({
                            examples: [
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
                        computed: v.pipe(
                          v.partial(
                            v.object({
                              moving: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                ),
                              ),
                              outlier: v.pipe(
                                v.object({
                                  correctedPosition: v.optional(
                                    v.pipe(
                                      v.object({
                                        accuracy: v.pipe(
                                          v.pipe(v.number(), v.minValue(0)),
                                          v.description(
                                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                          ),
                                        ),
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
                                        timestamp: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.integer(),
                                              v.minValue(2),
                                              v.maxValue(4102448400000),
                                            ),
                                            v.description(
                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'HERE Tracking estimate of more correct position.',
                                      ),
                                    ),
                                  ),
                                  reason: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Reason why position was considered to be an outlier.',
                                    ),
                                  ),
                                }),
                                v.description(
                                  'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Values computed by HERE Tracking based on other data available.',
                          ),
                        ),
                        iccid: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                          v.description('SIM card integrated circuit card identifier (ICCID)'),
                        ),
                        imsi: v.pipe(
                          v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                          v.description("The IMSI of the device's SIM card.\n"),
                          v.metadata({ examples: ['123456789012345'] }),
                        ),
                        mode: v.pipe(
                          v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                          v.description(
                            "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                          ),
                        ),
                        phoneNumber: v.pipe(
                          v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                          v.description(
                            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                          ),
                          v.metadata({ examples: ['+491234567890'] }),
                        ),
                        reportedSensorData: v.pipe(
                          v.partial(
                            v.object({
                              accelerationG: v.pipe(
                                v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                                v.description('A g-force value of acceleration.'),
                              ),
                              batteryIsCharging: v.pipe(
                                v.boolean(),
                                v.description('True if device battery is charging.'),
                              ),
                              batteryLevel: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                                v.description('A value of percentage battery level.'),
                              ),
                              deviceIsAttached: v.pipe(
                                v.boolean(),
                                v.description('True if device is attached to an object.'),
                              ),
                              deviceIsStationary: v.pipe(
                                v.boolean(),
                                v.description("True if device hasn't detected movement."),
                              ),
                              deviceIsTampered: v.pipe(
                                v.boolean(),
                                v.description('True if device is tampered.'),
                              ),
                              pressureHpa: v.pipe(
                                v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                                v.description('A value of pressure in hectopascal.'),
                              ),
                              relativeHumidity: v.pipe(
                                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                                v.description('A value of relative humidity in percent.'),
                              ),
                              temperatureC: v.pipe(
                                v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                                v.description('A value of temperature in celcius.'),
                              ),
                              tiltDegree: v.pipe(
                                v.number(),
                                v.description('A value of tilt in degrees.'),
                              ),
                            }),
                          ),
                          v.description(
                            'The last known device sensor data reported by the device.\n',
                          ),
                        ),
                        stateVersion: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0)),
                          v.description(
                            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                    ),
                  ),
                  timestamp: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                    v.description(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                    ),
                  ),
                  trackingDisabled: v.pipe(
                    v.array(
                      v.picklist([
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
                    ),
                    v.description(
                      'Array containing the properties that were removed from the original device data as per disableTracking property in the device shadow. `position` refers to all positioning data and `sensors` to all reported sensor data.\n',
                    ),
                  ),
                }),
              ),
              v.description('A trace sample reported by the device.'),
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'The response body contains an array of traces, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no traces are found, an object with an empty data array is returned.\n\nTraces are sorted in descending order based on their timestamps.\n',
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'responseTraces' }),
)

export type ResponseTraces = v.InferOutput<typeof ResponseTracesSchema>

export const ResponseTrackingIdSchema = v.pipe(
  v.pipe(
    v.strictObject({
      appId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(8)),
          v.description('Virtual device application ID, only present when the device is virtual'),
        ),
      ),
      externalId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Virtual device external ID, only present when the device is virtual'),
        ),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      ),
    }),
    v.metadata({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] }),
  ),
  v.metadata({ ref: 'responseTrackingId' }),
)

export type ResponseTrackingId = v.InferOutput<typeof ResponseTrackingIdSchema>

export const ResponseTransitionsSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.object({
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
          v.description('The number of items in the response.'),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token that can be used to retrieve the next page of the response.'),
          ),
        ),
      }),
      v.partial(
        v.object({
          data: v.array(
            v.pipe(
              v.strictObject({
                geofence: v.optional(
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
                geofenceId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
                inOut: v.picklist(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE']),
                notificationStatus: v.picklist(['SENT', 'NOT_SENT']),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                ),
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                  ),
                ),
              }),
              v.description(
                '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
              ),
              v.metadata({
                examples: [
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
        }),
      ),
    ]),
    v.description(
      'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'responseTransitions' }),
)

export type ResponseTransitions = v.InferOutput<typeof ResponseTransitionsSchema>

export const ResponseUpdateRuleSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        message: v.pipe(
          v.string(),
          v.description('The message text is "updated" if the sensor rule update was successful.'),
        ),
      }),
    ),
    v.pipe(
      v.object({
        description: v.optional(v.string()),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
        name: v.optional(v.string()),
        range: v.optional(
          v.object({
            begin: v.pipe(v.number(), v.description('The lower threshold value.')),
            end: v.pipe(v.number(), v.description('The upper threshold value.')),
          }),
        ),
        threshold: v.optional(
          v.object({ value: v.pipe(v.number(), v.description('Threshold value')) }),
        ),
        type: v.pipe(
          v.picklist([
            'attach',
            'battery',
            'humidity',
            'pressure',
            'tamper',
            'temperature',
            'acceleration',
          ]),
          v.description('The sensor type.'),
        ),
      }),
      v.description('Response body contains a single sensor rule object'),
    ),
  ]),
  v.metadata({ ref: 'responseUpdateRule' }),
)

export type ResponseUpdateRule = v.InferOutput<typeof ResponseUpdateRuleSchema>

export const ResultObjectSchema = v.pipe(
  v.partial(
    v.strictObject({
      connectorId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Identifier of the connector.'),
      ),
      deviceId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Device ID of a provisioned device'),
      ),
      deviceSecret: v.pipe(
        v.string(),
        v.description(
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
        ),
      ),
      errors: v.array(
        v.partial(
          v.strictObject({
            code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code')),
            details: v.pipe(v.string(), v.description('Error details')),
            message: v.pipe(v.string(), v.description('Error description')),
          }),
        ),
      ),
      externalDeviceId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Identifier of the device on the external cloud.'),
      ),
      externalId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Virtual device external ID, only present when the device is virtual'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('The name of the device. Must be unique within a project.'),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'resultObject' }),
)

export type ResultObject = v.InferOutput<typeof ResultObjectSchema>

export const RuleSchema = v.pipe(
  v.union([
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
      ),
      name: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name'))),
      threshold: v.pipe(
        v.strictObject({
          durationS: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('Duration in seconds'),
          ),
        }),
        v.description(
          'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
        ),
      ),
      type: v.pipe(v.literal('utilization'), v.description('The rule type')),
    }),
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
      ),
      name: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name'))),
      threshold: v.pipe(
        v.strictObject({
          durationS: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('Duration in seconds'),
          ),
        }),
        v.description(
          'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
        ),
      ),
      type: v.pipe(v.literal('detention'), v.description('The rule type')),
    }),
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
      ),
      name: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name'))),
      threshold: v.pipe(
        v.strictObject({
          durationS: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('Duration in seconds'),
          ),
        }),
        v.description(
          'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
        ),
      ),
      type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
    }),
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
      ),
      geofenceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Geofence ID'),
      ),
      name: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name'))),
      threshold: v.partial(
        v.strictObject({
          maxVolume: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('A maximum volume of stock'),
          ),
          minVolume: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('A minimum volume of stock'),
          ),
        }),
      ),
      type: v.pipe(v.literal('stock'), v.description('The rule type')),
    }),
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
      ),
      name: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name'))),
      type: v.pipe(v.literal('online'), v.description('The rule type')),
    }),
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
      ),
      name: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name'))),
      threshold: v.partial(
        v.strictObject({
          after: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
            ),
          ),
          before: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
            ),
          ),
        }),
      ),
      type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
    }),
  ]),
  v.metadata({ ref: 'rule' }),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const RuleIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Must be a valid UUIDv4.\n'),
  ),
  v.metadata({ ref: 'ruleId' }),
)

export type RuleId = v.InferOutput<typeof RuleIdSchema>

export const RuleIdsSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      v.maxLength(10),
    ),
    v.description('Array of `ruleId`s to associate with the shipment'),
  ),
  v.metadata({ ref: 'ruleIds' }),
)

export type RuleIds = v.InferOutput<typeof RuleIdsSchema>

export const RulesSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('An ID of a rule or a sensor rule'),
        ),
      ),
      v.maxLength(10),
    ),
    v.description('Rule or sensor rule IDs to be associated with the device'),
  ),
  v.metadata({ ref: 'rules' }),
)

export type Rules = v.InferOutput<typeof RulesSchema>

export const SampleMsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description('The rate at which to sample signals in milliseconds'),
  ),
  v.metadata({ ref: 'sampleMs' }),
)

export type SampleMs = v.InferOutput<typeof SampleMsSchema>

export const ScanSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bt: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  eddystoneId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.codePoints(24)),
                      v.description(
                        'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                      ),
                    ),
                  ),
                  iBeaconId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.codePoints(28)),
                      v.description(
                        'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                      ),
                    ),
                  ),
                  mac: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                        ),
                      ),
                      v.description(
                        'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                      ),
                    ),
                  ),
                  rss: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                    v.description('Received signal strength (dBm) at the terminal'),
                  ),
                  timestamp: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time of the measurement (UTC)'),
                    ),
                  ),
                }),
                v.description(
                  'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                ),
              ),
            ),
            v.maxLength(128),
          ),
          v.description('Bluetooth access points'),
        ),
        cdma: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  baselat: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                      v.description('Base station latitude (Optional)'),
                    ),
                  ),
                  baselng: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                      v.description('Base station longitude (Optional)'),
                    ),
                  ),
                  bsid: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                    v.description('Base Station ID, BID'),
                  ),
                  channel: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2047)),
                      v.description(
                        'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                      ),
                    ),
                  ),
                  nid: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                    v.description('Network Id, NID'),
                  ),
                  nmr: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              bsid: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                                  v.description('Base Station ID (Optional)'),
                                ),
                              ),
                              channel: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2047)),
                                v.description('CDMA channel frequency'),
                              ),
                              frequency: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2047)),
                                  v.description("Deprecated. Use 'channel' instead."),
                                ),
                              ),
                              pilotpower: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-142),
                                    v.maxValue(-49),
                                  ),
                                  v.description(
                                    'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                  ),
                                ),
                              ),
                              pnoffset: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
                                v.description('Pseudonoise offset'),
                              ),
                            }),
                            v.description('CDMA Network measurement'),
                          ),
                        ),
                        v.maxLength(32),
                      ),
                      v.description('CDMA Network measurements (Optional)'),
                    ),
                  ),
                  pilotpower: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(-142), v.maxValue(-49)),
                      v.description(
                        'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                      ),
                    ),
                  ),
                  pnoffset: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
                      v.description(
                        'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                      ),
                    ),
                  ),
                  rz: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4095)),
                      v.description('Registration zone (Optional)'),
                    ),
                  ),
                  sid: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767)),
                    v.description('System Id, SID'),
                  ),
                  timestamp: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time of the cell measurement (UTC) (Optional)'),
                    ),
                  ),
                }),
                v.description('CDMA measurement'),
              ),
            ),
            v.maxLength(16),
          ),
          v.description('CDMA cells'),
        ),
        country: v.pipe(
          v.object({
            mcc: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
              v.description('Mobile Country Code'),
            ),
          }),
          v.description(
            'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
          ),
        ),
        gps: v.pipe(
          v.object({
            accuracy: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
              ),
            ),
            alt: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                ),
              ),
            ),
            altaccuracy: v.optional(
              v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.description(
                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                ),
              ),
            ),
            heading: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                v.description(
                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                ),
              ),
            ),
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
            satellitecount: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                v.description(
                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                ),
              ),
            ),
            speed: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description(
                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                ),
              ),
            ),
            timestamp: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
              ),
            ),
          }),
          v.description(
            "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
          ),
        ),
        gsm: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  bcch: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1023)),
                      v.description(
                        'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                      ),
                    ),
                  ),
                  bsic: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
                      v.description(
                        'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                      ),
                    ),
                  ),
                  cid: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                    v.description(
                      'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                    ),
                  ),
                  lac: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                    v.description('Location Area Code'),
                  ),
                  mcc: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                    v.description('Mobile Country Code'),
                  ),
                  mnc: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                    v.description('Mobile Network Code'),
                  ),
                  nmr: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              bcch: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1023)),
                                v.description(
                                  'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                                ),
                              ),
                              bsic: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
                                v.description(
                                  'Base Station Identity Code (for instance, color code)',
                                ),
                              ),
                              cid: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                                  v.description('Cell Identifier (Optional)'),
                                ),
                              ),
                              lac: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                                  v.description('Location Area Code (Optional)'),
                                ),
                              ),
                              rxlevel: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-110),
                                    v.maxValue(-25),
                                  ),
                                  v.description(
                                    'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                  ),
                                ),
                              ),
                            }),
                            v.description('GSM Network measurement'),
                          ),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('Network measurements (Optional)'),
                    ),
                  ),
                  rxlevel: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(-110), v.maxValue(-25)),
                      v.description(
                        'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                      ),
                    ),
                  ),
                  ta: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
                      v.description(
                        'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                      ),
                    ),
                  ),
                  timestamp: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time of the cell measurement (UTC) (Optional)'),
                    ),
                  ),
                }),
                v.description('GSM measurement'),
              ),
            ),
            v.maxLength(16),
          ),
          v.description('GSM cells (GERAN)'),
        ),
        lte: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  cid: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
                    v.description(
                      'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                    ),
                  ),
                  earfcn: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                      v.description(
                        'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                      ),
                    ),
                  ),
                  mcc: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                    v.description('Mobile Country Code'),
                  ),
                  mnc: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                    v.description('Mobile Network Code'),
                  ),
                  nmr: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              cid: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(0),
                                    v.maxValue(268435455),
                                  ),
                                  v.description('E-UTRA Cell Identifier (Optional)'),
                                ),
                              ),
                              earfcn: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                                v.description('Evolved Absolute Radio Frequency Channel'),
                              ),
                              pci: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(503)),
                                v.description('Physical Cell Identity'),
                              ),
                              rsrp: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-140),
                                    v.maxValue(-44),
                                  ),
                                  v.description(
                                    'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                  ),
                                ),
                              ),
                              rsrq: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.minValue(-19.5), v.maxValue(-3)),
                                  v.description(
                                    'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                  ),
                                ),
                              ),
                            }),
                            v.description('LTE Network measurement'),
                          ),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('Network measurements (Optional)'),
                    ),
                  ),
                  pci: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(503)),
                      v.description(
                        'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                      ),
                    ),
                  ),
                  rsrp: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(-140), v.maxValue(-44)),
                      v.description(
                        'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                      ),
                    ),
                  ),
                  rsrq: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.minValue(-19.5), v.maxValue(-3)),
                      v.description(
                        'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                      ),
                    ),
                  ),
                  ta: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1282)),
                      v.description(
                        'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                      ),
                    ),
                  ),
                  tac: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                      v.description('Tracking Area Code (Optional)'),
                    ),
                  ),
                  timestamp: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time of the cell measurement (UTC) (Optional)'),
                    ),
                  ),
                }),
                v.description('LTE measurement'),
              ),
            ),
            v.maxLength(16),
          ),
          v.description('LTE cells (E-UTRA, 4G)'),
        ),
        tdscdma: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  cellparams: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127)),
                      v.description(
                        'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                      ),
                    ),
                  ),
                  cid: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
                    v.description(
                      'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                    ),
                  ),
                  lac: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                      v.description('Location Area Code (Optional)'),
                    ),
                  ),
                  mcc: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                    v.description('Mobile Country Code'),
                  ),
                  mnc: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                    v.description('Mobile Network Code'),
                  ),
                  nmr: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              cellparams: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127)),
                                v.description('Cell Parameters ID (CDMA Spreading Code ID)'),
                              ),
                              cid: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(0),
                                    v.maxValue(268435455),
                                  ),
                                  v.description('Cell Identifier (uc-id) (Optional)'),
                                ),
                              ),
                              pathloss: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(46), v.maxValue(158)),
                                  v.description(
                                    'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                  ),
                                ),
                              ),
                              rscp: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-120),
                                    v.maxValue(-25),
                                  ),
                                  v.description(
                                    'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                  ),
                                ),
                              ),
                              uarfcn: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
                                v.description('Carrier frequency of a UTRA-TDD Serving Cell'),
                              ),
                            }),
                            v.description('TD-SCDMA Network measurement'),
                          ),
                        ),
                        v.maxLength(256),
                      ),
                      v.description(
                        'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                      ),
                    ),
                  ),
                  pathloss: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(46), v.maxValue(158)),
                      v.description(
                        'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                      ),
                    ),
                  ),
                  rscp: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(-120), v.maxValue(-25)),
                      v.description(
                        'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                      ),
                    ),
                  ),
                  ta: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1530)),
                      v.description(
                        'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                      ),
                    ),
                  ),
                  timestamp: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time of the cell measurement (UTC) (Optional)'),
                    ),
                  ),
                  uarfcn: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
                      v.description(
                        'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                      ),
                    ),
                  ),
                }),
                v.description('TD-SCDMA measurement'),
              ),
            ),
            v.maxLength(16),
          ),
          v.description('TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)'),
        ),
        wcdma: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  cid: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
                    v.description(
                      'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                    ),
                  ),
                  lac: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                      v.description('Location Area Code (Optional)'),
                    ),
                  ),
                  mcc: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                    v.description('Mobile Country Code'),
                  ),
                  mnc: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                    v.description('Mobile Network Code'),
                  ),
                  nmr: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              cid: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(0),
                                    v.maxValue(268435455),
                                  ),
                                  v.description('UTRAN Cell Identifier (uc-id) (Optional)'),
                                ),
                              ),
                              pathloss: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer(), v.minValue(46), v.maxValue(158)),
                                  v.description('UTRAN path loss (dB) (Optional).'),
                                ),
                              ),
                              psc: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
                                v.description(
                                  'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                                ),
                              ),
                              rscp: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-120),
                                    v.maxValue(-25),
                                  ),
                                  v.description(
                                    'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                  ),
                                ),
                              ),
                              uarfcndl: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
                                v.description('Downlink frequency of a UTRA-FDD Serving Cell'),
                              ),
                            }),
                            v.description('WCDMA Network measurement'),
                          ),
                        ),
                        v.maxLength(256),
                      ),
                      v.description(
                        'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                      ),
                    ),
                  ),
                  pathloss: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(46), v.maxValue(158)),
                      v.description('UTRAN path loss (dB) (Optional).'),
                    ),
                  ),
                  psc: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
                      v.description(
                        'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                      ),
                    ),
                  ),
                  rscp: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(-120), v.maxValue(-25)),
                      v.description(
                        'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                      ),
                    ),
                  ),
                  timestamp: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time of the cell measurement (UTC) (Optional)'),
                    ),
                  ),
                  uarfcndl: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
                      v.description(
                        'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                      ),
                    ),
                  ),
                }),
                v.description('WCDMA measurement'),
              ),
            ),
            v.maxLength(16),
          ),
          v.description('WCDMA cells (UTRA-FDD, 3G UMTS)'),
        ),
        wlan: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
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
                  powrx: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                      v.description('Received signal level (dBm) at the terminal (Optional)'),
                    ),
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
            v.maxLength(128),
          ),
          v.description('WLAN access points'),
        ),
      }),
    ),
    v.description('Radio measurements used for positioning or radio map contribution.\n'),
  ),
  v.metadata({ ref: 'scan' }),
)

export type Scan = v.InferOutput<typeof ScanSchema>

export const SegmentDescriptionSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Description of the segment')),
  v.metadata({ ref: 'segmentDescription' }),
)

export type SegmentDescription = v.InferOutput<typeof SegmentDescriptionSchema>

export const SegmentNameSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the segment')),
  v.metadata({ ref: 'segmentName' }),
)

export type SegmentName = v.InferOutput<typeof SegmentNameSchema>

export const SegmentStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
    v.description('Status of the segment'),
  ),
  v.metadata({ ref: 'segmentStatus' }),
)

export type SegmentStatus = v.InferOutput<typeof SegmentStatusSchema>

export const SegmentsWithShipmentIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        calculatedEta: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Calculated  ETA for the segment'),
        ),
        calculatedEtd: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Calculated ETD for the segment'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when this segment created'),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the segment'),
        ),
        destination: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Destination location of this segment'),
        ),
        endedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when this segment ended'),
        ),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the segment')),
        origin: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Origin location of this segment'),
        ),
        providedEta: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('User provided ETA for the segment'),
        ),
        providedEtd: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('User provided ETD for the segment'),
        ),
        segmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Segment ID'),
        ),
        shipmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment ID'),
        ),
        startedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp indicating when this segment started'),
        ),
        status: v.pipe(
          v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
          v.description('Status of the segment'),
        ),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        transportMode: v.pipe(
          v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
          v.description('Transport mode of the segment'),
        ),
      }),
    ),
    v.description('Segment details with shipmentId'),
  ),
  v.metadata({ ref: 'segmentsWithShipmentId' }),
)

export type SegmentsWithShipmentId = v.InferOutput<typeof SegmentsWithShipmentIdSchema>

export const SendMsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description('The rate at which to send sample results in milliseconds'),
  ),
  v.metadata({ ref: 'sendMs' }),
)

export type SendMs = v.InferOutput<typeof SendMsSchema>

export const SensorRuleSchema = v.pipe(
  v.union([
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Sensor rule description')),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
      ),
      range: v.strictObject({
        begin: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description('A minimum battery sensor alarm threshold value. Must be less than end.'),
        ),
        end: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description(
            'A maximum battery sensor alarm threshold value. Must be greater than begin.',
          ),
        ),
      }),
      type: v.pipe(v.literal('battery'), v.description('The sensor type.')),
    }),
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Sensor rule description')),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
      ),
      range: v.strictObject({
        begin: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description('A minimum humidity sensor alarm threshold value. Must be less than end.'),
        ),
        end: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description(
            'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
          ),
        ),
      }),
      type: v.pipe(v.literal('humidity'), v.description('The sensor type.')),
    }),
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Sensor rule description')),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
      ),
      range: v.strictObject({
        begin: v.pipe(
          v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
          v.description('A minimum pressure sensor alarm threshold value. Must be less than end.'),
        ),
        end: v.pipe(
          v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
          v.description(
            'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
          ),
        ),
      }),
      type: v.pipe(v.literal('pressure'), v.description('The sensor type.')),
    }),
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Sensor rule description')),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
      ),
      range: v.strictObject({
        begin: v.pipe(
          v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
          v.description(
            'A minimum temperature sensor alarm threshold value. Must be less than end.',
          ),
        ),
        end: v.pipe(
          v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
          v.description(
            'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
          ),
        ),
      }),
      type: v.pipe(v.literal('temperature'), v.description('The sensor type.')),
    }),
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Sensor rule description')),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
      ),
      type: v.pipe(v.picklist(['attach', 'tamper']), v.description('The sensor type.')),
    }),
    v.strictObject({
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Sensor rule description')),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
      ),
      threshold: v.strictObject({
        value: v.pipe(
          v.pipe(v.number(), v.minValue(2), v.maxValue(100)),
          v.description('An acceleration sensor alarm threshold value.'),
        ),
      }),
      type: v.pipe(v.literal('acceleration'), v.description('The sensor type.')),
    }),
  ]),
  v.metadata({ ref: 'sensorRule' }),
)

export type SensorRule = v.InferOutput<typeof SensorRuleSchema>

export const SensorRuleIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Must be a valid UUIDv4.\n'),
  ),
  v.metadata({ ref: 'sensorRuleId' }),
)

export type SensorRuleId = v.InferOutput<typeof SensorRuleIdSchema>

export const SensorThresholdRangeSchema = v.pipe(
  v.object({
    begin: v.pipe(v.number(), v.description('The lower threshold value.')),
    end: v.pipe(v.number(), v.description('The upper threshold value.')),
  }),
  v.metadata({ ref: 'sensorThresholdRange' }),
)

export type SensorThresholdRange = v.InferOutput<typeof SensorThresholdRangeSchema>

export const SensorThresholdValueSchema = v.pipe(
  v.object({ value: v.pipe(v.number(), v.description('Threshold value')) }),
  v.metadata({ ref: 'sensorThresholdValue' }),
)

export type SensorThresholdValue = v.InferOutput<typeof SensorThresholdValueSchema>

export const SensorTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'attach',
      'battery',
      'humidity',
      'pressure',
      'tamper',
      'temperature',
      'acceleration',
    ]),
    v.description('The sensor type.'),
  ),
  v.metadata({ ref: 'sensorType' }),
)

export type SensorType = v.InferOutput<typeof SensorTypeSchema>

export const ShadowStateResponseSchema = v.pipe(
  v.union([
    v.pipe(
      v.partial(
        v.object({
          payload: v.pipe(
            v.object({}),
            v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
          ),
          system: v.pipe(
            v.object({
              detectOutliers: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('A boolean value that sets outlier detection on or off'),
                ),
              ),
              disableTracking: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      periods: v.pipe(
                        v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                begin: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(2),
                                    v.maxValue(4102448400000),
                                  ),
                                  v.description(
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                  ),
                                ),
                                end: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(2),
                                    v.maxValue(4102448400000),
                                  ),
                                  v.description(
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.minLength(0),
                          v.maxLength(1),
                        ),
                        v.description(
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                        ),
                      ),
                      position: v.pipe(
                        v.union([
                          v.pipe(
                            v.literal('all'),
                            v.description(
                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                            ),
                          ),
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist([
                                  'bt',
                                  'country',
                                  'gsm',
                                  'wcdma',
                                  'tdscdma',
                                  'lte',
                                  'cdma',
                                  'wlan',
                                  'gps',
                                ]),
                                v.description(
                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                ),
                              ),
                            ),
                            v.minLength(1),
                          ),
                          v.pipe(
                            v.literal(''),
                            v.description(
                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                            ),
                          ),
                        ]),
                        v.description('Define position methods to be disabled'),
                      ),
                      sensors: v.pipe(
                        v.union([
                          v.pipe(
                            v.literal('all'),
                            v.description(
                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                            ),
                          ),
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist([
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
                                v.description(
                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                ),
                              ),
                            ),
                            v.minLength(1),
                          ),
                          v.pipe(
                            v.literal(''),
                            v.description(
                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                            ),
                          ),
                        ]),
                        v.description('Define sensors to be disabled'),
                      ),
                    }),
                  ),
                  v.description(
                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                  ),
                ),
              ),
              lastModifiedGeofenceTimestamp: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4102448400000)),
                v.description(
                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                ),
              ),
              rate: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      distanceM: v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description(
                          'Send an update if the device has moved farther than the specified distance in meters',
                        ),
                      ),
                      sampleMs: v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description('The rate at which to sample signals in milliseconds'),
                      ),
                      sendMs: v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description('The rate at which to send sample results in milliseconds'),
                      ),
                    }),
                  ),
                  v.description(
                    'This can be used to specify the rates at which the device performs certain tasks.',
                  ),
                ),
              ),
              sensorAlarmConfig: v.optional(
                v.pipe(
                  v.object({
                    alertAccelerationGMax: v.optional(
                      v.pipe(
                        v.number(),
                        v.description('An upper threshold value for acceleration in g-forces.'),
                      ),
                    ),
                    alertAccelerationGMin: v.optional(
                      v.pipe(
                        v.number(),
                        v.description('A lower threshold value for acceleration in g-forces.'),
                      ),
                    ),
                    alertBatteryLevelPMax: v.optional(
                      v.pipe(
                        v.number(),
                        v.description('An upper threshold value for battery level percentage.'),
                      ),
                    ),
                    alertBatteryLevelPMin: v.optional(
                      v.pipe(
                        v.number(),
                        v.description('A lower threshold value for battery level percentage.'),
                      ),
                    ),
                    alertPressureHpaMax: v.optional(
                      v.pipe(
                        v.number(),
                        v.description('An upper threshold value for pressure in hectopascals.'),
                      ),
                    ),
                    alertPressureHpaMin: v.optional(
                      v.pipe(
                        v.number(),
                        v.description('A lower threshold value for pressure in hectopascals.'),
                      ),
                    ),
                    alertRelativeHumidityMax: v.optional(
                      v.pipe(
                        v.number(),
                        v.description('An upper threshold value for relative humidity percentage.'),
                      ),
                    ),
                    alertRelativeHumidityMin: v.optional(
                      v.pipe(
                        v.number(),
                        v.description('A lower threshold value for relative humidity percentage.'),
                      ),
                    ),
                    alertTemperatureCMax: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'An upper threshold value for temperature in degrees Celsius.',
                        ),
                      ),
                    ),
                    alertTemperatureCMin: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'A lower threshold value for temperature in degrees Celsius.',
                        ),
                      ),
                    ),
                    alertTiltDegreeMax: v.optional(
                      v.pipe(
                        v.number(),
                        v.description('An upper threshold value for tilt in degrees.'),
                      ),
                    ),
                    alertTiltDegreeMin: v.optional(
                      v.pipe(
                        v.number(),
                        v.description('A lower threshold value for tilt in degrees.'),
                      ),
                    ),
                    isAttachAlertEnabled: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description('True if attach sensor alert in device is enabled.'),
                    ),
                    isTamperAlertEnabled: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description('True if tamper sensor alert in device is enabled.'),
                    ),
                  }),
                  v.description('The device sensors alarm configuration.\n'),
                ),
              ),
              sensorLoggingConfigurations: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.strictObject({
                        samplingFrequency: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.minValue(1)),
                            v.description(
                              'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                            ),
                          ),
                        ),
                        type: v.pipe(
                          v.picklist([
                            'acceleration',
                            'pressure',
                            'temperature',
                            'humidity',
                            'gnss',
                          ]),
                          v.description('Type of single sensor logging configuration'),
                        ),
                      }),
                    ),
                    v.minLength(0),
                    v.maxLength(5),
                  ),
                  v.description('An array of objects that holds sensor logging configurations'),
                ),
              ),
              sensorLoggingEnabled: v.optional(
                v.pipe(v.boolean(), v.description('Flag that sets sensor logging on or off')),
              ),
              stateVersion: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description(
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                ),
              ),
              syncGeofences: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('A boolean value that sets efficient geofencing on or off'),
                ),
              ),
              wlanConfigurations: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.strictObject({
                        password: v.optional(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                            v.description(
                              "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                            ),
                          ),
                        ),
                        securityMode: v.pipe(
                          v.picklist(['none', 'wpa2psk']),
                          v.description('Selected security mode'),
                        ),
                        ssid: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                          v.description(
                            'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                          ),
                        ),
                        ssidIsHidden: v.optional(
                          v.pipe(v.boolean(), v.description('Flag that informs if SSID is hidden')),
                        ),
                      }),
                    ),
                    v.minLength(0),
                    v.maxLength(10),
                  ),
                  v.description('An array of objects that holds wlan configurations'),
                ),
              ),
              wlanConnectivityEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('A boolean value that sets wlan connectivity on or off'),
                ),
              ),
            }),
            v.description('Contains device configuration settings.\n'),
          ),
          timestamp: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
            ),
          ),
        }),
      ),
      v.description('The desired shadow of the device.\n'),
    ),
    v.pipe(
      v.partial(
        v.object({
          payload: v.pipe(
            v.object({}),
            v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
          ),
          position: v.pipe(
            v.object({
              accuracy: v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.description(
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                ),
              ),
              alt: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                  ),
                ),
              ),
              altaccuracy: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description(
                    "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                  ),
                ),
              ),
              confidence: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                  v.description(
                    'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                  ),
                ),
              ),
              floor: v.optional(
                v.pipe(
                  v.object({
                    id: v.pipe(v.string(), v.description('The building id')),
                    level: v.pipe(
                      v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                      v.description('The floor in the building in integer format'),
                    ),
                    name: v.pipe(v.string(), v.description('The building name')),
                  }),
                  v.description('The building where the measurements were taken'),
                ),
              ),
              heading: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                  v.description(
                    'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                  ),
                ),
              ),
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
              satellitecount: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                  v.description(
                    "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                  ),
                ),
              ),
              speed: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                  ),
                ),
              ),
              timestamp: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description('Timestamp of the position'),
                ),
              ),
              type: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                  ),
                ),
              ),
              wlancount: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                  v.description(
                    "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                  ),
                ),
              ),
            }),
            v.description('The device location'),
          ),
          system: v.pipe(
            v.partial(
              v.object({
                client: v.pipe(
                  v.partial(
                    v.object({
                      accelerometerSensorRange: v.pipe(
                        v.pipe(
                          v.array(
                            v.pipe(v.number(), v.integer(), v.minValue(-1000), v.maxValue(1000)),
                          ),
                          v.maxLength(5),
                        ),
                        v.description(
                          'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                        ),
                      ),
                      diagnosticscode: v.pipe(
                        v.number(),
                        v.description('Device diagnostics code.'),
                      ),
                      diskquota: v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description('Available disk quota in kilobytes.'),
                      ),
                      firmware: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                        v.description('Device firmware version information'),
                      ),
                      hasAccelerometerSensor: v.pipe(
                        v.boolean(),
                        v.description('True if a device has a sensor to measure acceleration.'),
                      ),
                      hasAttachSensor: v.pipe(
                        v.boolean(),
                        v.description(
                          'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                        ),
                      ),
                      hasHumiditySensor: v.pipe(
                        v.boolean(),
                        v.description('True if a device has a sensor to measure humidity.'),
                      ),
                      hasNoBattery: v.pipe(
                        v.boolean(),
                        v.description('False if a device has a battery.'),
                      ),
                      hasPressureSensor: v.pipe(
                        v.boolean(),
                        v.description('True if a device has a sensor to measure pressure.'),
                      ),
                      hasTamperSensor: v.pipe(
                        v.boolean(),
                        v.description(
                          'True if a device has a sensor to detect if device is disassembled.',
                        ),
                      ),
                      hasTemperatureSensor: v.pipe(
                        v.boolean(),
                        v.description('True if a device has a sensor to measure temperature.'),
                      ),
                      homenetwork: v.pipe(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  mcc: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(200),
                                      v.maxValue(999),
                                    ),
                                    v.description('Mobile Country Code'),
                                  ),
                                  mnc: v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                                    v.description('Mobile Network Code'),
                                  ),
                                  nid: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(0),
                                      v.maxValue(65535),
                                    ),
                                    v.description('Network Id, NID'),
                                  ),
                                  sid: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(1),
                                      v.maxValue(32767),
                                    ),
                                    v.description('System Id, SID'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                              ),
                            ),
                          ),
                          v.maxLength(2),
                        ),
                        v.description(
                          'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                        ),
                      ),
                      manufacturer: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                        v.description('Manufacturer of the device (hardware)'),
                      ),
                      model: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                        v.description('Model of the device (hardware)'),
                      ),
                      modules: v.pipe(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  firmwareVersion: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                    v.description('Installed firmware version'),
                                  ),
                                  manufacturer: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                    v.description('Manufacturer name'),
                                  ),
                                  model: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                    v.description('Model or chip name'),
                                  ),
                                }),
                              ),
                              v.description('Software information of an updateable chip.'),
                            ),
                          ),
                          v.maxLength(10),
                        ),
                        v.description('Software information of all updateable chips.'),
                      ),
                      name: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                        v.description('Name of the client software accessing the HERE API'),
                      ),
                      platform: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                        v.description(
                          'Software platform information of the device, for example operating system name and version.',
                        ),
                      ),
                      version: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                        v.description(
                          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Information about the client device.\n'),
                  v.metadata({
                    examples: [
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
                computed: v.pipe(
                  v.partial(
                    v.object({
                      lastMovedTimestamp: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        ),
                      ),
                      moving: v.pipe(
                        v.boolean(),
                        v.description(
                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        ),
                      ),
                      online: v.pipe(
                        v.boolean(),
                        v.description(
                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                        ),
                      ),
                      outlier: v.pipe(
                        v.object({
                          correctedPosition: v.optional(
                            v.pipe(
                              v.object({
                                accuracy: v.pipe(
                                  v.pipe(v.number(), v.minValue(0)),
                                  v.description(
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                  ),
                                ),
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
                                timestamp: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(2),
                                      v.maxValue(4102448400000),
                                    ),
                                    v.description(
                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                    ),
                                  ),
                                ),
                              }),
                              v.description('HERE Tracking estimate of more correct position.'),
                            ),
                          ),
                          reason: v.pipe(
                            v.string(),
                            v.description('Reason why position was considered to be an outlier.'),
                          ),
                        }),
                        v.description(
                          'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description('Values computed by HERE Tracking based on other data available.'),
                ),
                iccid: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                  v.description('SIM card integrated circuit card identifier (ICCID)'),
                ),
                imsi: v.pipe(
                  v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                  v.description("The IMSI of the device's SIM card.\n"),
                  v.metadata({ examples: ['123456789012345'] }),
                ),
                mode: v.pipe(
                  v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                  v.description(
                    "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                  ),
                ),
                phoneNumber: v.pipe(
                  v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                  v.description(
                    'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                  ),
                  v.metadata({ examples: ['+491234567890'] }),
                ),
                reportedSensorData: v.pipe(
                  v.partial(
                    v.object({
                      accelerationG: v.pipe(
                        v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                        v.description('A g-force value of acceleration.'),
                      ),
                      batteryIsCharging: v.pipe(
                        v.boolean(),
                        v.description('True if device battery is charging.'),
                      ),
                      batteryLevel: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                        v.description('A value of percentage battery level.'),
                      ),
                      deviceIsAttached: v.pipe(
                        v.boolean(),
                        v.description('True if device is attached to an object.'),
                      ),
                      deviceIsStationary: v.pipe(
                        v.boolean(),
                        v.description("True if device hasn't detected movement."),
                      ),
                      deviceIsTampered: v.pipe(
                        v.boolean(),
                        v.description('True if device is tampered.'),
                      ),
                      pressureHpa: v.pipe(
                        v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                        v.description('A value of pressure in hectopascal.'),
                      ),
                      relativeHumidity: v.pipe(
                        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                        v.description('A value of relative humidity in percent.'),
                      ),
                      temperatureC: v.pipe(
                        v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                        v.description('A value of temperature in celcius.'),
                      ),
                      tiltDegree: v.pipe(v.number(), v.description('A value of tilt in degrees.')),
                    }),
                  ),
                  v.description('The last known device sensor data reported by the device.\n'),
                ),
                stateVersion: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                  ),
                ),
              }),
            ),
            v.description(
              'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
            ),
          ),
          timestamp: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
            ),
          ),
        }),
      ),
      v.description(
        'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
      ),
    ),
  ]),
  v.metadata({ ref: 'shadowStateResponse' }),
)

export type ShadowStateResponse = v.InferOutput<typeof ShadowStateResponseSchema>

export const ShadowV4Schema = v.pipe(
  v.object({
    appId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(8)),
        v.description('Virtual device application ID, only present when the device is virtual'),
      ),
    ),
    externalId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Virtual device external ID, only present when the device is virtual'),
      ),
    ),
    shadow: v.object({
      desired: v.pipe(
        v.partial(
          v.object({
            payload: v.pipe(
              v.object({}),
              v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
            ),
            system: v.pipe(
              v.object({
                detectOutliers: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('A boolean value that sets outlier detection on or off'),
                  ),
                ),
                disableTracking: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        periods: v.pipe(
                          v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  begin: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description(
                                      'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                    ),
                                  ),
                                  end: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description(
                                      'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.minLength(0),
                            v.maxLength(1),
                          ),
                          v.description(
                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                          ),
                        ),
                        position: v.pipe(
                          v.union([
                            v.pipe(
                              v.literal('all'),
                              v.description(
                                'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                              ),
                            ),
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.picklist([
                                    'bt',
                                    'country',
                                    'gsm',
                                    'wcdma',
                                    'tdscdma',
                                    'lte',
                                    'cdma',
                                    'wlan',
                                    'gps',
                                  ]),
                                  v.description(
                                    'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                  ),
                                ),
                              ),
                              v.minLength(1),
                            ),
                            v.pipe(
                              v.literal(''),
                              v.description(
                                'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                              ),
                            ),
                          ]),
                          v.description('Define position methods to be disabled'),
                        ),
                        sensors: v.pipe(
                          v.union([
                            v.pipe(
                              v.literal('all'),
                              v.description(
                                'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                              ),
                            ),
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.picklist([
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
                                  v.description(
                                    'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                  ),
                                ),
                              ),
                              v.minLength(1),
                            ),
                            v.pipe(
                              v.literal(''),
                              v.description(
                                'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                              ),
                            ),
                          ]),
                          v.description('Define sensors to be disabled'),
                        ),
                      }),
                    ),
                    v.description(
                      'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                    ),
                  ),
                ),
                lastModifiedGeofenceTimestamp: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                  ),
                ),
                rate: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        distanceM: v.pipe(
                          v.pipe(v.number(), v.minValue(0)),
                          v.description(
                            'Send an update if the device has moved farther than the specified distance in meters',
                          ),
                        ),
                        sampleMs: v.pipe(
                          v.pipe(v.number(), v.minValue(0)),
                          v.description('The rate at which to sample signals in milliseconds'),
                        ),
                        sendMs: v.pipe(
                          v.pipe(v.number(), v.minValue(0)),
                          v.description('The rate at which to send sample results in milliseconds'),
                        ),
                      }),
                    ),
                    v.description(
                      'This can be used to specify the rates at which the device performs certain tasks.',
                    ),
                  ),
                ),
                sensorAlarmConfig: v.optional(
                  v.pipe(
                    v.object({
                      alertAccelerationGMax: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('An upper threshold value for acceleration in g-forces.'),
                        ),
                      ),
                      alertAccelerationGMin: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('A lower threshold value for acceleration in g-forces.'),
                        ),
                      ),
                      alertBatteryLevelPMax: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('An upper threshold value for battery level percentage.'),
                        ),
                      ),
                      alertBatteryLevelPMin: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('A lower threshold value for battery level percentage.'),
                        ),
                      ),
                      alertPressureHpaMax: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('An upper threshold value for pressure in hectopascals.'),
                        ),
                      ),
                      alertPressureHpaMin: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('A lower threshold value for pressure in hectopascals.'),
                        ),
                      ),
                      alertRelativeHumidityMax: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'An upper threshold value for relative humidity percentage.',
                          ),
                        ),
                      ),
                      alertRelativeHumidityMin: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'A lower threshold value for relative humidity percentage.',
                          ),
                        ),
                      ),
                      alertTemperatureCMax: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'An upper threshold value for temperature in degrees Celsius.',
                          ),
                        ),
                      ),
                      alertTemperatureCMin: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'A lower threshold value for temperature in degrees Celsius.',
                          ),
                        ),
                      ),
                      alertTiltDegreeMax: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('An upper threshold value for tilt in degrees.'),
                        ),
                      ),
                      alertTiltDegreeMin: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('A lower threshold value for tilt in degrees.'),
                        ),
                      ),
                      isAttachAlertEnabled: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description('True if attach sensor alert in device is enabled.'),
                      ),
                      isTamperAlertEnabled: v.pipe(
                        v.optional(v.boolean(), false),
                        v.description('True if tamper sensor alert in device is enabled.'),
                      ),
                    }),
                    v.description('The device sensors alarm configuration.\n'),
                  ),
                ),
                sensorLoggingConfigurations: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          samplingFrequency: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.minValue(1)),
                              v.description(
                                'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                              ),
                            ),
                          ),
                          type: v.pipe(
                            v.picklist([
                              'acceleration',
                              'pressure',
                              'temperature',
                              'humidity',
                              'gnss',
                            ]),
                            v.description('Type of single sensor logging configuration'),
                          ),
                        }),
                      ),
                      v.minLength(0),
                      v.maxLength(5),
                    ),
                    v.description('An array of objects that holds sensor logging configurations'),
                  ),
                ),
                sensorLoggingEnabled: v.optional(
                  v.pipe(v.boolean(), v.description('Flag that sets sensor logging on or off')),
                ),
                stateVersion: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description(
                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                  ),
                ),
                syncGeofences: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('A boolean value that sets efficient geofencing on or off'),
                  ),
                ),
                wlanConfigurations: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          password: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                              v.description(
                                "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                              ),
                            ),
                          ),
                          securityMode: v.pipe(
                            v.picklist(['none', 'wpa2psk']),
                            v.description('Selected security mode'),
                          ),
                          ssid: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                            v.description(
                              'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                            ),
                          ),
                          ssidIsHidden: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description('Flag that informs if SSID is hidden'),
                            ),
                          ),
                        }),
                      ),
                      v.minLength(0),
                      v.maxLength(10),
                    ),
                    v.description('An array of objects that holds wlan configurations'),
                  ),
                ),
                wlanConnectivityEnabled: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('A boolean value that sets wlan connectivity on or off'),
                  ),
                ),
              }),
              v.description('Contains device configuration settings.\n'),
            ),
            timestamp: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The time of the last update to the desired shadow.\n'),
            ),
          }),
        ),
        v.description('The desired shadow of the device.\n'),
      ),
      reported: v.pipe(
        v.partial(
          v.object({
            payload: v.pipe(
              v.object({}),
              v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
            ),
            position: v.pipe(
              v.object({
                accuracy: v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description(
                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                  ),
                ),
                alt: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                    ),
                  ),
                ),
                altaccuracy: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description(
                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                    ),
                  ),
                ),
                confidence: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
                    v.description(
                      'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                    ),
                  ),
                ),
                floor: v.optional(
                  v.pipe(
                    v.object({
                      id: v.pipe(v.string(), v.description('The building id')),
                      level: v.pipe(
                        v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                        v.description('The floor in the building in integer format'),
                      ),
                      name: v.pipe(v.string(), v.description('The building name')),
                    }),
                    v.description('The building where the measurements were taken'),
                  ),
                ),
                heading: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                    v.description(
                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                    ),
                  ),
                ),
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
                satellitecount: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                    v.description(
                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                    ),
                  ),
                ),
                speed: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                    v.description(
                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                    ),
                  ),
                ),
                timestamp: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Timestamp of the position'),
                  ),
                ),
                type: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                    ),
                  ),
                ),
                wlancount: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
                    v.description(
                      "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                    ),
                  ),
                ),
              }),
              v.description('The device location'),
            ),
            system: v.pipe(
              v.partial(
                v.object({
                  client: v.pipe(
                    v.partial(
                      v.object({
                        accelerometerSensorRange: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(v.number(), v.integer(), v.minValue(-1000), v.maxValue(1000)),
                            ),
                            v.maxLength(5),
                          ),
                          v.description(
                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                          ),
                        ),
                        diagnosticscode: v.pipe(
                          v.number(),
                          v.description('Device diagnostics code.'),
                        ),
                        diskquota: v.pipe(
                          v.pipe(v.number(), v.minValue(0)),
                          v.description('Available disk quota in kilobytes.'),
                        ),
                        firmware: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                          v.description('Device firmware version information'),
                        ),
                        hasAccelerometerSensor: v.pipe(
                          v.boolean(),
                          v.description('True if a device has a sensor to measure acceleration.'),
                        ),
                        hasAttachSensor: v.pipe(
                          v.boolean(),
                          v.description(
                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                          ),
                        ),
                        hasHumiditySensor: v.pipe(
                          v.boolean(),
                          v.description('True if a device has a sensor to measure humidity.'),
                        ),
                        hasNoBattery: v.pipe(
                          v.boolean(),
                          v.description('False if a device has a battery.'),
                        ),
                        hasPressureSensor: v.pipe(
                          v.boolean(),
                          v.description('True if a device has a sensor to measure pressure.'),
                        ),
                        hasTamperSensor: v.pipe(
                          v.boolean(),
                          v.description(
                            'True if a device has a sensor to detect if device is disassembled.',
                          ),
                        ),
                        hasTemperatureSensor: v.pipe(
                          v.boolean(),
                          v.description('True if a device has a sensor to measure temperature.'),
                        ),
                        homenetwork: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    mcc: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(200),
                                        v.maxValue(999),
                                      ),
                                      v.description('Mobile Country Code'),
                                    ),
                                    mnc: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(999),
                                      ),
                                      v.description('Mobile Network Code'),
                                    ),
                                    nid: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(65535),
                                      ),
                                      v.description('Network Id, NID'),
                                    ),
                                    sid: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(1),
                                        v.maxValue(32767),
                                      ),
                                      v.description('System Id, SID'),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                ),
                              ),
                            ),
                            v.maxLength(2),
                          ),
                          v.description(
                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                          ),
                        ),
                        manufacturer: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                          v.description('Manufacturer of the device (hardware)'),
                        ),
                        model: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                          v.description('Model of the device (hardware)'),
                        ),
                        modules: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    firmwareVersion: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                      v.description('Installed firmware version'),
                                    ),
                                    manufacturer: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                      v.description('Manufacturer name'),
                                    ),
                                    model: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                      v.description('Model or chip name'),
                                    ),
                                  }),
                                ),
                                v.description('Software information of an updateable chip.'),
                              ),
                            ),
                            v.maxLength(10),
                          ),
                          v.description('Software information of all updateable chips.'),
                        ),
                        name: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                          v.description('Name of the client software accessing the HERE API'),
                        ),
                        platform: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                          v.description(
                            'Software platform information of the device, for example operating system name and version.',
                          ),
                        ),
                        version: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                          v.description(
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Information about the client device.\n'),
                    v.metadata({
                      examples: [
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
                  computed: v.pipe(
                    v.partial(
                      v.object({
                        lastMovedTimestamp: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                          ),
                        ),
                        moving: v.pipe(
                          v.boolean(),
                          v.description(
                            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                          ),
                        ),
                        online: v.pipe(
                          v.boolean(),
                          v.description(
                            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                          ),
                        ),
                        outlier: v.pipe(
                          v.object({
                            correctedPosition: v.optional(
                              v.pipe(
                                v.object({
                                  accuracy: v.pipe(
                                    v.pipe(v.number(), v.minValue(0)),
                                    v.description(
                                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                    ),
                                  ),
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
                                  timestamp: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                      v.description('Timestamp for the corrected position'),
                                    ),
                                  ),
                                }),
                                v.description('HERE Tracking estimate of more correct position.'),
                              ),
                            ),
                            reason: v.pipe(
                              v.string(),
                              v.description('Reason why position was considered to be an outlier.'),
                            ),
                          }),
                          v.description(
                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Values computed by HERE Tracking based on other data available.',
                    ),
                  ),
                  iccid: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
                    v.description('SIM card integrated circuit card identifier (ICCID)'),
                  ),
                  imsi: v.pipe(
                    v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
                    v.description("The IMSI of the device's SIM card.\n"),
                    v.metadata({ examples: ['123456789012345'] }),
                  ),
                  mode: v.pipe(
                    v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
                    v.description(
                      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                    ),
                  ),
                  phoneNumber: v.pipe(
                    v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
                    v.description(
                      'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                    ),
                    v.metadata({ examples: ['+491234567890'] }),
                  ),
                  reportedSensorData: v.pipe(
                    v.partial(
                      v.object({
                        accelerationG: v.pipe(
                          v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                          v.description('A g-force value of acceleration.'),
                        ),
                        batteryIsCharging: v.pipe(
                          v.boolean(),
                          v.description('True if device battery is charging.'),
                        ),
                        batteryLevel: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                          v.description('A value of percentage battery level.'),
                        ),
                        deviceIsAttached: v.pipe(
                          v.boolean(),
                          v.description('True if device is attached to an object.'),
                        ),
                        deviceIsStationary: v.pipe(
                          v.boolean(),
                          v.description("True if device hasn't detected movement."),
                        ),
                        deviceIsTampered: v.pipe(
                          v.boolean(),
                          v.description('True if device is tampered.'),
                        ),
                        pressureHpa: v.pipe(
                          v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                          v.description('A value of pressure in hectopascal.'),
                        ),
                        relativeHumidity: v.pipe(
                          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                          v.description('A value of relative humidity in percent.'),
                        ),
                        temperatureC: v.pipe(
                          v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                          v.description('A value of temperature in celcius.'),
                        ),
                        tiltDegree: v.pipe(
                          v.number(),
                          v.description('A value of tilt in degrees.'),
                        ),
                      }),
                    ),
                    v.description('The last known device sensor data reported by the device.\n'),
                  ),
                  stateVersion: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                    v.description(
                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    ),
                  ),
                }),
              ),
              v.description(
                'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
              ),
            ),
            timestamp: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('This describes when the reported measurements were taken.\n'),
            ),
          }),
        ),
        v.description(
          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
        ),
      ),
    }),
    trackingId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'shadowV4' }),
)

export type ShadowV4 = v.InferOutput<typeof ShadowV4Schema>

export const ShadowsUpdateBodySchema = v.pipe(
  v.strictObject({
    desired: v.pipe(
      v.partial(
        v.strictObject({
          payload: v.pipe(
            v.object({}),
            v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
          ),
          system: v.pipe(
            v.partial(
              v.strictObject({
                detectOutliers: v.pipe(
                  v.boolean(),
                  v.description('A boolean value that sets outlier detection on or off'),
                ),
                disableTracking: v.pipe(
                  v.partial(
                    v.object({
                      periods: v.pipe(
                        v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                begin: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(2),
                                    v.maxValue(4102448400000),
                                  ),
                                  v.description(
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                  ),
                                ),
                                end: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(2),
                                    v.maxValue(4102448400000),
                                  ),
                                  v.description(
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.minLength(0),
                          v.maxLength(1),
                        ),
                        v.description(
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                        ),
                      ),
                      position: v.pipe(
                        v.union([
                          v.pipe(
                            v.literal('all'),
                            v.description(
                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                            ),
                          ),
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist([
                                  'bt',
                                  'country',
                                  'gsm',
                                  'wcdma',
                                  'tdscdma',
                                  'lte',
                                  'cdma',
                                  'wlan',
                                  'gps',
                                ]),
                                v.description(
                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                ),
                              ),
                            ),
                            v.minLength(1),
                          ),
                          v.pipe(
                            v.literal(''),
                            v.description(
                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                            ),
                          ),
                        ]),
                        v.description('Define position methods to be disabled'),
                      ),
                      sensors: v.pipe(
                        v.union([
                          v.pipe(
                            v.literal('all'),
                            v.description(
                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                            ),
                          ),
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist([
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
                                v.description(
                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                ),
                              ),
                            ),
                            v.minLength(1),
                          ),
                          v.pipe(
                            v.literal(''),
                            v.description(
                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                            ),
                          ),
                        ]),
                        v.description('Define sensors to be disabled'),
                      ),
                    }),
                  ),
                  v.description(
                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                  ),
                ),
                rate: v.pipe(
                  v.partial(
                    v.object({
                      distanceM: v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description(
                          'Send an update if the device has moved farther than the specified distance in meters',
                        ),
                      ),
                      sampleMs: v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description('The rate at which to sample signals in milliseconds'),
                      ),
                      sendMs: v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description('The rate at which to send sample results in milliseconds'),
                      ),
                    }),
                  ),
                  v.description(
                    'This can be used to specify the rates at which the device performs certain tasks.',
                  ),
                ),
                sensorLoggingConfigurations: v.pipe(
                  v.pipe(
                    v.array(
                      v.strictObject({
                        samplingFrequency: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.minValue(1)),
                            v.description(
                              'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                            ),
                          ),
                        ),
                        type: v.pipe(
                          v.picklist([
                            'acceleration',
                            'pressure',
                            'temperature',
                            'humidity',
                            'gnss',
                          ]),
                          v.description('Type of single sensor logging configuration'),
                        ),
                      }),
                    ),
                    v.minLength(0),
                    v.maxLength(5),
                  ),
                  v.description('An array of objects that holds sensor logging configurations'),
                ),
                sensorLoggingEnabled: v.pipe(
                  v.boolean(),
                  v.description('Flag that sets sensor logging on or off'),
                ),
                syncGeofences: v.pipe(
                  v.boolean(),
                  v.description('A boolean value that sets efficient geofencing on or off'),
                ),
                wlanConfigurations: v.pipe(
                  v.pipe(
                    v.array(
                      v.strictObject({
                        password: v.optional(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                            v.description(
                              "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                            ),
                          ),
                        ),
                        securityMode: v.pipe(
                          v.picklist(['none', 'wpa2psk']),
                          v.description('Selected security mode'),
                        ),
                        ssid: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                          v.description(
                            'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                          ),
                        ),
                        ssidIsHidden: v.optional(
                          v.pipe(v.boolean(), v.description('Flag that informs if SSID is hidden')),
                        ),
                      }),
                    ),
                    v.minLength(0),
                    v.maxLength(10),
                  ),
                  v.description('An array of objects that holds wlan configurations'),
                ),
                wlanConnectivityEnabled: v.pipe(
                  v.boolean(),
                  v.description('A boolean value that sets wlan connectivity on or off'),
                ),
              }),
            ),
            v.description(
              'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
            ),
          ),
        }),
      ),
      v.description('The desired shadow of the device.\n'),
    ),
  }),
  v.metadata({ ref: 'shadowsUpdateBody' }),
)

export type ShadowsUpdateBody = v.InferOutput<typeof ShadowsUpdateBodySchema>

export const ShipmentSchema = v.pipe(
  v.pipe(
    v.object({
      shipmentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Shipment ID'),
      ),
    }),
    v.description('Response body contains a single shipment object.\n'),
  ),
  v.metadata({ ref: 'shipment' }),
)

export type Shipment = v.InferOutput<typeof ShipmentSchema>

export const ShipmentDescriptionSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Description of the shipment')),
  v.metadata({ ref: 'shipmentDescription' }),
)

export type ShipmentDescription = v.InferOutput<typeof ShipmentDescriptionSchema>

export const ShipmentFromBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      autoStart: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the shipment'),
        ),
      ),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the shipment')),
      ),
      providedEta: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ETA for the shipment'),
        ),
      ),
      providedEtd: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ETD for the shipment'),
        ),
      ),
      ruleIds: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Must be a valid UUIDv4.\n'),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('Array of `ruleId`s to associate with the shipment'),
        ),
      ),
      segments: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.strictObject({
                description: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1000)),
                    v.description('Description of the segment'),
                  ),
                ),
                destination: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('Destination location of this segment'),
                ),
                name: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(50)),
                    v.description('Name of the segment'),
                  ),
                ),
                origin: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('Origin location of this segment'),
                ),
                providedEta: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('ETA for the segment'),
                  ),
                ),
                providedEtd: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('ETD for the segment'),
                  ),
                ),
                trackingId: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description('ID of the tracking device that produces data for this segment'),
                  ),
                ),
                transportMode: v.pipe(
                  v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                  v.description('Transport mode of the segment'),
                ),
              }),
              v.description('A segment of a shipment.'),
              v.metadata({
                examples: [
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
            ),
          ),
          v.minLength(1),
          v.maxLength(20),
        ),
        v.description('Array of objects each defining the origin and destination of the segment'),
      ),
      subShipment: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Flag telling if shipment is a subShipment.'),
      ),
    }),
    v.description('Body for creating a shipment'),
    v.metadata({
      examples: [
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
  ),
  v.metadata({ ref: 'shipmentFromBody' }),
)

export type ShipmentFromBody = v.InferOutput<typeof ShipmentFromBodySchema>

export const ShipmentFromPlanSchema = v.pipe(
  v.pipe(
    v.strictObject({
      shipmentDeparture: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
          ),
        ),
      ),
      shipmentPlanId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Shipment plan ID'),
      ),
    }),
    v.description('Create shipment from an existing shipment plan'),
    v.metadata({
      examples: [
        {
          shipmentDeparture: '2020-10-23T11:40:01Z',
          shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'shipmentFromPlan' }),
)

export type ShipmentFromPlan = v.InferOutput<typeof ShipmentFromPlanSchema>

export const ShipmentIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ),
    v.description('Shipment ID'),
  ),
  v.metadata({ ref: 'shipmentId' }),
)

export type ShipmentId = v.InferOutput<typeof ShipmentIdSchema>

export const ShipmentIdsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Shipment ID'),
      ),
    ),
    v.description('Array of shipment IDs'),
  ),
  v.metadata({ ref: 'shipmentIds' }),
)

export type ShipmentIds = v.InferOutput<typeof ShipmentIdsSchema>

export const ShipmentNameSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the shipment')),
  v.metadata({ ref: 'shipmentName' }),
)

export type ShipmentName = v.InferOutput<typeof ShipmentNameSchema>

export const ShipmentPlanIdsSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment plan ID'),
        ),
      ),
      v.minLength(1),
      v.maxLength(100),
    ),
    v.description(
      'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
    ),
  ),
  v.metadata({ ref: 'shipmentPlanIds' }),
)

export type ShipmentPlanIds = v.InferOutput<typeof ShipmentPlanIdsSchema>

export const ShipmentReportErrorSchema = v.pipe(
  v.object({
    code: v.pipe(v.pipe(v.number(), v.integer()), v.description('An HTTP status code')),
    details: v.optional(
      v.pipe(
        v.any(),
        v.description('An optional object containing more information about the error'),
      ),
    ),
    error: v.pipe(v.string(), v.description('An HTTP error description')),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('An error ID that allows you to trace the error details'),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Descriptive text that explains the error')),
    ),
  }),
  v.metadata({ ref: 'shipmentReportError' }),
)

export type ShipmentReportError = v.InferOutput<typeof ShipmentReportErrorSchema>

export const ShipmentReportIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
    ),
    v.description('Shipment report ID'),
  ),
  v.metadata({ ref: 'shipmentReportId' }),
)

export type ShipmentReportId = v.InferOutput<typeof ShipmentReportIdSchema>

export const ShipmentReportStatusSchema = v.pipe(
  v.picklist(['completed', 'failed', 'ongoing', 'pending']),
  v.metadata({ ref: 'shipmentReportStatus' }),
)

export type ShipmentReportStatus = v.InferOutput<typeof ShipmentReportStatusSchema>

export const ShipmentRulesBodySchema = v.pipe(
  v.strictObject({
    geofenceIds: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID'),
          ),
        ),
        v.maxLength(15),
      ),
      v.description('Array of geofence IDs'),
    ),
    ruleIds: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Must be a valid UUIDv4.\n'),
          ),
        ),
        v.maxLength(15),
      ),
      v.description('Array of rule IDs'),
    ),
  }),
  v.metadata({ ref: 'shipmentRulesBody' }),
)

export type ShipmentRulesBody = v.InferOutput<typeof ShipmentRulesBodySchema>

export const ShipmentScheduleCountSchema = v.pipe(
  v.intersect([
    v.object({
      SHIPMENT_DELAYED: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      SHIPMENT_EARLY: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      SHIPMENT_ON_TIME: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      eventSource: v.literal('shipmentSchedule'),
    }),
    v.object({
      ruleId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      total: v.pipe(
        v.number(),
        v.description('Number of devices associated to the respective rule or rules.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'shipmentScheduleCount' }),
)

export type ShipmentScheduleCount = v.InferOutput<typeof ShipmentScheduleCountSchema>

export const ShipmentStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
    v.description('Status of the shipment'),
  ),
  v.metadata({ ref: 'shipmentStatus' }),
)

export type ShipmentStatus = v.InferOutput<typeof ShipmentStatusSchema>

export const StartIndexSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
    v.description('Start of returned block from a list. Default 0.'),
  ),
  v.metadata({ ref: 'startIndex' }),
)

export type StartIndex = v.InferOutput<typeof StartIndexSchema>

export const StartedAfterSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
    ),
  ),
  v.metadata({ ref: 'startedAfter' }),
)

export type StartedAfter = v.InferOutput<typeof StartedAfterSchema>

export const StartedBeforeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
    ),
  ),
  v.metadata({ ref: 'startedBefore' }),
)

export type StartedBefore = v.InferOutput<typeof StartedBeforeSchema>

export const StatusSchema = v.pipe(
  v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
  v.metadata({ ref: 'status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const StatusResponseJsonSchema = v.pipe(
  v.intersect([
    v.object({
      count: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 1000),
        v.description('The number of items in the response.'),
      ),
      pageToken: v.optional(
        v.pipe(
          v.string(),
          v.description('A token that can be used to retrieve the next page of the response.'),
        ),
      ),
    }),
    v.partial(
      v.object({
        data: v.array(
          v.union([
            v.intersect([
              v.object({
                ruleId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                ),
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  ),
                ),
              }),
              v.object({
                eventSource: v.pipe(
                  v.picklist(['attach', 'tamper', 'online']),
                  v.description('The event source rule type.\n'),
                ),
                eventType: v.picklist(['FALSE_TO_TRUE', 'TRUE_TO_FALSE']),
              }),
            ]),
            v.intersect([
              v.object({
                ruleId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                ),
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  ),
                ),
              }),
              v.object({
                eventSource: v.pipe(
                  v.picklist(['battery', 'humidity', 'pressure', 'temperature']),
                  v.description('The event source rule type.\n'),
                ),
                eventType: v.picklist(['BELOW_RANGE', 'IN_RANGE', 'ABOVE_RANGE']),
              }),
            ]),
            v.intersect([
              v.object({
                ruleId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                ),
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  ),
                ),
              }),
              v.object({
                eventSource: v.pipe(
                  v.literal('acceleration'),
                  v.description('The event source: acceleration rule\n'),
                ),
                eventType: v.literal('EVENT'),
              }),
            ]),
            v.intersect([
              v.object({
                ruleId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                ),
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  ),
                ),
              }),
              v.object({
                eventSource: v.pipe(
                  v.literal('geofence'),
                  v.description('The event source: geofence rule\n'),
                ),
                eventType: v.picklist(['INSIDE_GEOFENCE', 'OUTSIDE_GEOFENCE']),
              }),
            ]),
            v.intersect([
              v.object({
                ruleId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                ),
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  ),
                ),
              }),
              v.object({
                eventSource: v.pipe(
                  v.literal('dwelling'),
                  v.description('The event source: dwelling rule\n'),
                ),
                eventType: v.picklist(['DWELLING_STARTED', 'DWELLING_ENDED']),
                geofenceId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('An ID of a geofence that triggered the dwelling event\n'),
                ),
              }),
            ]),
            v.intersect([
              v.object({
                ruleId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                ),
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  ),
                ),
              }),
              v.object({
                eventSource: v.pipe(
                  v.literal('detention'),
                  v.description('The event source: detention rule\n'),
                ),
                eventType: v.picklist(['DETENTION_STARTED', 'DETENTION_ENDED']),
              }),
            ]),
            v.intersect([
              v.object({
                ruleId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                ),
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  ),
                ),
              }),
              v.object({
                eventSource: v.pipe(
                  v.literal('utilization'),
                  v.description('The event source: utilization rule\n'),
                ),
                eventType: v.picklist(['UTILIZED', 'UNUTILIZED']),
              }),
            ]),
            v.partial(
              v.object({
                eventSource: v.pipe(
                  v.literal('stock'),
                  v.description('The event source: stock rule\n'),
                ),
                eventType: v.pipe(
                  v.picklist(['OVERSTOCK', 'NORMAL_VOLUME', 'UNDERSTOCK']),
                  v.description(
                    'The "OVERSTOCK" type - Events are triggered when the number of assets\nis over a maximum stock volume.\n\nThe "UNDERSTOCK" type - Events are triggered when the number of assets\nis under a minimum stock volume.\n\nThe "NORMAL_VOLUME" type - Events are triggered when the number of assets\nis between the minimum stock volume and the maximum stock volume.\n',
                  ),
                ),
                ruleId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                ),
              }),
            ),
            v.intersect([
              v.object({
                ruleId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                  v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                ),
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  ),
                ),
              }),
              v.object({
                eventSource: v.literal('shipmentSchedule'),
                eventType: v.picklist(['SHIPMENT_EARLY', 'SHIPMENT_ON_TIME', 'SHIPMENT_DELAYED']),
                segmentId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('An ID of the segment where the schedule deviation was detected\n'),
                ),
                segmentStatus: v.pipe(
                  v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
                  v.description('Status of the segment.'),
                ),
              }),
            ]),
          ]),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'statusResponseJson' }),
)

export type StatusResponseJson = v.InferOutput<typeof StatusResponseJsonSchema>

export const StorageSchema = v.pipe(
  v.pipe(
    v.picklist(['aliases', 'labels', 'metadata']),
    v.description('Which data storage API has the given key and value.'),
  ),
  v.metadata({ ref: 'storage' }),
)

export type Storage = v.InferOutput<typeof StorageSchema>

export const SubShipmentSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Flag telling if shipment is a subShipment.')),
  v.metadata({ ref: 'subShipment' }),
)

export type SubShipment = v.InferOutput<typeof SubShipmentSchema>

export const SucceededSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of devices for which all planned upload operations succeeded.'),
  ),
  v.metadata({ ref: 'succeeded' }),
)

export type Succeeded = v.InferOutput<typeof SucceededSchema>

export const TagLabelsSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.array(v.pipe(v.string(), v.description('Arbitrary tag to be assigned to the device'))),
      v.maxLength(10),
    ),
    v.description('Arbitrary tags to be assigned to the device'),
  ),
  v.metadata({ ref: 'tagLabels' }),
)

export type TagLabels = v.InferOutput<typeof TagLabelsSchema>

export const TelemetrySchema = v.pipe(
  v.object({
    payload: v.optional(
      v.pipe(
        v.object({}),
        v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
      ),
    ),
    position: v.optional(
      v.pipe(
        v.object({
          accuracy: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description(
              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
            ),
          ),
          alt: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
              ),
            ),
          ),
          altaccuracy: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
              ),
            ),
          ),
          confidence: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(95)),
              v.description(
                'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
              ),
            ),
          ),
          floor: v.optional(
            v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('The building id')),
                level: v.pipe(
                  v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                  v.description('The floor in the building in integer format'),
                ),
                name: v.pipe(v.string(), v.description('The building name')),
              }),
              v.description('The building where the measurements were taken'),
            ),
          ),
          heading: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
              v.description(
                'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
              ),
            ),
          ),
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
          satellitecount: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
              v.description(
                "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
              ),
            ),
          ),
          speed: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
              ),
            ),
          ),
          timestamp: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
              v.description('Timestamp of the position'),
            ),
          ),
          type: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
              ),
            ),
          ),
          wlancount: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(254)),
              v.description(
                "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
              ),
            ),
          ),
        }),
        v.description('The device location'),
      ),
    ),
    scan: v.optional(
      v.pipe(
        v.partial(
          v.object({
            bt: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      eddystoneId: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.codePoints(24)),
                          v.description(
                            'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                          ),
                        ),
                      ),
                      iBeaconId: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.codePoints(28)),
                          v.description(
                            'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                          ),
                        ),
                      ),
                      mac: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                            ),
                          ),
                          v.description(
                            'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                          ),
                        ),
                      ),
                      rss: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                        v.description('Received signal strength (dBm) at the terminal'),
                      ),
                      timestamp: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Time of the measurement (UTC)'),
                        ),
                      ),
                    }),
                    v.description(
                      'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                    ),
                  ),
                ),
                v.maxLength(128),
              ),
              v.description('Bluetooth access points'),
            ),
            cdma: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      baselat: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                          v.description('Base station latitude (Optional)'),
                        ),
                      ),
                      baselng: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                          v.description('Base station longitude (Optional)'),
                        ),
                      ),
                      bsid: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                        v.description('Base Station ID, BID'),
                      ),
                      channel: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2047)),
                          v.description(
                            'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                          ),
                        ),
                      ),
                      nid: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                        v.description('Network Id, NID'),
                      ),
                      nmr: v.optional(
                        v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  bsid: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(65535),
                                      ),
                                      v.description('Base Station ID (Optional)'),
                                    ),
                                  ),
                                  channel: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(0),
                                      v.maxValue(2047),
                                    ),
                                    v.description('CDMA channel frequency'),
                                  ),
                                  frequency: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(2047),
                                      ),
                                      v.description("Deprecated. Use 'channel' instead."),
                                    ),
                                  ),
                                  pilotpower: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-142),
                                        v.maxValue(-49),
                                      ),
                                      v.description(
                                        'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                                      ),
                                    ),
                                  ),
                                  pnoffset: v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
                                    v.description('Pseudonoise offset'),
                                  ),
                                }),
                                v.description('CDMA Network measurement'),
                              ),
                            ),
                            v.maxLength(32),
                          ),
                          v.description('CDMA Network measurements (Optional)'),
                        ),
                      ),
                      pilotpower: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(-142), v.maxValue(-49)),
                          v.description(
                            'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                          ),
                        ),
                      ),
                      pnoffset: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
                          v.description(
                            'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                          ),
                        ),
                      ),
                      rz: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4095)),
                          v.description('Registration zone (Optional)'),
                        ),
                      ),
                      sid: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767)),
                        v.description('System Id, SID'),
                      ),
                      timestamp: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Time of the cell measurement (UTC) (Optional)'),
                        ),
                      ),
                    }),
                    v.description('CDMA measurement'),
                  ),
                ),
                v.maxLength(16),
              ),
              v.description('CDMA cells'),
            ),
            country: v.pipe(
              v.object({
                mcc: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                  v.description('Mobile Country Code'),
                ),
              }),
              v.description(
                'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
              ),
            ),
            gps: v.pipe(
              v.object({
                accuracy: v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description(
                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                  ),
                ),
                alt: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                    ),
                  ),
                ),
                altaccuracy: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description(
                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                    ),
                  ),
                ),
                heading: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(359)),
                    v.description(
                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                    ),
                  ),
                ),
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
                satellitecount: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
                    v.description(
                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                    ),
                  ),
                ),
                speed: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                    v.description(
                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                    ),
                  ),
                ),
                timestamp: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
                    v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                  ),
                ),
              }),
              v.description(
                "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
              ),
            ),
            gsm: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      bcch: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1023)),
                          v.description(
                            'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                          ),
                        ),
                      ),
                      bsic: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
                          v.description(
                            'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                          ),
                        ),
                      ),
                      cid: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                        v.description(
                          'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                        ),
                      ),
                      lac: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                        v.description('Location Area Code'),
                      ),
                      mcc: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                        v.description('Mobile Country Code'),
                      ),
                      mnc: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                        v.description('Mobile Network Code'),
                      ),
                      nmr: v.optional(
                        v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  bcch: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(0),
                                      v.maxValue(1023),
                                    ),
                                    v.description(
                                      'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                                    ),
                                  ),
                                  bsic: v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
                                    v.description(
                                      'Base Station Identity Code (for instance, color code)',
                                    ),
                                  ),
                                  cid: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(65535),
                                      ),
                                      v.description('Cell Identifier (Optional)'),
                                    ),
                                  ),
                                  lac: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(1),
                                        v.maxValue(65535),
                                      ),
                                      v.description('Location Area Code (Optional)'),
                                    ),
                                  ),
                                  rxlevel: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-110),
                                        v.maxValue(-25),
                                      ),
                                      v.description(
                                        'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('GSM Network measurement'),
                              ),
                            ),
                            v.maxLength(16),
                          ),
                          v.description('Network measurements (Optional)'),
                        ),
                      ),
                      rxlevel: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(-110), v.maxValue(-25)),
                          v.description(
                            'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                          ),
                        ),
                      ),
                      ta: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(63)),
                          v.description(
                            'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                          ),
                        ),
                      ),
                      timestamp: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Time of the cell measurement (UTC) (Optional)'),
                        ),
                      ),
                    }),
                    v.description('GSM measurement'),
                  ),
                ),
                v.maxLength(16),
              ),
              v.description('GSM cells (GERAN)'),
            ),
            lte: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      cid: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
                        v.description(
                          'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                        ),
                      ),
                      earfcn: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                          v.description(
                            'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                          ),
                        ),
                      ),
                      mcc: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                        v.description('Mobile Country Code'),
                      ),
                      mnc: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                        v.description('Mobile Network Code'),
                      ),
                      nmr: v.optional(
                        v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  cid: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(268435455),
                                      ),
                                      v.description('E-UTRA Cell Identifier (Optional)'),
                                    ),
                                  ),
                                  earfcn: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(0),
                                      v.maxValue(65535),
                                    ),
                                    v.description('Evolved Absolute Radio Frequency Channel'),
                                  ),
                                  pci: v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(503)),
                                    v.description('Physical Cell Identity'),
                                  ),
                                  rsrp: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-140),
                                        v.maxValue(-44),
                                      ),
                                      v.description(
                                        'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                                      ),
                                    ),
                                  ),
                                  rsrq: v.optional(
                                    v.pipe(
                                      v.pipe(v.number(), v.minValue(-19.5), v.maxValue(-3)),
                                      v.description(
                                        'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('LTE Network measurement'),
                              ),
                            ),
                            v.maxLength(16),
                          ),
                          v.description('Network measurements (Optional)'),
                        ),
                      ),
                      pci: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(503)),
                          v.description(
                            'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                          ),
                        ),
                      ),
                      rsrp: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(-140), v.maxValue(-44)),
                          v.description(
                            'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                          ),
                        ),
                      ),
                      rsrq: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.minValue(-19.5), v.maxValue(-3)),
                          v.description(
                            'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                          ),
                        ),
                      ),
                      ta: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1282)),
                          v.description(
                            'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                          ),
                        ),
                      ),
                      tac: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                          v.description('Tracking Area Code (Optional)'),
                        ),
                      ),
                      timestamp: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Time of the cell measurement (UTC) (Optional)'),
                        ),
                      ),
                    }),
                    v.description('LTE measurement'),
                  ),
                ),
                v.maxLength(16),
              ),
              v.description('LTE cells (E-UTRA, 4G)'),
            ),
            tdscdma: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      cellparams: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127)),
                          v.description(
                            'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                          ),
                        ),
                      ),
                      cid: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
                        v.description(
                          'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                        ),
                      ),
                      lac: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                          v.description('Location Area Code (Optional)'),
                        ),
                      ),
                      mcc: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                        v.description('Mobile Country Code'),
                      ),
                      mnc: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                        v.description('Mobile Network Code'),
                      ),
                      nmr: v.optional(
                        v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  cellparams: v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(127)),
                                    v.description('Cell Parameters ID (CDMA Spreading Code ID)'),
                                  ),
                                  cid: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(268435455),
                                      ),
                                      v.description('Cell Identifier (uc-id) (Optional)'),
                                    ),
                                  ),
                                  pathloss: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(46),
                                        v.maxValue(158),
                                      ),
                                      v.description(
                                        'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                                      ),
                                    ),
                                  ),
                                  rscp: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-120),
                                        v.maxValue(-25),
                                      ),
                                      v.description(
                                        'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                      ),
                                    ),
                                  ),
                                  uarfcn: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(0),
                                      v.maxValue(16383),
                                    ),
                                    v.description('Carrier frequency of a UTRA-TDD Serving Cell'),
                                  ),
                                }),
                                v.description('TD-SCDMA Network measurement'),
                              ),
                            ),
                            v.maxLength(256),
                          ),
                          v.description(
                            'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                          ),
                        ),
                      ),
                      pathloss: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(46), v.maxValue(158)),
                          v.description(
                            'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                          ),
                        ),
                      ),
                      rscp: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(-120), v.maxValue(-25)),
                          v.description(
                            'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          ),
                        ),
                      ),
                      ta: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1530)),
                          v.description(
                            'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                          ),
                        ),
                      ),
                      timestamp: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Time of the cell measurement (UTC) (Optional)'),
                        ),
                      ),
                      uarfcn: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
                          v.description(
                            'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                          ),
                        ),
                      ),
                    }),
                    v.description('TD-SCDMA measurement'),
                  ),
                ),
                v.maxLength(16),
              ),
              v.description('TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)'),
            ),
            wcdma: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      cid: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(268435455)),
                        v.description(
                          'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                        ),
                      ),
                      lac: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                          v.description('Location Area Code (Optional)'),
                        ),
                      ),
                      mcc: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                        v.description('Mobile Country Code'),
                      ),
                      mnc: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                        v.description('Mobile Network Code'),
                      ),
                      nmr: v.optional(
                        v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  cid: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(0),
                                        v.maxValue(268435455),
                                      ),
                                      v.description('UTRAN Cell Identifier (uc-id) (Optional)'),
                                    ),
                                  ),
                                  pathloss: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(46),
                                        v.maxValue(158),
                                      ),
                                      v.description('UTRAN path loss (dB) (Optional).'),
                                    ),
                                  ),
                                  psc: v.pipe(
                                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
                                    v.description(
                                      'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                                    ),
                                  ),
                                  rscp: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(-120),
                                        v.maxValue(-25),
                                      ),
                                      v.description(
                                        'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                                      ),
                                    ),
                                  ),
                                  uarfcndl: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(0),
                                      v.maxValue(16383),
                                    ),
                                    v.description('Downlink frequency of a UTRA-FDD Serving Cell'),
                                  ),
                                }),
                                v.description('WCDMA Network measurement'),
                              ),
                            ),
                            v.maxLength(256),
                          ),
                          v.description(
                            'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                          ),
                        ),
                      ),
                      pathloss: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(46), v.maxValue(158)),
                          v.description('UTRAN path loss (dB) (Optional).'),
                        ),
                      ),
                      psc: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(511)),
                          v.description(
                            'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                          ),
                        ),
                      ),
                      rscp: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(-120), v.maxValue(-25)),
                          v.description(
                            'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          ),
                        ),
                      ),
                      timestamp: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Time of the cell measurement (UTC) (Optional)'),
                        ),
                      ),
                      uarfcndl: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16383)),
                          v.description(
                            'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                          ),
                        ),
                      ),
                    }),
                    v.description('WCDMA measurement'),
                  ),
                ),
                v.maxLength(16),
              ),
              v.description('WCDMA cells (UTRA-FDD, 3G UMTS)'),
            ),
            wlan: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.object({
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
                      powrx: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                          v.description('Received signal level (dBm) at the terminal (Optional)'),
                        ),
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
                v.maxLength(128),
              ),
              v.description('WLAN access points'),
            ),
          }),
        ),
        v.description('Radio measurements used for positioning or radio map contribution.\n'),
      ),
    ),
    system: v.optional(
      v.pipe(
        v.partial(
          v.object({
            client: v.pipe(
              v.partial(
                v.object({
                  accelerometerSensorRange: v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(-1000), v.maxValue(1000))),
                      v.maxLength(5),
                    ),
                    v.description(
                      'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                    ),
                  ),
                  diagnosticscode: v.pipe(v.number(), v.description('Device diagnostics code.')),
                  diskquota: v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description('Available disk quota in kilobytes.'),
                  ),
                  firmware: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                    v.description('Device firmware version information'),
                  ),
                  hasAccelerometerSensor: v.pipe(
                    v.boolean(),
                    v.description('True if a device has a sensor to measure acceleration.'),
                  ),
                  hasAttachSensor: v.pipe(
                    v.boolean(),
                    v.description(
                      'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                    ),
                  ),
                  hasHumiditySensor: v.pipe(
                    v.boolean(),
                    v.description('True if a device has a sensor to measure humidity.'),
                  ),
                  hasNoBattery: v.pipe(
                    v.boolean(),
                    v.description('False if a device has a battery.'),
                  ),
                  hasPressureSensor: v.pipe(
                    v.boolean(),
                    v.description('True if a device has a sensor to measure pressure.'),
                  ),
                  hasTamperSensor: v.pipe(
                    v.boolean(),
                    v.description(
                      'True if a device has a sensor to detect if device is disassembled.',
                    ),
                  ),
                  hasTemperatureSensor: v.pipe(
                    v.boolean(),
                    v.description('True if a device has a sensor to measure temperature.'),
                  ),
                  homenetwork: v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              mcc: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(999)),
                                v.description('Mobile Country Code'),
                              ),
                              mnc: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
                                v.description('Mobile Network Code'),
                              ),
                              nid: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
                                v.description('Network Id, NID'),
                              ),
                              sid: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767)),
                                v.description('System Id, SID'),
                              ),
                            }),
                          ),
                          v.description(
                            'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                          ),
                        ),
                      ),
                      v.maxLength(2),
                    ),
                    v.description(
                      'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                    ),
                  ),
                  manufacturer: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                    v.description('Manufacturer of the device (hardware)'),
                  ),
                  model: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description('Model of the device (hardware)'),
                  ),
                  modules: v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              firmwareVersion: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                                v.description('Installed firmware version'),
                              ),
                              manufacturer: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
                                v.description('Manufacturer name'),
                              ),
                              model: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                v.description('Model or chip name'),
                              ),
                            }),
                          ),
                          v.description('Software information of an updateable chip.'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Software information of all updateable chips.'),
                  ),
                  name: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                    v.description('Name of the client software accessing the HERE API'),
                  ),
                  platform: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
                    v.description(
                      'Software platform information of the device, for example operating system name and version.',
                    ),
                  ),
                  version: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(60)),
                    v.description(
                      'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                    ),
                  ),
                }),
              ),
              v.description('Information about the client device.\n'),
              v.metadata({
                examples: [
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
            iccid: v.pipe(
              v.pipe(v.string(), v.minCodePoints(18), v.maxCodePoints(22)),
              v.description('SIM card integrated circuit card identifier (ICCID)'),
            ),
            imsi: v.pipe(
              v.pipe(v.string(), v.regex(/^[0-9]{1,15}$/)),
              v.description("The IMSI of the device's SIM card.\n"),
              v.metadata({ examples: ['123456789012345'] }),
            ),
            mode: v.pipe(
              v.picklist(['unknown', 'normal', 'flight', 'transport', 'sleep']),
              v.description(
                "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
              ),
            ),
            phoneNumber: v.pipe(
              v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
              v.description(
                'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
              ),
              v.metadata({ examples: ['+491234567890'] }),
            ),
            reportedSensorData: v.pipe(
              v.partial(
                v.object({
                  accelerationG: v.pipe(
                    v.pipe(v.number(), v.minValue(-100), v.maxValue(100)),
                    v.description('A g-force value of acceleration.'),
                  ),
                  batteryIsCharging: v.pipe(
                    v.boolean(),
                    v.description('True if device battery is charging.'),
                  ),
                  batteryLevel: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                    v.description('A value of percentage battery level.'),
                  ),
                  deviceIsAttached: v.pipe(
                    v.boolean(),
                    v.description('True if device is attached to an object.'),
                  ),
                  deviceIsStationary: v.pipe(
                    v.boolean(),
                    v.description("True if device hasn't detected movement."),
                  ),
                  deviceIsTampered: v.pipe(
                    v.boolean(),
                    v.description('True if device is tampered.'),
                  ),
                  pressureHpa: v.pipe(
                    v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                    v.description('A value of pressure in hectopascal.'),
                  ),
                  relativeHumidity: v.pipe(
                    v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                    v.description('A value of relative humidity in percent.'),
                  ),
                  temperatureC: v.pipe(
                    v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                    v.description('A value of temperature in celcius.'),
                  ),
                  tiltDegree: v.pipe(v.number(), v.description('A value of tilt in degrees.')),
                }),
              ),
              v.description('The last known device sensor data reported by the device.\n'),
            ),
            stateVersion: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              ),
            ),
          }),
        ),
        v.description(
          'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
        ),
      ),
    ),
    timestamp: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
      v.description(
        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'telemetry' }),
)

export type Telemetry = v.InferOutput<typeof TelemetrySchema>

export const TimestampValueSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the beginning of the interval\n'),
    ),
    value: v.pipe(
      v.number(),
      v.description(
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'timestampValue' }),
)

export type TimestampValue = v.InferOutput<typeof TimestampValueSchema>

export const TotalSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
    v.description('Total number of elements that can be received with current query.'),
  ),
  v.metadata({ ref: 'total' }),
)

export type Total = v.InferOutput<typeof TotalSchema>

export const TotalAddedDevicesSchema = v.pipe(
  v.object({
    totalAddedDevices: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of external devices added to the connector.'),
    ),
  }),
  v.metadata({ ref: 'totalAddedDevices' }),
)

export type TotalAddedDevices = v.InferOutput<typeof TotalAddedDevicesSchema>

export const TotalDevicesSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of devices to be uploaded in this job.'),
  ),
  v.metadata({ ref: 'totalDevices' }),
)

export type TotalDevices = v.InferOutput<typeof TotalDevicesSchema>

export const TrackingIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    ),
  ),
  v.metadata({ ref: 'trackingId' }),
)

export type TrackingId = v.InferOutput<typeof TrackingIdSchema>

export const TrackingIdOrShipmentIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    ),
  ),
  v.metadata({ ref: 'trackingIdOrShipmentId' }),
)

export type TrackingIdOrShipmentId = v.InferOutput<typeof TrackingIdOrShipmentIdSchema>

export const TrackingIdValueSchema = v.pipe(
  v.object({
    trackingId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('Tracking ID on which the `value` is calculated\n'),
    ),
    value: v.pipe(
      v.number(),
      v.description(
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      ),
    ),
  }),
  v.metadata({ ref: 'trackingIdValue' }),
)

export type TrackingIdValue = v.InferOutput<typeof TrackingIdValueSchema>

export const TrackingIdsSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      ),
      v.minLength(1),
      v.maxLength(50),
    ),
    v.description('Array of tracking IDs (external IDs are also permitted here)'),
  ),
  v.metadata({ ref: 'trackingIds' }),
)

export type TrackingIds = v.InferOutput<typeof TrackingIdsSchema>

export const TrainingResponseSchema = v.pipe(
  v.object({
    trainingStatus: v.object({
      metadata: v.optional(
        v.object({
          coordinate: v.optional(
            v.pipe(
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
              v.description('Training data position'),
            ),
          ),
          timestamp: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
              v.description('Training data timestamp'),
            ),
          ),
          trackingId: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            ),
          ),
          usedWlanApCount: v.pipe(
            v.number(),
            v.description('The number of WLAN access point used in training'),
          ),
        }),
      ),
      trained: v.pipe(v.boolean(), v.description('True if the POI geofence is trained')),
    }),
  }),
  v.metadata({ ref: 'trainingResponse' }),
)

export type TrainingResponse = v.InferOutput<typeof TrainingResponseSchema>

export const TrainingTestResponseSchema = v.pipe(
  v.object({
    metadata: v.optional(
      v.object({
        coordinate: v.optional(
          v.pipe(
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
            v.description('Training data position'),
          ),
        ),
        timestamp: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
            v.description('Training data timestamp'),
          ),
        ),
        trackingId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        ),
        usedWlanApCount: v.pipe(
          v.number(),
          v.description('The number of WLAN access point used in training'),
        ),
      }),
    ),
    reason: v.optional(v.string()),
    success: v.boolean(),
  }),
  v.metadata({ ref: 'trainingTestResponse' }),
)

export type TrainingTestResponse = v.InferOutput<typeof TrainingTestResponseSchema>

export const TransitionSchema = v.pipe(
  v.pipe(
    v.strictObject({
      geofence: v.optional(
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
      geofenceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
      inOut: v.picklist(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE']),
      notificationStatus: v.picklist(['SENT', 'NOT_SENT']),
      timestamp: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
        v.description('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
    }),
    v.description(
      '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
    ),
    v.metadata({
      examples: [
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
  v.metadata({ ref: 'transition' }),
)

export type Transition = v.InferOutput<typeof TransitionSchema>

export const TransportModeSchema = v.pipe(
  v.pipe(
    v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
    v.description('Transport mode of the segment'),
  ),
  v.metadata({ ref: 'transportMode' }),
)

export type TransportMode = v.InferOutput<typeof TransportModeSchema>

export const TypeSchema = v.pipe(
  v.pipe(
    v.picklist(['create', 'delete']),
    v.description('Type of bulk job (either `create` or `delete`)'),
  ),
  v.metadata({ ref: 'type' }),
)

export type Type = v.InferOutput<typeof TypeSchema>

export const TypeLabelSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description(
      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
    ),
  ),
  v.metadata({ ref: 'typeLabel' }),
)

export type TypeLabel = v.InferOutput<typeof TypeLabelSchema>

export const UnclaimOnlySchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
    ),
  ),
  v.metadata({ ref: 'unclaimOnly' }),
)

export type UnclaimOnly = v.InferOutput<typeof UnclaimOnlySchema>

export const UpdateResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      status: v.pipe(
        v.picklist(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged']),
        v.description('Status of the bulk upload.'),
      ),
    }),
  ),
  v.metadata({ ref: 'updateResponse' }),
)

export type UpdateResponse = v.InferOutput<typeof UpdateResponseSchema>

export const UpdateSegmentBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the segment'),
        ),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the segment')),
        providedEta: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ETA for the segment'),
        ),
        providedEtd: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ETD for the segment'),
        ),
        status: v.pipe(
          v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
          v.description('Status of the segment'),
        ),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('ID of the tracking device that produces data for the segment'),
        ),
        transportMode: v.pipe(
          v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
          v.description('Transport mode of the segment'),
        ),
      }),
    ),
    v.description('A segment of a shipment.'),
    v.metadata({
      examples: [
        {
          description: 'From factory to port',
          name: 'Truck transport',
          trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
          transportMode: 'truck',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'updateSegmentBody' }),
)

export type UpdateSegmentBody = v.InferOutput<typeof UpdateSegmentBodySchema>

export const UpdateSegmentPlanBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the segment'),
        ),
        durationS: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Segment duration in seconds.'),
        ),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the segment')),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('ID of the tracking device that produces data for this segment'),
        ),
        transportMode: v.pipe(
          v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
          v.description('Transport mode of the segment'),
        ),
      }),
    ),
    v.description('A segment of a shipment plan.'),
    v.metadata({
      examples: [
        {
          description: 'From factory to port',
          durationS: 3600,
          name: 'Truck transport',
          trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
          transportMode: 'truck',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'updateSegmentPlanBody' }),
)

export type UpdateSegmentPlanBody = v.InferOutput<typeof UpdateSegmentPlanBodySchema>

export const UpdateShipmentBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        autoStart: v.pipe(
          v.boolean(),
          v.description(
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          ),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the shipment'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Name of the shipment'),
        ),
        providedEta: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ETA for the shipment'),
        ),
        providedEtd: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ETD for the shipment'),
        ),
        ruleIds: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Must be a valid UUIDv4.\n'),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('Array of `ruleId`s to associate with the shipment'),
        ),
        segments: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(1000)),
                      v.description('Description of the segment'),
                    ),
                  ),
                  destination: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Destination location of this segment'),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(50)),
                      v.description('Name of the segment'),
                    ),
                  ),
                  origin: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ),
                    v.description('Origin location of this segment'),
                  ),
                  providedEta: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('ETA for the segment'),
                    ),
                  ),
                  providedEtd: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('ETD for the segment'),
                    ),
                  ),
                  trackingId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description(
                        'ID of the tracking device that produces data for this segment',
                      ),
                    ),
                  ),
                  transportMode: v.pipe(
                    v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                    v.description('Transport mode of the segment'),
                  ),
                }),
                v.description('A segment of a shipment.'),
                v.metadata({
                  examples: [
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
              ),
            ),
            v.minLength(1),
            v.maxLength(20),
          ),
          v.description('Array of objects each defining the origin and destination of the segment'),
        ),
        status: v.pipe(
          v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
          v.description('Status of the shipment'),
        ),
        subShipment: v.pipe(
          v.boolean(),
          v.description('Flag telling if shipment is a subShipment.'),
        ),
      }),
    ),
    v.description('Body for updating a shipment'),
  ),
  v.metadata({ ref: 'updateShipmentBody' }),
)

export type UpdateShipmentBody = v.InferOutput<typeof UpdateShipmentBodySchema>

export const UpdateShipmentPlanBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        autoStart: v.pipe(
          v.boolean(),
          v.description(
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          ),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description of the shipment'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Name of the shipment'),
        ),
        ruleIds: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Must be a valid UUIDv4.\n'),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('Array of `ruleId`s to associate with the shipment'),
        ),
        subShipment: v.pipe(
          v.boolean(),
          v.description('Flag telling if shipment is a subShipment.'),
        ),
      }),
    ),
    v.description('Body for updating a shipment plan'),
  ),
  v.metadata({ ref: 'updateShipmentPlanBody' }),
)

export type UpdateShipmentPlanBody = v.InferOutput<typeof UpdateShipmentPlanBodySchema>

export const UpdateStatusRequestBodySchema = v.pipe(
  v.strictObject({ action: v.picklist(['cancel', 'acknowledge']) }),
  v.metadata({ ref: 'updateStatusRequestBody' }),
)

export type UpdateStatusRequestBody = v.InferOutput<typeof UpdateStatusRequestBodySchema>

export const UtilizationCountSchema = v.pipe(
  v.intersect([
    v.object({
      UNUTILIZED: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      UTILIZED: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      eventSource: v.literal('utilization'),
    }),
    v.object({
      ruleId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      total: v.pipe(
        v.number(),
        v.description('Number of devices associated to the respective rule or rules.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'utilizationCount' }),
)

export type UtilizationCount = v.InferOutput<typeof UtilizationCountSchema>

export const ValueSchema = v.pipe(
  v.pipe(
    v.number(),
    v.description(
      'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
    ),
  ),
  v.metadata({ ref: 'value' }),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const ValueCountSchema = v.pipe(
  v.intersect([
    v.object({
      EVENT: v.pipe(
        v.number(),
        v.description('Number of devices currently in this event state.\n'),
      ),
      eventSource: v.literal('acceleration'),
    }),
    v.object({
      ruleId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      ),
      total: v.pipe(
        v.number(),
        v.description('Number of devices associated to the respective rule or rules.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'valueCount' }),
)

export type ValueCount = v.InferOutput<typeof ValueCountSchema>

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
