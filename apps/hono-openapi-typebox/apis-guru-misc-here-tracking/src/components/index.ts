import { Type, type Static } from 'typebox'

export const AbortFlagSchema = Type.Optional(
  Type.Boolean({
    ref: 'abortFlag',
    description: 'Flag telling if the data upload should be aborted',
    default: false,
  }),
)

export type AbortFlag = Static<typeof AbortFlagSchema>

export const AddConnectorExternalDevicesSchema = Type.Array(
  Type.Object(
    {
      enabled: Type.Optional(
        Type.Boolean({
          description:
            'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
        }),
      ),
      externalDeviceId: Type.String({ minLength: 1, maxLength: 50 }),
      externalDeviceInfo: Type.Optional(
        Type.Object(
          {},
          { description: 'Other extra information related to the external device or shipment ID.' },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  { ref: 'addConnectorExternalDevices', minItems: 1, maxItems: 100 },
)

export type AddConnectorExternalDevices = Static<typeof AddConnectorExternalDevicesSchema>

export const AddDevicesRequestBodySchema = Type.Array(
  Type.Union([
    Type.Object(
      {
        areaBased: Type.Optional(
          Type.Boolean({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
            default: false,
          }),
        ),
        distanceM: Type.Optional(
          Type.Number({
            minimum: 0,
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          }),
        ),
        geofences: Type.Optional(
          Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
            maxItems: 10,
            description: 'Geofence IDs to be associated with the device',
          }),
        ),
        name: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'The name of the device. Must be unique within a project.',
        }),
        rules: Type.Optional(
          Type.Array(
            Type.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }),
            {
              maxItems: 10,
              description: 'Rule or sensor rule IDs to be associated with the device',
            },
          ),
        ),
        sampleMs: Type.Optional(
          Type.Number({
            minimum: 0,
            description: 'The rate at which to sample signals in milliseconds',
          }),
        ),
        sendMs: Type.Optional(
          Type.Number({
            minimum: 0,
            description: 'The rate at which to send sample results in milliseconds',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String({ description: 'Arbitrary tag to be assigned to the device' }), {
            maxItems: 10,
            description: 'Arbitrary tags to be assigned to the device',
          }),
        ),
        type: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        areaBased: Type.Optional(
          Type.Boolean({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
            default: false,
          }),
        ),
        deviceId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Device ID of a provisioned device',
        }),
        distanceM: Type.Optional(
          Type.Number({
            minimum: 0,
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          }),
        ),
        geofences: Type.Optional(
          Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
            maxItems: 10,
            description: 'Geofence IDs to be associated with the device',
          }),
        ),
        name: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'The name of the device. Must be unique within a project.',
        }),
        rules: Type.Optional(
          Type.Array(
            Type.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }),
            {
              maxItems: 10,
              description: 'Rule or sensor rule IDs to be associated with the device',
            },
          ),
        ),
        sampleMs: Type.Optional(
          Type.Number({
            minimum: 0,
            description: 'The rate at which to sample signals in milliseconds',
          }),
        ),
        sendMs: Type.Optional(
          Type.Number({
            minimum: 0,
            description: 'The rate at which to send sample results in milliseconds',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String({ description: 'Arbitrary tag to be assigned to the device' }), {
            maxItems: 10,
            description: 'Arbitrary tags to be assigned to the device',
          }),
        ),
        type: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        areaBased: Type.Optional(
          Type.Boolean({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
            default: false,
          }),
        ),
        distanceM: Type.Optional(
          Type.Number({
            minimum: 0,
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          }),
        ),
        externalId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Virtual device external ID, only present when the device is virtual',
        }),
        geofences: Type.Optional(
          Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
            maxItems: 10,
            description: 'Geofence IDs to be associated with the device',
          }),
        ),
        name: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'The name of the device. Must be unique within a project.',
        }),
        rules: Type.Optional(
          Type.Array(
            Type.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }),
            {
              maxItems: 10,
              description: 'Rule or sensor rule IDs to be associated with the device',
            },
          ),
        ),
        sampleMs: Type.Optional(
          Type.Number({
            minimum: 0,
            description: 'The rate at which to sample signals in milliseconds',
          }),
        ),
        sendMs: Type.Optional(
          Type.Number({
            minimum: 0,
            description: 'The rate at which to send sample results in milliseconds',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String({ description: 'Arbitrary tag to be assigned to the device' }), {
            maxItems: 10,
            description: 'Arbitrary tags to be assigned to the device',
          }),
        ),
        type: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        areaBased: Type.Optional(
          Type.Boolean({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
            default: false,
          }),
        ),
        connectorId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the connector.',
        }),
        distanceM: Type.Optional(
          Type.Number({
            minimum: 0,
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          }),
        ),
        externalDeviceId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the device on the external cloud.',
        }),
        geofences: Type.Optional(
          Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
            maxItems: 10,
            description: 'Geofence IDs to be associated with the device',
          }),
        ),
        name: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'The name of the device. Must be unique within a project.',
        }),
        rules: Type.Optional(
          Type.Array(
            Type.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }),
            {
              maxItems: 10,
              description: 'Rule or sensor rule IDs to be associated with the device',
            },
          ),
        ),
        sampleMs: Type.Optional(
          Type.Number({
            minimum: 0,
            description: 'The rate at which to sample signals in milliseconds',
          }),
        ),
        sendMs: Type.Optional(
          Type.Number({
            minimum: 0,
            description: 'The rate at which to send sample results in milliseconds',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String({ description: 'Arbitrary tag to be assigned to the device' }), {
            maxItems: 10,
            description: 'Arbitrary tags to be assigned to the device',
          }),
        ),
        type: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  { ref: 'addDevicesRequestBody' },
)

export type AddDevicesRequestBody = Static<typeof AddDevicesRequestBodySchema>

export const AddDevicesRequestBodyExternalCloudVariantSchema = Type.Object(
  {
    areaBased: Type.Optional(
      Type.Boolean({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
        default: false,
      }),
    ),
    connectorId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the connector.',
    }),
    distanceM: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      }),
    ),
    externalDeviceId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the device on the external cloud.',
    }),
    geofences: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
        maxItems: 10,
        description: 'Geofence IDs to be associated with the device',
      }),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'The name of the device. Must be unique within a project.',
    }),
    rules: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
        maxItems: 10,
        description: 'Rule or sensor rule IDs to be associated with the device',
      }),
    ),
    sampleMs: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'The rate at which to sample signals in milliseconds',
      }),
    ),
    sendMs: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'The rate at which to send sample results in milliseconds',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ description: 'Arbitrary tag to be assigned to the device' }), {
        maxItems: 10,
        description: 'Arbitrary tags to be assigned to the device',
      }),
    ),
    type: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      }),
    ),
  },
  { ref: 'addDevicesRequestBodyExternalCloudVariant', additionalProperties: false },
)

export type AddDevicesRequestBodyExternalCloudVariant = Static<
  typeof AddDevicesRequestBodyExternalCloudVariantSchema
>

export const AddDevicesRequestBodyExternalDeviceVariantSchema = Type.Object(
  {
    areaBased: Type.Optional(
      Type.Boolean({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
        default: false,
      }),
    ),
    distanceM: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      }),
    ),
    externalId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Virtual device external ID, only present when the device is virtual',
    }),
    geofences: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
        maxItems: 10,
        description: 'Geofence IDs to be associated with the device',
      }),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'The name of the device. Must be unique within a project.',
    }),
    rules: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
        maxItems: 10,
        description: 'Rule or sensor rule IDs to be associated with the device',
      }),
    ),
    sampleMs: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'The rate at which to sample signals in milliseconds',
      }),
    ),
    sendMs: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'The rate at which to send sample results in milliseconds',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ description: 'Arbitrary tag to be assigned to the device' }), {
        maxItems: 10,
        description: 'Arbitrary tags to be assigned to the device',
      }),
    ),
    type: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      }),
    ),
  },
  { ref: 'addDevicesRequestBodyExternalDeviceVariant', additionalProperties: false },
)

export type AddDevicesRequestBodyExternalDeviceVariant = Static<
  typeof AddDevicesRequestBodyExternalDeviceVariantSchema
>

export const AddDevicesRequestBodyProvisionedVariantSchema = Type.Object(
  {
    areaBased: Type.Optional(
      Type.Boolean({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
        default: false,
      }),
    ),
    deviceId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Device ID of a provisioned device',
    }),
    distanceM: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      }),
    ),
    geofences: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
        maxItems: 10,
        description: 'Geofence IDs to be associated with the device',
      }),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'The name of the device. Must be unique within a project.',
    }),
    rules: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
        maxItems: 10,
        description: 'Rule or sensor rule IDs to be associated with the device',
      }),
    ),
    sampleMs: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'The rate at which to sample signals in milliseconds',
      }),
    ),
    sendMs: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'The rate at which to send sample results in milliseconds',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ description: 'Arbitrary tag to be assigned to the device' }), {
        maxItems: 10,
        description: 'Arbitrary tags to be assigned to the device',
      }),
    ),
    type: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      }),
    ),
  },
  { ref: 'addDevicesRequestBodyProvisionedVariant', additionalProperties: false },
)

export type AddDevicesRequestBodyProvisionedVariant = Static<
  typeof AddDevicesRequestBodyProvisionedVariantSchema
>

export const AddDevicesRequestBodyUnprovisionedVariantSchema = Type.Object(
  {
    areaBased: Type.Optional(
      Type.Boolean({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
        default: false,
      }),
    ),
    distanceM: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      }),
    ),
    geofences: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
        maxItems: 10,
        description: 'Geofence IDs to be associated with the device',
      }),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'The name of the device. Must be unique within a project.',
    }),
    rules: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
        maxItems: 10,
        description: 'Rule or sensor rule IDs to be associated with the device',
      }),
    ),
    sampleMs: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'The rate at which to sample signals in milliseconds',
      }),
    ),
    sendMs: Type.Optional(
      Type.Number({
        minimum: 0,
        description: 'The rate at which to send sample results in milliseconds',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ description: 'Arbitrary tag to be assigned to the device' }), {
        maxItems: 10,
        description: 'Arbitrary tags to be assigned to the device',
      }),
    ),
    type: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      }),
    ),
  },
  { ref: 'addDevicesRequestBodyUnprovisionedVariant', additionalProperties: false },
)

export type AddDevicesRequestBodyUnprovisionedVariant = Static<
  typeof AddDevicesRequestBodyUnprovisionedVariantSchema
>

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ maxLength: 100, description: 'City' })),
    country: Type.Optional(Type.String({ maxLength: 100, description: 'Country' })),
    postalCode: Type.Optional(Type.String({ maxLength: 10, description: 'Postal code' })),
    state: Type.Optional(Type.String({ maxLength: 100, description: 'State' })),
    street: Type.Optional(Type.String({ maxLength: 100, description: 'Street address' })),
  },
  { ref: 'address', description: 'Location address.' },
)

export type Address = Static<typeof AddressSchema>

export const AreaBasedSchema = Type.Optional(
  Type.Boolean({
    ref: 'areaBased',
    description:
      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
    default: false,
  }),
)

export type AreaBased = Static<typeof AreaBasedSchema>

export const AssociationConfigSchema = Type.Object(
  {
    geofenceIds: Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
      maxItems: 15,
      description: 'Array of geofence IDs',
    }),
    ruleIds: Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
      maxItems: 15,
      description: 'Array of rule IDs',
    }),
  },
  { ref: 'associationConfig', additionalProperties: false },
)

export type AssociationConfig = Static<typeof AssociationConfigSchema>

export const AutoStartSchema = Type.Boolean({
  ref: 'autoStart',
  description:
    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
})

export type AutoStart = Static<typeof AutoStartSchema>

export const AvailableDriversInfoSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object(
        {
          autoProvisionCallbackDevices: Type.Optional(
            Type.Boolean({
              description:
                'If true, it indicates that this one is a self-provisioning callback driver.',
            }),
          ),
          driverId: Type.String({
            minLength: 1,
            maxLength: 50,
            description: 'Identifier of the driver.',
          }),
          driverSyncMethod: Type.Union(
            [Type.Literal('push'), Type.Literal('pull'), Type.Literal('none')],
            { description: 'Driver synchronization method' },
          ),
          driverType: Type.Union(
            [Type.Literal('tracker-device'), Type.Literal('transporter'), Type.Literal('internal')],
            { description: 'Driver type.' },
          ),
          externalCloudInfoSchema: Type.Array(
            Type.Object({
              hidden: Type.Optional(
                Type.Boolean({ description: 'Indicates whether cloud info parameter is hidden.' }),
              ),
              key: Type.String({
                maxLength: 100,
                description: 'Key of external cloud info parameter.',
              }),
              label: Type.String({ description: 'Label of external cloud info parameter.' }),
            }),
          ),
          provider: Type.String({
            description: 'Name/description of the external cloud that the driver represents.\n',
          }),
          strategy: Type.Object({
            managerId: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description: 'Identifier of the manager.',
              }),
            ),
            name: Type.Optional(Type.String({ description: 'A strategy name' })),
          }),
          version: Type.Integer({ description: 'Version number of the driver.' }),
        },
        {
          additionalProperties: false,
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
        },
      ),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { ref: 'availableDriversInfo', additionalProperties: false },
)

export type AvailableDriversInfo = Static<typeof AvailableDriversInfoSchema>

export const BatchCreateBodySchema = Type.Object(
  {
    geofenceIds: Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
      maxItems: 15,
      description: 'Array of geofence IDs',
    }),
    ruleIds: Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
      maxItems: 15,
      description: 'Array of rule IDs',
    }),
  },
  {
    ref: 'batchCreateBody',
    additionalProperties: false,
    description:
      'Body containing arrays of ruleIds and geofenceIds to associate with the shipment or device.',
  },
)

export type BatchCreateBody = Static<typeof BatchCreateBodySchema>

export const BatchDeleteBodySchema = Type.Object(
  {
    geofenceIds: Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
      maxItems: 15,
      description: 'Array of geofence IDs',
    }),
    ruleIds: Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
      maxItems: 15,
      description: 'Array of rule IDs',
    }),
  },
  {
    ref: 'batchDeleteBody',
    additionalProperties: false,
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate from the shipment or device.',
  },
)

export type BatchDeleteBody = Static<typeof BatchDeleteBodySchema>

export const BatchProvisionedAndClaimedDeviceSchema = Type.Object(
  {
    deviceId: Type.String({
      description:
        'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
    }),
    deviceSecret: Type.Optional(
      Type.String({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        description: 'Virtual device external ID, only present when provisioning virtual devices.',
      }),
    ),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    ),
  },
  {
    ref: 'batchProvisionedAndClaimedDevice',
    additionalProperties: false,
    description: 'A JSON object containing the newly created device credentials',
    examples: [
      {
        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
        trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
      },
    ],
  },
)

export type BatchProvisionedAndClaimedDevice = Static<typeof BatchProvisionedAndClaimedDeviceSchema>

export const BatchUpdateDeviceAssociationsBodySchema = Type.Object(
  {
    newRules: Type.Object(
      {
        geofenceIds: Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
          maxItems: 15,
          description: 'Array of geofence IDs',
        }),
        ruleIds: Type.Array(
          Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          { maxItems: 15, description: 'Array of rule IDs' },
        ),
      },
      { additionalProperties: false, description: 'Rules to be associated to the devices' },
    ),
    oldRules: Type.Object(
      {
        geofenceIds: Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
          maxItems: 15,
          description: 'Array of geofence IDs',
        }),
        ruleIds: Type.Array(
          Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          { maxItems: 15, description: 'Array of rule IDs' },
        ),
      },
      { additionalProperties: false, description: 'Rules to be disassociated from the devices' },
    ),
    trackingIds: Type.Array(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
      {
        minItems: 1,
        maxItems: 50,
        description: 'Array of tracking IDs (external IDs are also permitted here)',
      },
    ),
  },
  {
    ref: 'batchUpdateDeviceAssociationsBody',
    additionalProperties: false,
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the devices identified\nin trackingIds array.\n',
  },
)

export type BatchUpdateDeviceAssociationsBody = Static<
  typeof BatchUpdateDeviceAssociationsBodySchema
>

export const BatchUpdateShipmentAssociationsBodySchema = Type.Object(
  {
    newRules: Type.Object(
      {
        geofenceIds: Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
          maxItems: 15,
          description: 'Array of geofence IDs',
        }),
        ruleIds: Type.Array(
          Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          { maxItems: 15, description: 'Array of rule IDs' },
        ),
      },
      { additionalProperties: false, description: 'Rules to be associated to the shipments' },
    ),
    oldRules: Type.Object(
      {
        geofenceIds: Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
          maxItems: 15,
          description: 'Array of geofence IDs',
        }),
        ruleIds: Type.Array(
          Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          { maxItems: 15, description: 'Array of rule IDs' },
        ),
      },
      { additionalProperties: false, description: 'Rules to be disassociated from the shipments' },
    ),
    shipmentIds: Type.Array(
      Type.String({
        pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment ID',
      }),
      { description: 'Array of shipment IDs' },
    ),
  },
  {
    ref: 'batchUpdateShipmentAssociationsBody',
    additionalProperties: false,
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the shipments identified\nin shipmentIds array.\n',
  },
)

export type BatchUpdateShipmentAssociationsBody = Static<
  typeof BatchUpdateShipmentAssociationsBodySchema
>

export const BooleanCountSchema = Type.Intersect(
  [
    Type.Object({
      FALSE_TO_TRUE: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      TRUE_TO_FALSE: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      eventSource: Type.Union([
        Type.Literal('attach'),
        Type.Literal('tamper'),
        Type.Literal('online'),
      ]),
    }),
    Type.Object({
      ruleId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      ),
      total: Type.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { ref: 'booleanCount' },
)

export type BooleanCount = Static<typeof BooleanCountSchema>

export const ChannelTypeSchema = Type.Union(
  [Type.Literal('webhook'), Type.Literal('email'), Type.Literal('browserPull')],
  { ref: 'channelType', description: 'The type of notification channel.' },
)

export type ChannelType = Static<typeof ChannelTypeSchema>

export const CircleSchema = Type.Object(
  {
    center: Type.Object(
      {
        lat: Type.Number({
          minimum: -90,
          maximum: 90,
          description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        }),
        lng: Type.Number({
          minimum: -180,
          maximum: 180,
          description:
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        }),
      },
      { description: 'The coordinates of the center point of the circle.' },
    ),
    floor: Type.Optional(
      Type.Object(
        {
          id: Type.String({ minLength: 1, maxLength: 100, description: 'The building ID' }),
          level: Type.Optional(
            Type.Number({
              minimum: -999,
              maximum: 999,
              description: 'The floor of the geofence in integer format',
            }),
          ),
          name: Type.String({ minLength: 1, maxLength: 255, description: 'The building name' }),
        },
        { description: 'The building associated with the geofence' },
      ),
    ),
    radius: Type.Number({ minimum: 0, description: 'The radius of the circle in meters.' }),
  },
  { ref: 'circle', description: 'An object that defines the area of a circular geofence' },
)

export type Circle = Static<typeof CircleSchema>

export const ClaimedDeviceSchema = Type.Object(
  {
    trackingId: Type.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  },
  {
    ref: 'claimedDevice',
    additionalProperties: false,
    examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }],
  },
)

export type ClaimedDevice = Static<typeof ClaimedDeviceSchema>

export const CommonDeviceCountsSchema = Type.Object(
  {
    ruleId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    ),
    total: Type.Number({
      description: 'Number of devices associated to the respective rule or rules.',
    }),
  },
  { ref: 'commonDeviceCounts' },
)

export type CommonDeviceCounts = Static<typeof CommonDeviceCountsSchema>

export const CompleteConnectorInfoSchema = Type.Intersect(
  [
    Type.Object({
      connectorId: Type.Optional(
        Type.String({ minLength: 1, maxLength: 50, description: 'Identifier of the connector.' }),
      ),
      projectId: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        }),
      ),
    }),
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 200, description: 'Brief description of the connector.' }),
        ),
        driverId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the driver to be used with this connector.',
        }),
        enabled: Type.Boolean({
          description:
            'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
        }),
        externalCloudInfo: Type.Object(
          {},
          {
            description:
              "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
          },
        ),
        name: Type.String({ minLength: 1, maxLength: 100, description: 'Name of the connector.' }),
        refreshIntervalS: Type.Optional(
          Type.Integer({
            minimum: 60,
            description:
              "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
          }),
        ),
      },
      {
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
      },
    ),
    Type.Object({
      lastExecTs: Type.Optional(
        Type.String({ maxLength: 50, description: 'Timestamp of the last connection execution.' }),
      ),
    }),
    Type.Object({
      totalAddedDevices: Type.Integer({
        minimum: 0,
        description: 'Number of external devices added to the connector.',
      }),
    }),
    Type.Object({
      createdAt: Type.String({
        format: 'date-time',
        description: 'Timestamp of the connector creation.',
      }),
    }),
  ],
  { ref: 'completeConnectorInfo' },
)

export type CompleteConnectorInfo = Static<typeof CompleteConnectorInfoSchema>

export const ConnectorExecStatsSchema = Type.Object(
  {
    isRunning: Type.Boolean({
      description: 'The result of checking if connector is currently running.',
    }),
    lastExecTs: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the last connector execution time.',
      }),
    ),
  },
  { ref: 'connectorExecStats' },
)

export type ConnectorExecStats = Static<typeof ConnectorExecStatsSchema>

export const ConnectorExternalDevicesSchema = Type.Array(
  Type.Object(
    {
      enabled: Type.Boolean({
        description:
          'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
      }),
      externalDeviceId: Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'Identifier of the device on the external cloud.',
      }),
      externalDeviceInfo: Type.Optional(
        Type.Object(
          {},
          { description: 'Other extra information related to the external device or shipment ID.' },
        ),
      ),
      info: Type.Optional(
        Type.Object(
          {},
          {
            description:
              "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
          },
        ),
      ),
      localDeviceId: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Device id in TC. Either trackingId or shipmentId.',
        }),
      ),
      provisioning: Type.Union(
        [Type.Literal('provisioning'), Type.Literal('provisioned'), Type.Literal('failed')],
        {
          description:
            'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
        },
      ),
    },
    { additionalProperties: false },
  ),
  { ref: 'connectorExternalDevices' },
)

export type ConnectorExternalDevices = Static<typeof ConnectorExternalDevicesSchema>

export const ConnectorIdSchema = Type.String({
  ref: 'connectorId',
  minLength: 1,
  maxLength: 50,
  description: 'Identifier of the connector.',
})

export type ConnectorId = Static<typeof ConnectorIdSchema>

export const ConnectorInfoSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ maxLength: 200, description: 'Brief description of the connector.' }),
    ),
    driverId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the driver to be used with this connector.',
    }),
    enabled: Type.Boolean({
      description:
        'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
    }),
    externalCloudInfo: Type.Object(
      {},
      {
        description:
          "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
      },
    ),
    name: Type.String({ minLength: 1, maxLength: 100, description: 'Name of the connector.' }),
    refreshIntervalS: Type.Optional(
      Type.Integer({
        minimum: 60,
        description:
          "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
      }),
    ),
  },
  {
    ref: 'connectorInfo',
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
  },
)

export type ConnectorInfo = Static<typeof ConnectorInfoSchema>

export const ConnectorLastExecTsSchema = Type.Object(
  {
    lastExecTs: Type.Optional(
      Type.String({ maxLength: 50, description: 'Timestamp of the last connection execution.' }),
    ),
  },
  { ref: 'connectorLastExecTs' },
)

export type ConnectorLastExecTs = Static<typeof ConnectorLastExecTsSchema>

export const CountrySchema = Type.Object(
  { mcc: Type.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }) },
  {
    ref: 'country',
    description:
      'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
  },
)

export type Country = Static<typeof CountrySchema>

export const CreateLocationBodySchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'createLocationBody',
  description: 'Body for creating a location.',
  examples: [
    {
      description: 'Rostock Port Hafenbecken C',
      geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
      location: { lat: 54.155147, lng: 12.12204 },
      name: 'Rostock Port',
    },
  ],
})

export type CreateLocationBody = Static<typeof CreateLocationBodySchema>

export const CreateResponseSchema = Type.Object(
  {
    jobId: Type.String({
      pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Bulk upload job ID',
    }),
  },
  { ref: 'createResponse', additionalProperties: false },
)

export type CreateResponse = Static<typeof CreateResponseSchema>

export const CreateSegmentBodySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: Type.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Destination location of this segment',
    }),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
    origin: Type.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Origin location of this segment',
    }),
    providedEta: Type.Optional(
      Type.String({ format: 'date-time', description: 'ETA for the segment' }),
    ),
    providedEtd: Type.Optional(
      Type.String({ format: 'date-time', description: 'ETD for the segment' }),
    ),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'ID of the tracking device that produces data for this segment',
      }),
    ),
    transportMode: Type.Union(
      [
        Type.Literal('car'),
        Type.Literal('truck'),
        Type.Literal('sea'),
        Type.Literal('air'),
        Type.Literal('undefined'),
      ],
      { description: 'Transport mode of the segment' },
    ),
  },
  {
    ref: 'createSegmentBody',
    additionalProperties: false,
    description: 'A segment of a shipment.',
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
  },
)

export type CreateSegmentBody = Static<typeof CreateSegmentBodySchema>

export const CreateSegmentPlanBodySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: Type.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Destination location of this segment',
    }),
    durationS: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
    origin: Type.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Origin location of this segment',
    }),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'ID of the tracking device that produces data for this segment',
      }),
    ),
    transportMode: Type.Union(
      [
        Type.Literal('car'),
        Type.Literal('truck'),
        Type.Literal('sea'),
        Type.Literal('air'),
        Type.Literal('undefined'),
      ],
      { description: 'Transport mode of the segment' },
    ),
  },
  {
    ref: 'createSegmentPlanBody',
    additionalProperties: false,
    description: 'A segment of a shipment.',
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
  },
)

export type CreateSegmentPlanBody = Static<typeof CreateSegmentPlanBodySchema>

export const CreateShipmentBodySchema = Type.Union(
  [
    Type.Object(
      {
        autoStart: Type.Optional(
          Type.Boolean({
            description:
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            default: true,
          }),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
        providedEta: Type.Optional(
          Type.String({ format: 'date-time', description: 'ETA for the shipment' }),
        ),
        providedEtd: Type.Optional(
          Type.String({ format: 'date-time', description: 'ETD for the shipment' }),
        ),
        ruleIds: Type.Optional(
          Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
            maxItems: 10,
            description: 'Array of `ruleId`s to associate with the shipment',
          }),
        ),
        segments: Type.Array(
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Description of the segment' }),
              ),
              destination: Type.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Destination location of this segment',
              }),
              name: Type.Optional(
                Type.String({ maxLength: 50, description: 'Name of the segment' }),
              ),
              origin: Type.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Origin location of this segment',
              }),
              providedEta: Type.Optional(
                Type.String({ format: 'date-time', description: 'ETA for the segment' }),
              ),
              providedEtd: Type.Optional(
                Type.String({ format: 'date-time', description: 'ETD for the segment' }),
              ),
              trackingId: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'ID of the tracking device that produces data for this segment',
                }),
              ),
              transportMode: Type.Union(
                [
                  Type.Literal('car'),
                  Type.Literal('truck'),
                  Type.Literal('sea'),
                  Type.Literal('air'),
                  Type.Literal('undefined'),
                ],
                { description: 'Transport mode of the segment' },
              ),
            },
            {
              additionalProperties: false,
              description: 'A segment of a shipment.',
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
            },
          ),
          {
            minItems: 1,
            maxItems: 20,
            description: 'Array of objects each defining the origin and destination of the segment',
          },
        ),
        subShipment: Type.Optional(
          Type.Boolean({
            description: 'Flag telling if shipment is a subShipment.',
            default: false,
          }),
        ),
      },
      {
        additionalProperties: false,
        description: 'Body for creating a shipment',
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
      },
    ),
    Type.Object(
      {
        shipmentDeparture: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
          }),
        ),
        shipmentPlanId: Type.String({
          pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment plan ID',
        }),
      },
      {
        additionalProperties: false,
        description: 'Create shipment from an existing shipment plan',
        examples: [
          {
            shipmentDeparture: '2020-10-23T11:40:01Z',
            shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
          },
        ],
      },
    ),
  ],
  { ref: 'createShipmentBody' },
)

export type CreateShipmentBody = Static<typeof CreateShipmentBodySchema>

export const CreateShipmentPlanBodySchema = Type.Union(
  [
    Type.Object(
      {
        autoStart: Type.Optional(
          Type.Boolean({
            description:
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            default: true,
          }),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
        ruleIds: Type.Optional(
          Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
            maxItems: 10,
            description: 'Array of `ruleId`s to associate with the shipment',
          }),
        ),
        segments: Type.Array(
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Description of the segment' }),
              ),
              destination: Type.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Destination location of this segment',
              }),
              durationS: Type.Optional(
                Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
              ),
              name: Type.Optional(
                Type.String({ maxLength: 50, description: 'Name of the segment' }),
              ),
              origin: Type.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Origin location of this segment',
              }),
              trackingId: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'ID of the tracking device that produces data for this segment',
                }),
              ),
              transportMode: Type.Union(
                [
                  Type.Literal('car'),
                  Type.Literal('truck'),
                  Type.Literal('sea'),
                  Type.Literal('air'),
                  Type.Literal('undefined'),
                ],
                { description: 'Transport mode of the segment' },
              ),
            },
            {
              additionalProperties: false,
              description: 'A segment of a shipment.',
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
            },
          ),
          {
            minItems: 1,
            maxItems: 20,
            description: 'Array of objects each defining the origin and destination of the segment',
          },
        ),
        subShipment: Type.Optional(
          Type.Boolean({
            description: 'Flag telling if shipment is a subShipment.',
            default: false,
          }),
        ),
      },
      {
        additionalProperties: false,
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
      },
    ),
    Type.Object(
      {
        options: Type.Optional(
          Type.Object(
            {
              calculateDurationsFrom: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('actuals'),
                    Type.Literal('providedEstimate'),
                    Type.Literal('calculatedEstimate'),
                  ],
                  {
                    description:
                      'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                  },
                ),
              ),
              copyTrackingIds: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
                  default: false,
                }),
              ),
            },
            { description: 'Optional parameters for plan creation' },
          ),
        ),
        shipmentId: Type.String({
          pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment ID',
        }),
      },
      {
        additionalProperties: false,
        examples: [
          {
            options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
            shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
          },
        ],
      },
    ),
  ],
  { ref: 'createShipmentPlanBody' },
)

export type CreateShipmentPlanBody = Static<typeof CreateShipmentPlanBodySchema>

export const CreateShipmentReportBodySchema = Type.Object(
  {
    endedAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
      }),
    ),
    endedBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
      }),
    ),
    shipmentPlanIds: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment plan ID',
        }),
        {
          minItems: 1,
          maxItems: 100,
          description:
            'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
        },
      ),
    ),
    startedAfter: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
      }),
    ),
    startedBefore: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
      }),
    ),
  },
  { ref: 'createShipmentReportBody', additionalProperties: false },
)

export type CreateShipmentReportBody = Static<typeof CreateShipmentReportBodySchema>

export const CreateShipmentReportResponseSchema = Type.Object(
  {
    shipmentReportId: Type.String({
      pattern: '^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment report ID',
    }),
  },
  { ref: 'createShipmentReportResponse', additionalProperties: false },
)

export type CreateShipmentReportResponse = Static<typeof CreateShipmentReportResponseSchema>

export const CreateUploadRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 1000, description: 'Large data object description' }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 50, description: 'Large data object name' }),
    ),
  },
  {
    ref: 'createUploadRequest',
    description: 'Data upload creation request',
    examples: [{ description: 'Description for my large data', name: 'My large data' }],
  },
)

export type CreateUploadRequest = Static<typeof CreateUploadRequestSchema>

export const CreateUploadResponseSchema = Type.Object(
  {
    dataId: Type.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
  },
  {
    ref: 'createUploadResponse',
    description: 'Response to data upload creation request',
    examples: [{ dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991' }],
  },
)

export type CreateUploadResponse = Static<typeof CreateUploadResponseSchema>

export const DataSchema = Type.Object(
  {},
  { ref: 'data', description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] },
)

export type Data = Static<typeof DataSchema>

export const DataCountSchema = Type.Integer({
  ref: 'dataCount',
  minimum: 1,
  maximum: 10485760,
  description: 'Number of bytes of the data to download',
})

export type DataCount = Static<typeof DataCountSchema>

export const DataDescriptionSchema = Type.String({
  ref: 'dataDescription',
  minLength: 1,
  maxLength: 1000,
  description: 'Large data object description',
})

export type DataDescription = Static<typeof DataDescriptionSchema>

export const DataIdSchema = Type.String({
  ref: 'dataId',
  pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Large data object identifier',
})

export type DataId = Static<typeof DataIdSchema>

export const DataNameSchema = Type.String({
  ref: 'dataName',
  minLength: 1,
  maxLength: 50,
  description: 'Large data object name',
})

export type DataName = Static<typeof DataNameSchema>

export const DataOffsetSchema = Type.Integer({
  ref: 'dataOffset',
  minimum: 0,
  description: 'Byte offset to the data to be downloaded (inclusive, starts at zero)',
})

export type DataOffset = Static<typeof DataOffsetSchema>

export const DataSizeSchema = Type.Integer({
  ref: 'dataSize',
  minimum: 0,
  description: 'Total size of the data in bytes',
})

export type DataSize = Static<typeof DataSizeSchema>

export const DataUploadStatusSchema = Type.Union(
  [
    Type.Literal('preparing'),
    Type.Literal('pending'),
    Type.Literal('ongoing'),
    Type.Literal('completed'),
    Type.Literal('failed'),
  ],
  { ref: 'dataUploadStatus', description: 'State of the data upload' },
)

export type DataUploadStatus = Static<typeof DataUploadStatusSchema>

export const DateV4Schema = Type.String({ ref: 'dateV4', format: 'date-time' })

export type DateV4 = Static<typeof DateV4Schema>

export const DeleteDevicesRequestBodySchema = Type.Array(
  Type.Union([
    Type.Object(
      {
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'This is a unique ID associated with the device data in HERE Tracking.',
        }),
        unclaimOnly: Type.Optional(
          Type.Boolean({
            description:
              'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
            default: false,
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        externalId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Virtual device external ID, only present when the device is virtual',
        }),
        unclaimOnly: Type.Optional(
          Type.Boolean({
            description:
              'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
            default: false,
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        connectorId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the connector.',
        }),
        externalDeviceId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the device on the external cloud.',
        }),
        removeFromConnectorOnly: Type.Optional(
          Type.Boolean({
            description:
              'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
            default: false,
          }),
        ),
        unclaimOnly: Type.Optional(
          Type.Boolean({
            description:
              'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
            default: false,
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  { ref: 'deleteDevicesRequestBody' },
)

export type DeleteDevicesRequestBody = Static<typeof DeleteDevicesRequestBodySchema>

export const DeleteDevicesRequestBodyConnectorIdVariantSchema = Type.Object(
  {
    connectorId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the connector.',
    }),
    externalDeviceId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the device on the external cloud.',
    }),
    removeFromConnectorOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
        default: false,
      }),
    ),
    unclaimOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
        default: false,
      }),
    ),
  },
  { ref: 'deleteDevicesRequestBodyConnectorIdVariant', additionalProperties: false },
)

export type DeleteDevicesRequestBodyConnectorIdVariant = Static<
  typeof DeleteDevicesRequestBodyConnectorIdVariantSchema
>

export const DeleteDevicesRequestBodyExternalIdVariantSchema = Type.Object(
  {
    externalId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Virtual device external ID, only present when the device is virtual',
    }),
    unclaimOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
        default: false,
      }),
    ),
  },
  { ref: 'deleteDevicesRequestBodyExternalIdVariant', additionalProperties: false },
)

export type DeleteDevicesRequestBodyExternalIdVariant = Static<
  typeof DeleteDevicesRequestBodyExternalIdVariantSchema
>

export const DeleteDevicesRequestBodyTrackingIdVariantSchema = Type.Object(
  {
    trackingId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'This is a unique ID associated with the device data in HERE Tracking.',
    }),
    unclaimOnly: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
        default: false,
      }),
    ),
  },
  { ref: 'deleteDevicesRequestBodyTrackingIdVariant', additionalProperties: false },
)

export type DeleteDevicesRequestBodyTrackingIdVariant = Static<
  typeof DeleteDevicesRequestBodyTrackingIdVariantSchema
>

export const DescriptionSchema = Type.String({ ref: 'description', maxLength: 1000 })

export type Description = Static<typeof DescriptionSchema>

export const DestinationSchema = Type.String({
  ref: 'destination',
  pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Destination location of this segment',
})

export type Destination = Static<typeof DestinationSchema>

export const DetentionCountSchema = Type.Intersect(
  [
    Type.Object({
      DETENTION_ENDED: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      DETENTION_STARTED: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      eventSource: Type.Literal('detention'),
    }),
    Type.Object({
      ruleId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      ),
      total: Type.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { ref: 'detentionCount' },
)

export type DetentionCount = Static<typeof DetentionCountSchema>

export const DeviceSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        minLength: 8,
        description: 'Virtual device application ID, only present when the device is virtual',
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    trackingId: Type.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  },
  { ref: 'device', description: 'Response body contains a single device object.\n' },
)

export type Device = Static<typeof DeviceSchema>

export const DeviceCountsResponseJsonSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 1000,
          description: 'The number of items in the response.',
          default: 1000,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Intersect([
              Type.Object({
                FALSE_TO_TRUE: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                TRUE_TO_FALSE: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: Type.Union([
                  Type.Literal('attach'),
                  Type.Literal('tamper'),
                  Type.Literal('online'),
                ]),
              }),
              Type.Object({
                ruleId: Type.Optional(
                  Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: Type.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                ABOVE_RANGE: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                BELOW_RANGE: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                IN_RANGE: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: Type.Union([
                  Type.Literal('battery'),
                  Type.Literal('humidity'),
                  Type.Literal('pressure'),
                  Type.Literal('temperature'),
                ]),
              }),
              Type.Object({
                ruleId: Type.Optional(
                  Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: Type.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                EVENT: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: Type.Literal('acceleration'),
              }),
              Type.Object({
                ruleId: Type.Optional(
                  Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: Type.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                INSIDE_GEOFENCE: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                OUTSIDE_GEOFENCE: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: Type.Literal('geofence'),
              }),
              Type.Object({
                ruleId: Type.Optional(
                  Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: Type.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                DWELLING_ENDED: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                DWELLING_STARTED: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: Type.Literal('dwelling'),
              }),
              Type.Object({
                ruleId: Type.Optional(
                  Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: Type.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                DETENTION_ENDED: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                DETENTION_STARTED: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: Type.Literal('detention'),
              }),
              Type.Object({
                ruleId: Type.Optional(
                  Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: Type.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                UNUTILIZED: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                UTILIZED: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: Type.Literal('utilization'),
              }),
              Type.Object({
                ruleId: Type.Optional(
                  Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: Type.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                SHIPMENT_DELAYED: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                SHIPMENT_EARLY: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                SHIPMENT_ON_TIME: Type.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: Type.Literal('shipmentSchedule'),
              }),
              Type.Object({
                ruleId: Type.Optional(
                  Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: Type.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ]),
          ]),
        ),
      ),
    }),
  ],
  { ref: 'deviceCountsResponseJson' },
)

export type DeviceCountsResponseJson = Static<typeof DeviceCountsResponseJsonSchema>

export const DeviceEnabledSchema = Type.Boolean({
  ref: 'deviceEnabled',
  description:
    'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
})

export type DeviceEnabled = Static<typeof DeviceEnabledSchema>

export const DeviceIdSchema = Type.String({
  ref: 'deviceId',
  minLength: 1,
  maxLength: 50,
  description: 'Device ID of a provisioned device',
})

export type DeviceId = Static<typeof DeviceIdSchema>

export const DeviceNameSchema = Type.String({
  ref: 'deviceName',
  minLength: 1,
  maxLength: 50,
  description: 'The name of the device. Must be unique within a project.',
})

export type DeviceName = Static<typeof DeviceNameSchema>

export const DeviceSecretSchema = Type.String({
  ref: 'deviceSecret',
  description:
    'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
})

export type DeviceSecret = Static<typeof DeviceSecretSchema>

export const DistanceMSchema = Type.Number({
  ref: 'distanceM',
  minimum: 0,
  description:
    'Send an update if the device has moved farther than the specified distance in meters',
})

export type DistanceM = Static<typeof DistanceMSchema>

export const DriverIdSchema = Type.String({
  ref: 'driverId',
  minLength: 1,
  maxLength: 50,
  description: 'Identifier of the driver.',
})

export type DriverId = Static<typeof DriverIdSchema>

export const DriverInfoSchema = Type.Object(
  {
    autoProvisionCallbackDevices: Type.Optional(
      Type.Boolean({
        description: 'If true, it indicates that this one is a self-provisioning callback driver.',
      }),
    ),
    driverId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the driver.',
    }),
    driverSyncMethod: Type.Union(
      [Type.Literal('push'), Type.Literal('pull'), Type.Literal('none')],
      { description: 'Driver synchronization method' },
    ),
    driverType: Type.Union(
      [Type.Literal('tracker-device'), Type.Literal('transporter'), Type.Literal('internal')],
      { description: 'Driver type.' },
    ),
    externalCloudInfoSchema: Type.Array(
      Type.Object({
        hidden: Type.Optional(
          Type.Boolean({ description: 'Indicates whether cloud info parameter is hidden.' }),
        ),
        key: Type.String({ maxLength: 100, description: 'Key of external cloud info parameter.' }),
        label: Type.String({ description: 'Label of external cloud info parameter.' }),
      }),
    ),
    provider: Type.String({
      description: 'Name/description of the external cloud that the driver represents.\n',
    }),
    strategy: Type.Object({
      managerId: Type.Optional(
        Type.String({ minLength: 1, maxLength: 50, description: 'Identifier of the manager.' }),
      ),
      name: Type.Optional(Type.String({ description: 'A strategy name' })),
    }),
    version: Type.Integer({ description: 'Version number of the driver.' }),
  },
  {
    ref: 'driverInfo',
    additionalProperties: false,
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
  },
)

export type DriverInfo = Static<typeof DriverInfoSchema>

export const DurationSSchema = Type.Integer({
  ref: 'durationS',
  minimum: 0,
  description: 'Segment duration in seconds.',
})

export type DurationS = Static<typeof DurationSSchema>

export const DwellingCountSchema = Type.Intersect(
  [
    Type.Object({
      DWELLING_ENDED: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      DWELLING_STARTED: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      eventSource: Type.Literal('dwelling'),
    }),
    Type.Object({
      ruleId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      ),
      total: Type.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { ref: 'dwellingCount' },
)

export type DwellingCount = Static<typeof DwellingCountSchema>

export const EmailBounceSchema = Type.Boolean({
  ref: 'emailBounce',
  description:
    "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
})

export type EmailBounce = Static<typeof EmailBounceSchema>

export const EndIndexSchema = Type.Optional(
  Type.Integer({
    ref: 'endIndex',
    minimum: 0,
    description: 'End of returned block from a list. Default 100.',
    default: 100,
  }),
)

export type EndIndex = Static<typeof EndIndexSchema>

export const EndedAfterSchema = Type.String({
  ref: 'endedAfter',
  format: 'date-time',
  description:
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
})

export type EndedAfter = Static<typeof EndedAfterSchema>

export const EndedBeforeSchema = Type.String({
  ref: 'endedBefore',
  format: 'date-time',
  description:
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
})

export type EndedBefore = Static<typeof EndedBeforeSchema>

export const EpoSliceSchema = Type.Integer({
  ref: 'epoSlice',
  minimum: 1,
  maximum: 10,
  description:
    'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
})

export type EpoSlice = Static<typeof EpoSliceSchema>

export const EpoTypeEpoSchema = Type.Literal('epo', {
  ref: 'epoTypeEpo',
  description: '3-30 days prediction orbit (ephemeris)',
})

export type EpoTypeEpo = Static<typeof EpoTypeEpoSchema>

export const EpoTypeQepoSchema = Type.Literal('qepo', {
  ref: 'epoTypeQepo',
  description: '6-hour prediction orbit (ephemeris)',
})

export type EpoTypeQepo = Static<typeof EpoTypeQepoSchema>

export const EventSourceWithoutStockSchema = Type.Union(
  [
    Type.Literal('attach'),
    Type.Literal('battery'),
    Type.Literal('geofence'),
    Type.Literal('humidity'),
    Type.Literal('pressure'),
    Type.Literal('tamper'),
    Type.Literal('temperature'),
    Type.Literal('acceleration'),
    Type.Literal('dwelling'),
    Type.Literal('detention'),
    Type.Literal('utilization'),
    Type.Literal('online'),
    Type.Literal('shipmentSchedule'),
  ],
  { ref: 'eventSourceWithoutStock', description: 'Source of the event.\n' },
)

export type EventSourceWithoutStock = Static<typeof EventSourceWithoutStockSchema>

export const EventTypeDeviceCountSchema = Type.Number({
  ref: 'eventTypeDeviceCount',
  description: 'Number of devices currently in this event state.\n',
})

export type EventTypeDeviceCount = Static<typeof EventTypeDeviceCountSchema>

export const ExternalCloudInfoSchema = Type.Object(
  {},
  {
    ref: 'externalCloudInfo',
    description:
      "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
  },
)

export type ExternalCloudInfo = Static<typeof ExternalCloudInfoSchema>

export const ExternalCloudInfoSchemaSchema = Type.Array(
  Type.Object({
    hidden: Type.Optional(
      Type.Boolean({ description: 'Indicates whether cloud info parameter is hidden.' }),
    ),
    key: Type.String({ maxLength: 100, description: 'Key of external cloud info parameter.' }),
    label: Type.String({ description: 'Label of external cloud info parameter.' }),
  }),
  { ref: 'externalCloudInfoSchema' },
)

export type ExternalCloudInfoSchema = Static<typeof ExternalCloudInfoSchemaSchema>

export const ExternalCloudInfoSchemaItemSchema = Type.Object(
  {
    hidden: Type.Optional(
      Type.Boolean({ description: 'Indicates whether cloud info parameter is hidden.' }),
    ),
    key: Type.String({ maxLength: 100, description: 'Key of external cloud info parameter.' }),
    label: Type.String({ description: 'Label of external cloud info parameter.' }),
  },
  { ref: 'externalCloudInfoSchemaItem' },
)

export type ExternalCloudInfoSchemaItem = Static<typeof ExternalCloudInfoSchemaItemSchema>

export const ExternalDeviceSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
      }),
    ),
    externalDeviceId: Type.String({ minLength: 1, maxLength: 50 }),
    externalDeviceInfo: Type.Optional(
      Type.Object(
        {},
        { description: 'Other extra information related to the external device or shipment ID.' },
      ),
    ),
  },
  { ref: 'externalDevice', additionalProperties: false },
)

export type ExternalDevice = Static<typeof ExternalDeviceSchema>

export const ExternalDeviceDetailsSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description:
        'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
    }),
    externalDeviceId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the device on the external cloud.',
    }),
    externalDeviceInfo: Type.Optional(
      Type.Object(
        {},
        { description: 'Other extra information related to the external device or shipment ID.' },
      ),
    ),
    info: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
        },
      ),
    ),
    localDeviceId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'Device id in TC. Either trackingId or shipmentId.',
      }),
    ),
    provisioning: Type.Union(
      [Type.Literal('provisioning'), Type.Literal('provisioned'), Type.Literal('failed')],
      {
        description:
          'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
      },
    ),
  },
  { ref: 'externalDeviceDetails', additionalProperties: false },
)

export type ExternalDeviceDetails = Static<typeof ExternalDeviceDetailsSchema>

export const ExternalDeviceIdSchema = Type.String({
  ref: 'externalDeviceId',
  minLength: 1,
  maxLength: 50,
  description: 'Identifier of the device on the external cloud.',
})

export type ExternalDeviceId = Static<typeof ExternalDeviceIdSchema>

export const ExternalDeviceInfoSchema = Type.Object(
  {},
  {
    ref: 'externalDeviceInfo',
    description: 'Other extra information related to the external device or shipment ID.',
  },
)

export type ExternalDeviceInfo = Static<typeof ExternalDeviceInfoSchema>

export const ExternalIdSchema = Type.String({
  ref: 'externalId',
  minLength: 1,
  maxLength: 50,
  description: 'Virtual device external ID, only present when the device is virtual',
})

export type ExternalId = Static<typeof ExternalIdSchema>

export const ExternalLocationIdSchema = Type.String({
  ref: 'externalLocationId',
  minLength: 1,
  maxLength: 100,
  description: 'External location id in external cloud',
})

export type ExternalLocationId = Static<typeof ExternalLocationIdSchema>

export const FailedSchema = Type.Integer({
  ref: 'failed',
  description: 'The number of devices for which all planned upload operations failed.',
})

export type Failed = Static<typeof FailedSchema>

export const FileNameSchema = Type.String({
  ref: 'fileName',
  minLength: 1,
  maxLength: 50,
  description: 'The name of the upload file.',
})

export type FileName = Static<typeof FileNameSchema>

export const GeofenceCountSchema = Type.Intersect(
  [
    Type.Object({
      INSIDE_GEOFENCE: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      OUTSIDE_GEOFENCE: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      eventSource: Type.Literal('geofence'),
    }),
    Type.Object({
      ruleId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      ),
      total: Type.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { ref: 'geofenceCount' },
)

export type GeofenceCount = Static<typeof GeofenceCountSchema>

export const GeofenceIdSchema = Type.String({
  ref: 'geofenceId',
  format: 'uuid',
  description: 'Geofence ID',
})

export type GeofenceId = Static<typeof GeofenceIdSchema>

export const GeofenceIdValueSchema = Type.Object(
  {
    geofenceId: Type.String({
      format: 'uuid',
      description: 'Geofence ID on which the `value` is calculated\n',
    }),
    value: Type.Number({
      description:
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
    }),
  },
  { ref: 'geofenceIdValue' },
)

export type GeofenceIdValue = Static<typeof GeofenceIdValueSchema>

export const GeofencesSchema = Type.Array(
  Type.String({ format: 'uuid', description: 'Geofence ID' }),
  { ref: 'geofences', maxItems: 10, description: 'Geofence IDs to be associated with the device' },
)

export type Geofences = Static<typeof GeofencesSchema>

export const GetConnectorExternalDevicesResponseSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object(
        {
          enabled: Type.Boolean({
            description:
              'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
          }),
          externalDeviceId: Type.String({
            minLength: 1,
            maxLength: 50,
            description: 'Identifier of the device on the external cloud.',
          }),
          externalDeviceInfo: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Other extra information related to the external device or shipment ID.',
              },
            ),
          ),
          info: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
              },
            ),
          ),
          localDeviceId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'Device id in TC. Either trackingId or shipmentId.',
            }),
          ),
          provisioning: Type.Union(
            [Type.Literal('provisioning'), Type.Literal('provisioned'), Type.Literal('failed')],
            {
              description:
                'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
            },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { ref: 'getConnectorExternalDevicesResponse', additionalProperties: false },
)

export type GetConnectorExternalDevicesResponse = Static<
  typeof GetConnectorExternalDevicesResponseSchema
>

export const GetConnectorForExternalDeviceResponseSchema = Type.Object(
  {
    items: Type.Array(
      Type.Object(
        {
          connectorId: Type.String({
            minLength: 1,
            maxLength: 50,
            description: 'Identifier of the connector.',
          }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'getConnectorForExternalDeviceResponse', additionalProperties: false },
)

export type GetConnectorForExternalDeviceResponse = Static<
  typeof GetConnectorForExternalDeviceResponseSchema
>

export const GetMetadataResponseSchema = Type.Object(
  {
    completedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time when data upload was completed' }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Time when data upload was created',
    }),
    dataId: Type.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 1000, description: 'Large data object description' }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 50, description: 'Large data object name' }),
    ),
    numberOfParts: Type.Integer({ description: 'Number of parts' }),
    size: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Total size of the data in bytes' }),
    ),
    status: Type.Union(
      [
        Type.Literal('preparing'),
        Type.Literal('pending'),
        Type.Literal('ongoing'),
        Type.Literal('completed'),
        Type.Literal('failed'),
      ],
      { description: 'State of the data upload' },
    ),
    trackingId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'ID of the device that produced this data',
    }),
  },
  {
    ref: 'getMetadataResponse',
    description: 'Metadata for a large data object',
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
  },
)

export type GetMetadataResponse = Static<typeof GetMetadataResponseSchema>

export const GetResultsResponseSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object(
        {
          connectorId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the connector.',
            }),
          ),
          deviceId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'Device ID of a provisioned device',
            }),
          ),
          deviceSecret: Type.Optional(
            Type.String({
              description:
                'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
            }),
          ),
          errors: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  code: Type.Optional(Type.Integer({ description: 'Error code' })),
                  details: Type.Optional(Type.String({ description: 'Error details' })),
                  message: Type.Optional(Type.String({ description: 'Error description' })),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          externalDeviceId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the device on the external cloud.',
            }),
          ),
          externalId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'Virtual device external ID, only present when the device is virtual',
            }),
          ),
          name: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'The name of the device. Must be unique within a project.',
            }),
          ),
          trackingId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('ongoing'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
        Type.Literal('acknowledged'),
      ],
      { description: 'Status of the bulk upload.' },
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('create'), Type.Literal('delete')], {
        description: 'Type of bulk job (either `create` or `delete`)',
      }),
    ),
  },
  { ref: 'getResultsResponse', additionalProperties: false },
)

export type GetResultsResponse = Static<typeof GetResultsResponseSchema>

export const GetShipmentReportResultForMetricResponseSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
    ),
    items: Type.Optional(
      Type.Array(
        Type.Object({
          ids: Type.Optional(
            Type.Object(
              {
                locationId: Type.Optional(
                  Type.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Location ID',
                  }),
                ),
                segmentId: Type.Optional(
                  Type.String({
                    pattern:
                      '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Segment ID',
                  }),
                ),
                segmentPlanId: Type.Optional(
                  Type.String({
                    pattern:
                      '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Segment plan ID',
                  }),
                ),
                shipmentId: Type.Optional(
                  Type.String({
                    pattern:
                      '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Shipment ID',
                  }),
                ),
                shipmentPlanId: Type.Optional(
                  Type.String({
                    pattern:
                      '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Shipment plan ID',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
              },
            ),
          ),
          statistics: Type.Optional(
            Type.Object(
              {
                avg: Type.Optional(
                  Type.Number({ description: 'Average value taken over metric values.\n' }),
                ),
                val: Type.Optional(Type.Number({ description: 'Value of a metric.\n' })),
              },
              {
                additionalProperties: false,
                description: 'Calculated statistics of the given metric.\n',
              },
            ),
          ),
          statisticsCount: Type.Optional(
            Type.Integer({
              description: 'How many inputs were used to calculate the given metric.\n',
            }),
          ),
        }),
      ),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of items as specified in request',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    total: Type.Optional(Type.Integer({ minimum: 0, description: 'Total number of items' })),
  },
  { ref: 'getShipmentReportResultForMetricResponse' },
)

export type GetShipmentReportResultForMetricResponse = Static<
  typeof GetShipmentReportResultForMetricResponseSchema
>

export const GetShipmentReportStatusResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object({
        code: Type.Integer({ description: 'An HTTP status code' }),
        details: Type.Optional(
          Type.Any({
            description: 'An optional object containing more information about the error',
          }),
        ),
        error: Type.String({ description: 'An HTTP error description' }),
        id: Type.String({
          format: 'uuid',
          description: 'An error ID that allows you to trace the error details',
        }),
        message: Type.Optional(
          Type.String({ description: 'Descriptive text that explains the error' }),
        ),
      }),
    ),
    status: Type.Union([
      Type.Literal('completed'),
      Type.Literal('failed'),
      Type.Literal('ongoing'),
      Type.Literal('pending'),
    ]),
  },
  { ref: 'getShipmentReportStatusResponse', additionalProperties: false },
)

export type GetShipmentReportStatusResponse = Static<typeof GetShipmentReportStatusResponseSchema>

export const GetShipmentReportSummaryResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'When generation of the shipment report was completed.\n',
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When generation of the shipment report was started.\n',
    }),
    totalLocationCount: Type.Integer({
      description: 'Count of locations over all segment plans in the shipment report.\n',
    }),
    totalSegmentPlanCount: Type.Integer({
      description: 'Count of segment plans in the shipments report.\n',
    }),
    totalSegmentsCount: Type.Integer({
      description: 'Count of segments over all segment plans in the shipment report.\n',
    }),
    totalShipmentPlanCount: Type.Integer({
      description: 'Count of shipment plans in the shipments report.\n',
    }),
    totalShipmentsCount: Type.Integer({
      description: 'Count of shipments over all shipment plans in the shipment report.\n',
    }),
  },
  { ref: 'getShipmentReportSummaryResponse', additionalProperties: false },
)

export type GetShipmentReportSummaryResponse = Static<typeof GetShipmentReportSummaryResponseSchema>

export const GetStatusResponseSchema = Type.Object(
  {
    failed: Type.Integer({
      description: 'The number of devices for which all planned upload operations failed.',
    }),
    fileName: Type.Optional(
      Type.String({ minLength: 1, maxLength: 50, description: 'The name of the upload file.' }),
    ),
    partiallySucceeded: Type.Integer({
      description: 'The number of devices for which some upload operations succeeded.',
    }),
    pending: Type.Integer({
      description: 'The number of devices that are still waiting upload operations to be done.',
    }),
    progress: Type.Number({
      minimum: 0,
      maximum: 100,
      description: 'The percentage of the job that was completed at the time of the request.',
    }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('ongoing'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
        Type.Literal('acknowledged'),
      ],
      { description: 'Status of the bulk upload.' },
    ),
    succeeded: Type.Integer({
      description: 'The number of devices for which all planned upload operations succeeded.',
    }),
    total: Type.Integer({ description: 'The total number of devices to be uploaded in this job.' }),
    type: Type.Optional(
      Type.Union([Type.Literal('create'), Type.Literal('delete')], {
        description: 'Type of bulk job (either `create` or `delete`)',
      }),
    ),
  },
  { ref: 'getStatusResponse', additionalProperties: false },
)

export type GetStatusResponse = Static<typeof GetStatusResponseSchema>

export const GnssTypeSchema = Type.Union([Type.Literal('gps'), Type.Literal('gpsAndGlonass')], {
  ref: 'gnssType',
  description:
    'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
})

export type GnssType = Static<typeof GnssTypeSchema>

export const IdsSchema = Type.Object(
  {
    locationId: Type.Optional(
      Type.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Location ID',
      }),
    ),
    segmentId: Type.Optional(
      Type.String({
        pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Segment ID',
      }),
    ),
    segmentPlanId: Type.Optional(
      Type.String({
        pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Segment plan ID',
      }),
    ),
    shipmentId: Type.Optional(
      Type.String({
        pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment ID',
      }),
    ),
    shipmentPlanId: Type.Optional(
      Type.String({
        pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment plan ID',
      }),
    ),
  },
  { ref: 'ids', additionalProperties: false },
)

export type Ids = Static<typeof IdsSchema>

export const IngestSegmentBodySchema = Type.Object(
  {
    calculatedEta: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Estimated time of arrival for the segment',
      }),
    ),
    calculatedEtd: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Estimated time of departure for the segment',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: Type.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Destination location of this segment',
    }),
    endedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when the segment ended',
      }),
    ),
    name: Type.String({ maxLength: 50, description: 'Name of the segment' }),
    origin: Type.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Origin location of this segment',
    }),
    providedEta: Type.Optional(
      Type.String({ format: 'date-time', description: 'User provided ETA for the segment' }),
    ),
    providedEtd: Type.Optional(
      Type.String({ format: 'date-time', description: 'User provided ETD for the segment' }),
    ),
    startedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when the segment started',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('ongoing'),
        Type.Literal('completed'),
        Type.Literal('cancelled'),
      ],
      { description: 'Status of the segment' },
    ),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'ID of the tracking device that produces data for this segment',
      }),
    ),
    transportMode: Type.Union(
      [
        Type.Literal('car'),
        Type.Literal('truck'),
        Type.Literal('sea'),
        Type.Literal('air'),
        Type.Literal('undefined'),
      ],
      { description: 'Transport mode of the segment' },
    ),
  },
  {
    ref: 'ingestSegmentBody',
    additionalProperties: false,
    description: 'Last known segments for a shipment',
  },
)

export type IngestSegmentBody = Static<typeof IngestSegmentBodySchema>

export const IngestShipmentBodySchema = Type.Object(
  {
    segments: Type.Optional(
      Type.Array(
        Type.Object(
          {
            calculatedEta: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Estimated time of arrival for the segment',
              }),
            ),
            calculatedEtd: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Estimated time of departure for the segment',
              }),
            ),
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            destination: Type.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Destination location of this segment',
            }),
            endedAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Timestamp indicating when the segment ended',
              }),
            ),
            name: Type.String({ maxLength: 50, description: 'Name of the segment' }),
            origin: Type.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Origin location of this segment',
            }),
            providedEta: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'User provided ETA for the segment',
              }),
            ),
            providedEtd: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'User provided ETD for the segment',
              }),
            ),
            startedAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Timestamp indicating when the segment started',
              }),
            ),
            status: Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('ongoing'),
                Type.Literal('completed'),
                Type.Literal('cancelled'),
              ],
              { description: 'Status of the segment' },
            ),
            trackingId: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: Type.Union(
              [
                Type.Literal('car'),
                Type.Literal('truck'),
                Type.Literal('sea'),
                Type.Literal('air'),
                Type.Literal('undefined'),
              ],
              { description: 'Transport mode of the segment' },
            ),
          },
          { additionalProperties: false, description: 'Last known segments for a shipment' },
        ),
        {
          minItems: 1,
          maxItems: 20,
          description: 'Array of objects each defining the origin and destination of the segment',
        },
      ),
    ),
  },
  {
    ref: 'ingestShipmentBody',
    additionalProperties: false,
    description: 'Last known shipment data',
  },
)

export type IngestShipmentBody = Static<typeof IngestShipmentBodySchema>

export const JobIdSchema = Type.String({
  ref: 'jobId',
  pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Bulk upload job ID',
})

export type JobId = Static<typeof JobIdSchema>

export const LicenseInfoResultSchema = Type.Object(
  {
    end: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'End of returned block from a list. Default 100.',
        default: 100,
      }),
    ),
    licenses: Type.Array(
      Type.Object({
        appId: Type.Optional(
          Type.String({ minLength: 8, description: 'A project application id.' }),
        ),
        expired: Type.Optional(Type.Boolean({ description: 'True if a license has expired.' })),
        expiryDate: Type.Optional(Type.String({ description: 'A license expiration date.' })),
        features: Type.Optional(
          Type.Array(Type.String(), { description: 'Features supported by the license plan.' }),
        ),
        projectDescription: Type.Optional(
          Type.String({ minLength: 1, maxLength: 250, description: 'Project description' }),
        ),
        projectHrn: Type.Optional(
          Type.String({ pattern: '^hrn:here.*$', description: 'Project HRN' }),
        ),
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
        projectName: Type.Optional(
          Type.String({ minLength: 1, maxLength: 50, description: 'Project name' }),
        ),
        quota: Type.Optional(
          Type.Object({
            provisioning: Type.Optional(
              Type.Number({ description: 'The number of devices that can still be provisioned.' }),
            ),
          }),
        ),
        realm: Type.Optional(Type.String({ description: 'Platform application realm.' })),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('evaluation'),
              Type.Literal('commercial'),
              Type.Literal('platformApp'),
              Type.Literal('platform'),
            ],
            { description: 'A license type.' },
          ),
        ),
      }),
      { description: 'Developer plan licenses for HERE Tracking' },
    ),
    start: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Start of returned block from a list. Default 0.',
        default: 0,
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Total number of elements that can be received with current query.',
        default: 0,
      }),
    ),
  },
  { ref: 'licenseInfoResult' },
)

export type LicenseInfoResult = Static<typeof LicenseInfoResultSchema>

export const ListMetadatasResponseSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object(
        {
          completedAt: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Time when data upload was completed',
            }),
          ),
          createdAt: Type.String({
            format: 'date-time',
            description: 'Time when data upload was created',
          }),
          dataId: Type.String({
            pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Large data object identifier',
          }),
          description: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 1000,
              description: 'Large data object description',
            }),
          ),
          name: Type.Optional(
            Type.String({ minLength: 1, maxLength: 50, description: 'Large data object name' }),
          ),
          numberOfParts: Type.Integer({ description: 'Number of parts' }),
          size: Type.Optional(
            Type.Integer({ minimum: 0, description: 'Total size of the data in bytes' }),
          ),
          status: Type.Union(
            [
              Type.Literal('preparing'),
              Type.Literal('pending'),
              Type.Literal('ongoing'),
              Type.Literal('completed'),
              Type.Literal('failed'),
            ],
            { description: 'State of the data upload' },
          ),
          trackingId: Type.String({
            minLength: 1,
            maxLength: 50,
            description: 'ID of the device that produced this data',
          }),
        },
        {
          description: 'Metadata for a large data object',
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
        },
      ),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { ref: 'listMetadatasResponse', additionalProperties: false },
)

export type ListMetadatasResponse = Static<typeof ListMetadatasResponseSchema>

export const ListOfPeriodsSchema = Type.Object(
  {
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp of the beginning of the event\n',
    }),
    trackingId: Type.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
    value: Type.Number({ description: 'Duration of the event in seconds' }),
  },
  { ref: 'listOfPeriods' },
)

export type ListOfPeriods = Static<typeof ListOfPeriodsSchema>

export const ListPartsResponseSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object(
        {
          md5: Type.Optional(
            Type.String({
              minLength: 32,
              maxLength: 32,
              description: 'MD5 digest of the data (hexadecimal representation)',
            }),
          ),
          partNumber: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 10000,
              description: 'Part number for a large data object',
            }),
          ),
          size: Type.Optional(Type.Integer({ minimum: 0, description: 'Part size in bytes' })),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('ongoing'),
                Type.Literal('completed'),
                Type.Literal('failed'),
              ],
              { description: 'State of the data part upload' },
            ),
          ),
        },
        {
          description: 'Information about uploaded part',
          examples: [
            {
              md5: 'b026324c6904b2a9cb4b88d6d61c81d1',
              partNumber: 1,
              size: 1,
              status: 'completed',
            },
          ],
        },
      ),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { ref: 'listPartsResponse', additionalProperties: false },
)

export type ListPartsResponse = Static<typeof ListPartsResponseSchema>

export const ListProjectsJobsResponseSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object(
        {
          jobId: Type.String({
            pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Bulk upload job ID',
          }),
          status: Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('ongoing'),
              Type.Literal('completed'),
              Type.Literal('failed'),
              Type.Literal('cancelled'),
              Type.Literal('acknowledged'),
            ],
            { description: 'Status of the bulk upload.' },
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('create'), Type.Literal('delete')], {
              description: 'Type of bulk job (either `create` or `delete`)',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { ref: 'listProjectsJobsResponse', additionalProperties: false },
)

export type ListProjectsJobsResponse = Static<typeof ListProjectsJobsResponseSchema>

export const LocalDeviceIdSchema = Type.String({
  ref: 'localDeviceId',
  minLength: 1,
  maxLength: 50,
  description: 'Device id in TC. Either trackingId or shipmentId.',
})

export type LocalDeviceId = Static<typeof LocalDeviceIdSchema>

export const ManagerIdSchema = Type.String({
  ref: 'managerId',
  minLength: 1,
  maxLength: 50,
  description: 'Identifier of the manager.',
})

export type ManagerId = Static<typeof ManagerIdSchema>

export const Md5DigestSchema = Type.String({
  ref: 'md5Digest',
  minLength: 32,
  maxLength: 32,
  description: 'MD5 digest of the data (hexadecimal representation)',
})

export type Md5Digest = Static<typeof Md5DigestSchema>

export const MediatekEpoConfigSchema = Type.Object(
  {
    epoSlice: Type.Integer({
      minimum: 1,
      maximum: 10,
      description:
        'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
    }),
    epoType: Type.Literal('epo', { description: '3-30 days prediction orbit (ephemeris)' }),
    gnssType: Type.Union([Type.Literal('gps'), Type.Literal('gpsAndGlonass')], {
      description:
        'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
    }),
    provider: Type.Literal('mediatek', { description: 'Assistance data provider MediaTek' }),
  },
  { ref: 'mediatekEpoConfig' },
)

export type MediatekEpoConfig = Static<typeof MediatekEpoConfigSchema>

export const MediatekQepoConfigSchema = Type.Object(
  {
    epoType: Type.Literal('qepo', { description: '6-hour prediction orbit (ephemeris)' }),
    gnssType: Type.Union([Type.Literal('gps'), Type.Literal('gpsAndGlonass')], {
      description:
        'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
    }),
    provider: Type.Literal('mediatek', { description: 'Assistance data provider MediaTek' }),
  },
  { ref: 'mediatekQepoConfig' },
)

export type MediatekQepoConfig = Static<typeof MediatekQepoConfigSchema>

export const MetadataItemSchema = Type.Object(
  {
    completedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time when data upload was completed' }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Time when data upload was created',
    }),
    dataId: Type.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 1000, description: 'Large data object description' }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 50, description: 'Large data object name' }),
    ),
    numberOfParts: Type.Integer({ description: 'Number of parts' }),
    size: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Total size of the data in bytes' }),
    ),
    status: Type.Union(
      [
        Type.Literal('preparing'),
        Type.Literal('pending'),
        Type.Literal('ongoing'),
        Type.Literal('completed'),
        Type.Literal('failed'),
      ],
      { description: 'State of the data upload' },
    ),
    trackingId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'ID of the device that produced this data',
    }),
  },
  {
    ref: 'metadataItem',
    description: 'Metadata for a large data object',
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
  },
)

export type MetadataItem = Static<typeof MetadataItemSchema>

export const MetricSchema = Type.Union(
  [
    Type.Literal('shipmentPlanPunctualityAtOrigin'),
    Type.Literal('shipmentPlanPunctualityAtDestination'),
    Type.Literal('segmentPlanPunctualityAtOrigin'),
    Type.Literal('segmentPlanPunctualityAtDestination'),
    Type.Literal('shipmentPunctualityAtOrigin'),
    Type.Literal('shipmentPunctualityAtDestination'),
    Type.Literal('segmentPunctualityAtOrigin'),
    Type.Literal('segmentPunctualityAtDestination'),
    Type.Literal('locationDwelling'),
  ],
  { ref: 'metric' },
)

export type Metric = Static<typeof MetricSchema>

export const MetricStatisticsSchema = Type.Object(
  {
    avg: Type.Optional(Type.Number({ description: 'Average value taken over metric values.\n' })),
    val: Type.Optional(Type.Number({ description: 'Value of a metric.\n' })),
  },
  { ref: 'metricStatistics', additionalProperties: false },
)

export type MetricStatistics = Static<typeof MetricStatisticsSchema>

export const NameSchema = Type.String({ ref: 'name', maxLength: 50 })

export type Name = Static<typeof NameSchema>

export const NumberOfPartsSchema = Type.Integer({
  ref: 'numberOfParts',
  description: 'Number of parts',
})

export type NumberOfParts = Static<typeof NumberOfPartsSchema>

export const OriginSchema = Type.String({
  ref: 'origin',
  pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Origin location of this segment',
})

export type Origin = Static<typeof OriginSchema>

export const Paginated1000ResponseCountSchema = Type.Integer({
  ref: 'paginated1000ResponseCount',
  minimum: 0,
  maximum: 1000,
  description: 'Number of items returned in the response',
})

export type Paginated1000ResponseCount = Static<typeof Paginated1000ResponseCountSchema>

export const Paginated1000ResponseLimitSchema = Type.Integer({
  ref: 'paginated1000ResponseLimit',
  minimum: 1,
  maximum: 1000,
  description: 'Maximum number of items as specified in request',
})

export type Paginated1000ResponseLimit = Static<typeof Paginated1000ResponseLimitSchema>

export const PaginatedResponseTotalSchema = Type.Integer({
  ref: 'paginatedResponseTotal',
  minimum: 0,
  description: 'Total number of items',
})

export type PaginatedResponseTotal = Static<typeof PaginatedResponseTotalSchema>

export const PartItemSchema = Type.Object(
  {
    md5: Type.Optional(
      Type.String({
        minLength: 32,
        maxLength: 32,
        description: 'MD5 digest of the data (hexadecimal representation)',
      }),
    ),
    partNumber: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Part number for a large data object',
      }),
    ),
    size: Type.Optional(Type.Integer({ minimum: 0, description: 'Part size in bytes' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('ongoing'),
          Type.Literal('completed'),
          Type.Literal('failed'),
        ],
        { description: 'State of the data part upload' },
      ),
    ),
  },
  {
    ref: 'partItem',
    description: 'Information about uploaded part',
    examples: [
      { md5: 'b026324c6904b2a9cb4b88d6d61c81d1', partNumber: 1, size: 1, status: 'completed' },
    ],
  },
)

export type PartItem = Static<typeof PartItemSchema>

export const PartNumberSchema = Type.Integer({
  ref: 'partNumber',
  minimum: 1,
  maximum: 10000,
  description: 'Part number for a large data object',
})

export type PartNumber = Static<typeof PartNumberSchema>

export const PartSizeSchema = Type.Integer({
  ref: 'partSize',
  minimum: 0,
  description: 'Part size in bytes',
})

export type PartSize = Static<typeof PartSizeSchema>

export const PartStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('ongoing'),
    Type.Literal('completed'),
    Type.Literal('failed'),
  ],
  { ref: 'partStatus', description: 'State of the data part upload' },
)

export type PartStatus = Static<typeof PartStatusSchema>

export const PartiallySucceededSchema = Type.Integer({
  ref: 'partiallySucceeded',
  description: 'The number of devices for which some upload operations succeeded.',
})

export type PartiallySucceeded = Static<typeof PartiallySucceededSchema>

export const PendingSchema = Type.Integer({
  ref: 'pending',
  description: 'The number of devices that are still waiting upload operations to be done.',
})

export type Pending = Static<typeof PendingSchema>

export const PlanFromBodySchema = Type.Object(
  {
    autoStart: Type.Optional(
      Type.Boolean({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        default: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
    ruleIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    segments: Type.Array(
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Description of the segment' }),
          ),
          destination: Type.String({
            pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Destination location of this segment',
          }),
          durationS: Type.Optional(
            Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
          origin: Type.String({
            pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Origin location of this segment',
          }),
          trackingId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'ID of the tracking device that produces data for this segment',
            }),
          ),
          transportMode: Type.Union(
            [
              Type.Literal('car'),
              Type.Literal('truck'),
              Type.Literal('sea'),
              Type.Literal('air'),
              Type.Literal('undefined'),
            ],
            { description: 'Transport mode of the segment' },
          ),
        },
        {
          additionalProperties: false,
          description: 'A segment of a shipment.',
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
        },
      ),
      {
        minItems: 1,
        maxItems: 20,
        description: 'Array of objects each defining the origin and destination of the segment',
      },
    ),
    subShipment: Type.Optional(
      Type.Boolean({ description: 'Flag telling if shipment is a subShipment.', default: false }),
    ),
  },
  {
    ref: 'planFromBody',
    additionalProperties: false,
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
  },
)

export type PlanFromBody = Static<typeof PlanFromBodySchema>

export const PlanFromShipmentIdSchema = Type.Object(
  {
    options: Type.Optional(
      Type.Object(
        {
          calculateDurationsFrom: Type.Optional(
            Type.Union(
              [
                Type.Literal('actuals'),
                Type.Literal('providedEstimate'),
                Type.Literal('calculatedEstimate'),
              ],
              {
                description:
                  'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
              },
            ),
          ),
          copyTrackingIds: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
              default: false,
            }),
          ),
        },
        { description: 'Optional parameters for plan creation' },
      ),
    ),
    shipmentId: Type.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
  },
  {
    ref: 'planFromShipmentId',
    additionalProperties: false,
    examples: [
      {
        options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
        shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
      },
    ],
  },
)

export type PlanFromShipmentId = Static<typeof PlanFromShipmentIdSchema>

export const PolygonSchema = Type.Object(
  {
    floor: Type.Optional(
      Type.Object(
        {
          id: Type.String({ minLength: 1, maxLength: 100, description: 'The building ID' }),
          level: Type.Optional(
            Type.Number({
              minimum: -999,
              maximum: 999,
              description: 'The floor of the geofence in integer format',
            }),
          ),
          name: Type.String({ minLength: 1, maxLength: 255, description: 'The building name' }),
        },
        { description: 'The building associated with the geofence' },
      ),
    ),
    points: Type.Array(
      Type.Object({
        lat: Type.Number({
          minimum: -90,
          maximum: 90,
          description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        }),
        lng: Type.Number({
          minimum: -180,
          maximum: 180,
          description:
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        }),
      }),
      {
        minItems: 3,
        maxItems: 10,
        description:
          'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
      },
    ),
  },
  { ref: 'polygon', description: 'An object that defines the area of a polygonal geofence.' },
)

export type Polygon = Static<typeof PolygonSchema>

export const PostRequestBodySchema = Type.Object(
  {
    end: Type.String({
      format: 'date-time',
      description:
        'End date of the report period. The end date should be greater than the start date.',
    }),
    ruleId: Type.String({
      format: 'uuid',
      description: 'Rule ID of a dwelling or detention rule.',
    }),
    start: Type.String({
      format: 'date-time',
      description:
        'Start date and time of the report period. When getting reports per interval, this timestamp\ndefines the start of the interval day, week or month.\n\nFor example, to make the report week start on Monday midnight 1st March 2021 in timezone UTC+1:00,\nset the `start` parameter to be `2021-02-28T23:00:00.000Z` (GMT). Now when getting interval reports,\nthe first week would contain data between `2021-02-28T23:00:00.000Z` and `2021-03-07T23:00:00.000Z` (GMT).\n',
    }),
  },
  { ref: 'postRequestBody' },
)

export type PostRequestBody = Static<typeof PostRequestBodySchema>

export const PostResponseBodySchema = Type.Object(
  {
    reportId: Type.String({
      pattern: '^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      minLength: 1,
      maxLength: 50,
      description: 'Report ID',
    }),
  },
  { ref: 'postResponseBody' },
)

export type PostResponseBody = Static<typeof PostResponseBodySchema>

export const ProgressSchema = Type.Number({
  ref: 'progress',
  minimum: 0,
  maximum: 100,
  description: 'The percentage of the job that was completed at the time of the request.',
})

export type Progress = Static<typeof ProgressSchema>

export const ProjectIdsSchema = Type.Array(
  Type.String({
    minLength: 1,
    maxLength: 50,
    description:
      'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
  }),
  {
    ref: 'projectIds',
    minItems: 1,
    maxItems: 20,
    uniqueItems: true,
    description: 'Project id list',
  },
)

export type ProjectIds = Static<typeof ProjectIdsSchema>

export const ProjectTypeSchema = Type.Union(
  [
    Type.Literal('indoor'),
    Type.Literal('tracking'),
    Type.Literal('trackingAzure'),
    Type.Literal('lastmile'),
  ],
  { ref: 'projectType', description: 'Project type' },
)

export type ProjectType = Static<typeof ProjectTypeSchema>

export const ProjectTypesSchema = Type.Array(
  Type.Union(
    [
      Type.Literal('indoor'),
      Type.Literal('tracking'),
      Type.Literal('trackingAzure'),
      Type.Literal('lastmile'),
    ],
    { description: 'Project type' },
  ),
  {
    ref: 'projectTypes',
    minItems: 1,
    maxItems: 4,
    uniqueItems: true,
    description: 'Project types array',
  },
)

export type ProjectTypes = Static<typeof ProjectTypesSchema>

export const ProviderMediatekSchema = Type.Literal('mediatek', {
  ref: 'providerMediatek',
  description: 'Assistance data provider MediaTek',
})

export type ProviderMediatek = Static<typeof ProviderMediatekSchema>

export const ProvisionedAndClaimedDeviceSchema = Type.Object(
  {
    deviceId: Type.String({ description: 'A newly created device ID.' }),
    deviceSecret: Type.Optional(
      Type.String({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      }),
    ),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    ),
  },
  {
    ref: 'provisionedAndClaimedDevice',
    additionalProperties: false,
    description: 'A JSON object containing the newly created device credentials',
    examples: [
      {
        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
        trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
      },
    ],
  },
)

export type ProvisionedAndClaimedDevice = Static<typeof ProvisionedAndClaimedDeviceSchema>

export const ProvisionedDeviceSchema = Type.Object(
  {
    deviceId: Type.String({
      minLength: 1,
      maxLength: 50,
      description:
        'A newly created device ID. A physical device license is a pair of `deviceId` and `deviceSecret` credentials.',
    }),
    deviceSecret: Type.String({
      description:
        'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
    }),
  },
  {
    ref: 'provisionedDevice',
    additionalProperties: false,
    description: 'A JSON object containing the newly created device credentials',
    examples: [
      {
        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
      },
    ],
  },
)

export type ProvisionedDevice = Static<typeof ProvisionedDeviceSchema>

export const ProvisionedDevicesResultsSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Array(
        Type.Object(
          {
            appId: Type.Optional(
              Type.String({
                description:
                  'Virtual device application ID, only present when the device is virtual',
              }),
            ),
            deviceId: Type.String({ description: 'The provisioned device ID' }),
            externalId: Type.Optional(
              Type.String({
                description: 'Virtual device external ID, only present when the device is virtual',
              }),
            ),
            timestamp: Type.Integer({
              description:
                'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    }),
  ],
  {
    ref: 'provisionedDevicesResults',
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
  },
)

export type ProvisionedDevicesResults = Static<typeof ProvisionedDevicesResultsSchema>

export const RangeCountSchema = Type.Intersect(
  [
    Type.Object({
      ABOVE_RANGE: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      BELOW_RANGE: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      IN_RANGE: Type.Number({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: Type.Union([
        Type.Literal('battery'),
        Type.Literal('humidity'),
        Type.Literal('pressure'),
        Type.Literal('temperature'),
      ]),
    }),
    Type.Object({
      ruleId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      ),
      total: Type.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { ref: 'rangeCount' },
)

export type RangeCount = Static<typeof RangeCountSchema>

export const RegisterRequestBodyV3Schema = Type.Object(
  {
    channelType: Type.Union(
      [Type.Literal('webhook'), Type.Literal('email'), Type.Literal('browserPull')],
      { description: 'The type of notification channel.' },
    ),
    eventSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('attach'),
          Type.Literal('battery'),
          Type.Literal('geofence'),
          Type.Literal('humidity'),
          Type.Literal('pressure'),
          Type.Literal('tamper'),
          Type.Literal('temperature'),
          Type.Literal('acceleration'),
          Type.Literal('dwelling'),
          Type.Literal('stock'),
          Type.Literal('detention'),
          Type.Literal('utilization'),
          Type.Literal('online'),
          Type.Literal('shipmentSchedule'),
        ],
        { description: 'The event source rule type.\n' },
      ),
    ),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BELOW_RANGE'),
          Type.Literal('IN_RANGE'),
          Type.Literal('ABOVE_RANGE'),
          Type.Literal('FALSE_TO_TRUE'),
          Type.Literal('TRUE_TO_FALSE'),
          Type.Literal('EVENT'),
          Type.Literal('INSIDE_GEOFENCE'),
          Type.Literal('OUTSIDE_GEOFENCE'),
          Type.Literal('OVERSTOCK'),
          Type.Literal('NORMAL_VOLUME'),
          Type.Literal('UNDERSTOCK'),
          Type.Literal('DWELLING_STARTED'),
          Type.Literal('DWELLING_ENDED'),
          Type.Literal('DETENTION_STARTED'),
          Type.Literal('DETENTION_ENDED'),
          Type.Literal('UTILIZED'),
          Type.Literal('UNUTILIZED'),
          Type.Literal('SHIPMENT_EARLY'),
          Type.Literal('SHIPMENT_ON_TIME'),
          Type.Literal('SHIPMENT_DELAYED'),
        ],
        {
          description:
            'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
        },
      ),
    ),
    initialState: Type.Optional(
      Type.Boolean({
        description:
          'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
      }),
    ),
    ruleId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A webhook URL that will receive notifications POST requests.\n',
      }),
    ),
  },
  { ref: 'registerRequestBodyV3' },
)

export type RegisterRequestBodyV3 = Static<typeof RegisterRequestBodyV3Schema>

export const RegisterResponseBodyV3Schema = Type.Object(
  {
    registration: Type.Optional(
      Type.Union([
        Type.Object({
          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
          channelType: Type.Literal('webhook'),
          eventSource: Type.Optional(
            Type.Union(
              [
                Type.Literal('attach'),
                Type.Literal('battery'),
                Type.Literal('geofence'),
                Type.Literal('humidity'),
                Type.Literal('pressure'),
                Type.Literal('tamper'),
                Type.Literal('temperature'),
                Type.Literal('acceleration'),
                Type.Literal('dwelling'),
                Type.Literal('stock'),
                Type.Literal('detention'),
                Type.Literal('utilization'),
                Type.Literal('online'),
                Type.Literal('shipmentSchedule'),
              ],
              { description: 'The event source rule type.\n' },
            ),
          ),
          eventType: Type.Optional(
            Type.Union(
              [
                Type.Literal('BELOW_RANGE'),
                Type.Literal('IN_RANGE'),
                Type.Literal('ABOVE_RANGE'),
                Type.Literal('FALSE_TO_TRUE'),
                Type.Literal('TRUE_TO_FALSE'),
                Type.Literal('EVENT'),
                Type.Literal('INSIDE_GEOFENCE'),
                Type.Literal('OUTSIDE_GEOFENCE'),
                Type.Literal('OVERSTOCK'),
                Type.Literal('NORMAL_VOLUME'),
                Type.Literal('UNDERSTOCK'),
                Type.Literal('DWELLING_STARTED'),
                Type.Literal('DWELLING_ENDED'),
                Type.Literal('DETENTION_STARTED'),
                Type.Literal('DETENTION_ENDED'),
                Type.Literal('UTILIZED'),
                Type.Literal('UNUTILIZED'),
                Type.Literal('SHIPMENT_EARLY'),
                Type.Literal('SHIPMENT_ON_TIME'),
                Type.Literal('SHIPMENT_DELAYED'),
              ],
              {
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              },
            ),
          ),
          initialState: Type.Optional(
            Type.Boolean({
              description:
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            }),
          ),
          ruleId: Type.Optional(
            Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          ),
          url: Type.String({
            description: 'A URL for webhook notifications capable of receiving POST requests.\n',
          }),
        }),
        Type.Object({
          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
          channelType: Type.Literal('email'),
          emailBounce: Type.Optional(
            Type.Boolean({
              description:
                "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
            }),
          ),
          eventSource: Type.Optional(
            Type.Union(
              [
                Type.Literal('attach'),
                Type.Literal('battery'),
                Type.Literal('geofence'),
                Type.Literal('humidity'),
                Type.Literal('pressure'),
                Type.Literal('tamper'),
                Type.Literal('temperature'),
                Type.Literal('acceleration'),
                Type.Literal('dwelling'),
                Type.Literal('stock'),
                Type.Literal('detention'),
                Type.Literal('utilization'),
                Type.Literal('online'),
                Type.Literal('shipmentSchedule'),
              ],
              { description: 'The event source rule type.\n' },
            ),
          ),
          eventType: Type.Optional(
            Type.Union(
              [
                Type.Literal('BELOW_RANGE'),
                Type.Literal('IN_RANGE'),
                Type.Literal('ABOVE_RANGE'),
                Type.Literal('FALSE_TO_TRUE'),
                Type.Literal('TRUE_TO_FALSE'),
                Type.Literal('EVENT'),
                Type.Literal('INSIDE_GEOFENCE'),
                Type.Literal('OUTSIDE_GEOFENCE'),
                Type.Literal('OVERSTOCK'),
                Type.Literal('NORMAL_VOLUME'),
                Type.Literal('UNDERSTOCK'),
                Type.Literal('DWELLING_STARTED'),
                Type.Literal('DWELLING_ENDED'),
                Type.Literal('DETENTION_STARTED'),
                Type.Literal('DETENTION_ENDED'),
                Type.Literal('UTILIZED'),
                Type.Literal('UNUTILIZED'),
                Type.Literal('SHIPMENT_EARLY'),
                Type.Literal('SHIPMENT_ON_TIME'),
                Type.Literal('SHIPMENT_DELAYED'),
              ],
              {
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              },
            ),
          ),
          initialState: Type.Optional(
            Type.Boolean({
              description:
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            }),
          ),
          ruleId: Type.Optional(
            Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          ),
          userId: Type.String({
            pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'User Id.\n',
          }),
        }),
        Type.Object({
          channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
          channelType: Type.Literal('browserPull'),
          eventSource: Type.Optional(
            Type.Union(
              [
                Type.Literal('attach'),
                Type.Literal('battery'),
                Type.Literal('geofence'),
                Type.Literal('humidity'),
                Type.Literal('pressure'),
                Type.Literal('tamper'),
                Type.Literal('temperature'),
                Type.Literal('acceleration'),
                Type.Literal('dwelling'),
                Type.Literal('stock'),
                Type.Literal('detention'),
                Type.Literal('utilization'),
                Type.Literal('online'),
                Type.Literal('shipmentSchedule'),
              ],
              { description: 'The event source rule type.\n' },
            ),
          ),
          eventType: Type.Optional(
            Type.Union(
              [
                Type.Literal('BELOW_RANGE'),
                Type.Literal('IN_RANGE'),
                Type.Literal('ABOVE_RANGE'),
                Type.Literal('FALSE_TO_TRUE'),
                Type.Literal('TRUE_TO_FALSE'),
                Type.Literal('EVENT'),
                Type.Literal('INSIDE_GEOFENCE'),
                Type.Literal('OUTSIDE_GEOFENCE'),
                Type.Literal('OVERSTOCK'),
                Type.Literal('NORMAL_VOLUME'),
                Type.Literal('UNDERSTOCK'),
                Type.Literal('DWELLING_STARTED'),
                Type.Literal('DWELLING_ENDED'),
                Type.Literal('DETENTION_STARTED'),
                Type.Literal('DETENTION_ENDED'),
                Type.Literal('UTILIZED'),
                Type.Literal('UNUTILIZED'),
                Type.Literal('SHIPMENT_EARLY'),
                Type.Literal('SHIPMENT_ON_TIME'),
                Type.Literal('SHIPMENT_DELAYED'),
              ],
              {
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              },
            ),
          ),
          initialState: Type.Optional(
            Type.Boolean({
              description:
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            }),
          ),
          ruleId: Type.Optional(
            Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          ),
          userId: Type.String({
            pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'User Id.\n',
          }),
        }),
      ]),
    ),
  },
  { ref: 'registerResponseBodyV3' },
)

export type RegisterResponseBodyV3 = Static<typeof RegisterResponseBodyV3Schema>

export const RegistrationInfoSchema = Type.Union(
  [
    Type.Object({
      channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
      channelType: Type.Literal('webhook'),
      eventSource: Type.Optional(
        Type.Union(
          [
            Type.Literal('attach'),
            Type.Literal('battery'),
            Type.Literal('geofence'),
            Type.Literal('humidity'),
            Type.Literal('pressure'),
            Type.Literal('tamper'),
            Type.Literal('temperature'),
            Type.Literal('acceleration'),
            Type.Literal('dwelling'),
            Type.Literal('stock'),
            Type.Literal('detention'),
            Type.Literal('utilization'),
            Type.Literal('online'),
            Type.Literal('shipmentSchedule'),
          ],
          { description: 'The event source rule type.\n' },
        ),
      ),
      eventType: Type.Optional(
        Type.Union(
          [
            Type.Literal('BELOW_RANGE'),
            Type.Literal('IN_RANGE'),
            Type.Literal('ABOVE_RANGE'),
            Type.Literal('FALSE_TO_TRUE'),
            Type.Literal('TRUE_TO_FALSE'),
            Type.Literal('EVENT'),
            Type.Literal('INSIDE_GEOFENCE'),
            Type.Literal('OUTSIDE_GEOFENCE'),
            Type.Literal('OVERSTOCK'),
            Type.Literal('NORMAL_VOLUME'),
            Type.Literal('UNDERSTOCK'),
            Type.Literal('DWELLING_STARTED'),
            Type.Literal('DWELLING_ENDED'),
            Type.Literal('DETENTION_STARTED'),
            Type.Literal('DETENTION_ENDED'),
            Type.Literal('UTILIZED'),
            Type.Literal('UNUTILIZED'),
            Type.Literal('SHIPMENT_EARLY'),
            Type.Literal('SHIPMENT_ON_TIME'),
            Type.Literal('SHIPMENT_DELAYED'),
          ],
          {
            description:
              'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
          },
        ),
      ),
      initialState: Type.Optional(
        Type.Boolean({
          description:
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        }),
      ),
      ruleId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      ),
      url: Type.String({
        description: 'A URL for webhook notifications capable of receiving POST requests.\n',
      }),
    }),
    Type.Object({
      channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
      channelType: Type.Literal('email'),
      emailBounce: Type.Optional(
        Type.Boolean({
          description:
            "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
        }),
      ),
      eventSource: Type.Optional(
        Type.Union(
          [
            Type.Literal('attach'),
            Type.Literal('battery'),
            Type.Literal('geofence'),
            Type.Literal('humidity'),
            Type.Literal('pressure'),
            Type.Literal('tamper'),
            Type.Literal('temperature'),
            Type.Literal('acceleration'),
            Type.Literal('dwelling'),
            Type.Literal('stock'),
            Type.Literal('detention'),
            Type.Literal('utilization'),
            Type.Literal('online'),
            Type.Literal('shipmentSchedule'),
          ],
          { description: 'The event source rule type.\n' },
        ),
      ),
      eventType: Type.Optional(
        Type.Union(
          [
            Type.Literal('BELOW_RANGE'),
            Type.Literal('IN_RANGE'),
            Type.Literal('ABOVE_RANGE'),
            Type.Literal('FALSE_TO_TRUE'),
            Type.Literal('TRUE_TO_FALSE'),
            Type.Literal('EVENT'),
            Type.Literal('INSIDE_GEOFENCE'),
            Type.Literal('OUTSIDE_GEOFENCE'),
            Type.Literal('OVERSTOCK'),
            Type.Literal('NORMAL_VOLUME'),
            Type.Literal('UNDERSTOCK'),
            Type.Literal('DWELLING_STARTED'),
            Type.Literal('DWELLING_ENDED'),
            Type.Literal('DETENTION_STARTED'),
            Type.Literal('DETENTION_ENDED'),
            Type.Literal('UTILIZED'),
            Type.Literal('UNUTILIZED'),
            Type.Literal('SHIPMENT_EARLY'),
            Type.Literal('SHIPMENT_ON_TIME'),
            Type.Literal('SHIPMENT_DELAYED'),
          ],
          {
            description:
              'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
          },
        ),
      ),
      initialState: Type.Optional(
        Type.Boolean({
          description:
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        }),
      ),
      ruleId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      ),
      userId: Type.String({
        pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'User Id.\n',
      }),
    }),
    Type.Object({
      channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
      channelType: Type.Literal('browserPull'),
      eventSource: Type.Optional(
        Type.Union(
          [
            Type.Literal('attach'),
            Type.Literal('battery'),
            Type.Literal('geofence'),
            Type.Literal('humidity'),
            Type.Literal('pressure'),
            Type.Literal('tamper'),
            Type.Literal('temperature'),
            Type.Literal('acceleration'),
            Type.Literal('dwelling'),
            Type.Literal('stock'),
            Type.Literal('detention'),
            Type.Literal('utilization'),
            Type.Literal('online'),
            Type.Literal('shipmentSchedule'),
          ],
          { description: 'The event source rule type.\n' },
        ),
      ),
      eventType: Type.Optional(
        Type.Union(
          [
            Type.Literal('BELOW_RANGE'),
            Type.Literal('IN_RANGE'),
            Type.Literal('ABOVE_RANGE'),
            Type.Literal('FALSE_TO_TRUE'),
            Type.Literal('TRUE_TO_FALSE'),
            Type.Literal('EVENT'),
            Type.Literal('INSIDE_GEOFENCE'),
            Type.Literal('OUTSIDE_GEOFENCE'),
            Type.Literal('OVERSTOCK'),
            Type.Literal('NORMAL_VOLUME'),
            Type.Literal('UNDERSTOCK'),
            Type.Literal('DWELLING_STARTED'),
            Type.Literal('DWELLING_ENDED'),
            Type.Literal('DETENTION_STARTED'),
            Type.Literal('DETENTION_ENDED'),
            Type.Literal('UTILIZED'),
            Type.Literal('UNUTILIZED'),
            Type.Literal('SHIPMENT_EARLY'),
            Type.Literal('SHIPMENT_ON_TIME'),
            Type.Literal('SHIPMENT_DELAYED'),
          ],
          {
            description:
              'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
          },
        ),
      ),
      initialState: Type.Optional(
        Type.Boolean({
          description:
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        }),
      ),
      ruleId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      ),
      userId: Type.String({
        pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'User Id.\n',
      }),
    }),
  ],
  { ref: 'registrationInfo' },
)

export type RegistrationInfo = Static<typeof RegistrationInfoSchema>

export const RemoveExternalDeviceBatchSchema = Type.Object(
  {
    externalDeviceIds: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the device on the external cloud.',
        }),
        { minItems: 1, maxItems: 100 },
      ),
    ),
  },
  { ref: 'removeExternalDeviceBatch' },
)

export type RemoveExternalDeviceBatch = Static<typeof RemoveExternalDeviceBatchSchema>

export const RemoveFromConnectorOnlySchema = Type.Optional(
  Type.Boolean({
    ref: 'removeFromConnectorOnly',
    description:
      'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
    default: false,
  }),
)

export type RemoveFromConnectorOnly = Static<typeof RemoveFromConnectorOnlySchema>

export const ReportIdSchema = Type.String({
  ref: 'reportId',
  pattern: '^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  minLength: 1,
  maxLength: 50,
  description: 'Report ID',
})

export type ReportId = Static<typeof ReportIdSchema>

export const ReportItemsSchema = Type.Union(
  [
    Type.Object({
      timestamp: Type.String({
        format: 'date-time',
        description: 'Timestamp of the beginning of the interval\n',
      }),
      value: Type.Number({
        description:
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      }),
    }),
    Type.Object({
      trackingId: Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'Tracking ID on which the `value` is calculated\n',
      }),
      value: Type.Number({
        description:
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      }),
    }),
    Type.Object({
      geofenceId: Type.String({
        format: 'uuid',
        description: 'Geofence ID on which the `value` is calculated\n',
      }),
      value: Type.Number({
        description:
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      }),
    }),
    Type.Object({
      timestamp: Type.String({
        format: 'date-time',
        description: 'Timestamp of the beginning of the event\n',
      }),
      trackingId: Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
      value: Type.Number({ description: 'Duration of the event in seconds' }),
    }),
  ],
  { ref: 'reportItems' },
)

export type ReportItems = Static<typeof ReportItemsSchema>

export const RequestBodyProjectFeaturesSchema = Type.Union(
  [
    Type.Object({
      data: Type.Optional(Type.Object({}, { description: 'Object describing project features' })),
    }),
    Type.Object({
      indoorPositioning: Type.Optional(
        Type.Boolean({
          description:
            'Flag telling if indoor positioning is enabled. Can be updated only by a HITA user.',
        }),
      ),
    }),
  ],
  { ref: 'requestBodyProjectFeatures' },
)

export type RequestBodyProjectFeatures = Static<typeof RequestBodyProjectFeaturesSchema>

export const RequestBodyResourcesSchema = Type.Object(
  {
    filters: Type.Array(
      Type.Union([
        Type.Object(
          { key: Type.Union([Type.Literal('onlyShipments'), Type.Literal('onlyShipmentPlans')]) },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            key: Type.String({ minLength: 1, description: 'aliasType|labelKey' }),
            storage: Type.Union([Type.Literal('aliases'), Type.Literal('labels')]),
            value: Type.String({ minLength: 1, description: 'value with wildcards' }),
          },
          { additionalProperties: false },
        ),
      ]),
      { minItems: 1, maxItems: 10 },
    ),
  },
  { ref: 'requestBodyResources', additionalProperties: false },
)

export type RequestBodyResources = Static<typeof RequestBodyResourcesSchema>

export const RequestLoginSchema = Type.Object(
  {
    email: Type.String({ minLength: 1, description: 'The email address of the user' }),
    password: Type.String({ minLength: 1, description: 'The password of the user' }),
    realm: Type.Optional(
      Type.String({ minLength: 1, description: 'A case-insensitive requested realm ID' }),
    ),
  },
  {
    ref: 'requestLogin',
    description:
      "An object containing user's email address, password and (optionally) requested realm ID.",
  },
)

export type RequestLogin = Static<typeof RequestLoginSchema>

export const RequestRefreshSchema = Type.Object(
  {
    accessToken: Type.String({
      minLength: 1,
      description: 'The access token obtained in a previous login',
    }),
    refreshToken: Type.String({
      minLength: 1,
      description: 'The refresh token obtained in a previous login',
    }),
  },
  { ref: 'requestRefresh', description: 'An object containing an accessToken and a refreshToken' },
)

export type RequestRefresh = Static<typeof RequestRefreshSchema>

export const RequestRetrieveBatchSchema = Type.Array(
  Type.String({
    minLength: 1,
    maxLength: 50,
    description:
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
  }),
  {
    ref: 'requestRetrieveBatch',
    minItems: 1,
    maxItems: 100,
    description: 'An array of trackingIds of devices',
    examples: [
      ['HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6', 'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85'],
    ],
  },
)

export type RequestRetrieveBatch = Static<typeof RequestRetrieveBatchSchema>

export const RequestTokenExchangeSchema = Type.Object(
  {
    accessToken: Type.String({
      minLength: 1,
      description: 'HERE Account user access token, obtained from login endpoint.',
    }),
    scope: Type.String({
      minLength: 1,
      description:
        'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
    }),
  },
  {
    ref: 'requestTokenExchange',
    description: 'An object containing user access token and requested scope of the access token.',
    examples: [
      {
        accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
        scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
      },
    ],
  },
)

export type RequestTokenExchange = Static<typeof RequestTokenExchangeSchema>

export const ResourceIdSchema = Type.String({
  ref: 'resourceId',
  minLength: 1,
  maxLength: 50,
  description: 'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const ResourceTypeSchema = Type.Union(
  [
    Type.Literal('device'),
    Type.Literal('geofence'),
    Type.Literal('location'),
    Type.Literal('rule'),
    Type.Literal('sensorRule'),
    Type.Literal('shipment'),
  ],
  { ref: 'resourceType', description: 'The resource type, for example "device", "geofence".' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResponseAliasesSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
          },
        ),
      ),
    }),
  ],
  {
    ref: 'responseAliases',
    examples: [
      {
        data: {
          cargoId: ['123-456'],
          engines: ['de7a0e9a-2e86-11e8-b20f-6c400892e894', 'dfee3968-2e86-11e8-b4e0-6c400892e894'],
        },
      },
    ],
  },
)

export type ResponseAliases = Static<typeof ResponseAliasesSchema>

export const ResponseAllAliasesSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            aliases: Type.Object(
              {},
              {
                description:
                  'A map of key-value pairs where the key is the type of the alias\nand the value is an array of externalIds.\n',
              },
            ),
            trackingId: Type.String(),
          }),
        ),
      ),
    }),
  ],
  {
    ref: 'responseAllAliases',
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
  },
)

export type ResponseAllAliases = Static<typeof ResponseAllAliasesSchema>

export const ResponseAllLocationsSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object(
        {
          address: Type.Optional(
            Type.Object(
              {
                city: Type.Optional(Type.String({ maxLength: 100, description: 'City' })),
                country: Type.Optional(Type.String({ maxLength: 100, description: 'Country' })),
                postalCode: Type.Optional(
                  Type.String({ maxLength: 10, description: 'Postal code' }),
                ),
                state: Type.Optional(Type.String({ maxLength: 100, description: 'State' })),
                street: Type.Optional(
                  Type.String({ maxLength: 100, description: 'Street address' }),
                ),
              },
              { description: 'Location address.' },
            ),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Description of the location.' }),
          ),
          externalLocationId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 100,
              description: 'External location id in external cloud',
            }),
          ),
          geofenceId: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
            }),
          ),
          location: Type.Optional(
            Type.Object(
              {
                lat: Type.Number({
                  minimum: -90,
                  maximum: 90,
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: Type.Number({
                  minimum: -180,
                  maximum: 180,
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
              },
              { description: 'Location coordinates.' },
            ),
          ),
          locationId: Type.String({
            pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Location ID',
          }),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the location.' })),
        },
        {
          additionalProperties: false,
          description: 'Location object body.',
          examples: [
            {
              description: 'Rostock Port Hafenbecken C',
              geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
              location: { lat: 54.155147, lng: 12.12204 },
              locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
              name: 'Rostock Port',
            },
          ],
        },
      ),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    total: Type.Optional(Type.Integer({ description: 'Total number of locations for query' })),
  },
  { ref: 'responseAllLocations', additionalProperties: false },
)

export type ResponseAllLocations = Static<typeof ResponseAllLocationsSchema>

export const ResponseAllShadowsV4Schema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 1000,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object({
        appId: Type.Optional(
          Type.String({
            minLength: 8,
            description: 'Virtual device application ID, only present when the device is virtual',
          }),
        ),
        externalId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description: 'Virtual device external ID, only present when the device is virtual',
          }),
        ),
        shadow: Type.Object({
          desired: Type.Object(
            {
              payload: Type.Optional(
                Type.Object(
                  {},
                  { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                ),
              ),
              system: Type.Optional(
                Type.Object(
                  {
                    detectOutliers: Type.Optional(
                      Type.Boolean({
                        description: 'A boolean value that sets outlier detection on or off',
                      }),
                    ),
                    disableTracking: Type.Optional(
                      Type.Object(
                        {
                          periods: Type.Optional(
                            Type.Array(
                              Type.Object({
                                begin: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description:
                                      'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                  }),
                                ),
                                end: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description:
                                      'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                  }),
                                ),
                              }),
                              {
                                minItems: 0,
                                maxItems: 1,
                                description:
                                  'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                              },
                            ),
                          ),
                          position: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('all', {
                                  description:
                                    'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                }),
                                Type.Array(
                                  Type.Union(
                                    [
                                      Type.Literal('bt'),
                                      Type.Literal('country'),
                                      Type.Literal('gsm'),
                                      Type.Literal('wcdma'),
                                      Type.Literal('tdscdma'),
                                      Type.Literal('lte'),
                                      Type.Literal('cdma'),
                                      Type.Literal('wlan'),
                                      Type.Literal('gps'),
                                    ],
                                    {
                                      description:
                                        'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                    },
                                  ),
                                  { minItems: 1 },
                                ),
                                Type.Literal('', {
                                  description:
                                    'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                }),
                              ],
                              { description: 'Define position methods to be disabled' },
                            ),
                          ),
                          sensors: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('all', {
                                  description:
                                    'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                }),
                                Type.Array(
                                  Type.Union(
                                    [
                                      Type.Literal('accelerationG'),
                                      Type.Literal('deviceIsAttached'),
                                      Type.Literal('deviceIsStationary'),
                                      Type.Literal('batteryIsCharging'),
                                      Type.Literal('batteryLevel'),
                                      Type.Literal('pressureHpa'),
                                      Type.Literal('relativeHumidity'),
                                      Type.Literal('deviceIsTampered'),
                                      Type.Literal('temperatureC'),
                                      Type.Literal('tiltDegree'),
                                    ],
                                    {
                                      description:
                                        'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                    },
                                  ),
                                  { minItems: 1 },
                                ),
                                Type.Literal('', {
                                  description:
                                    'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                }),
                              ],
                              { description: 'Define sensors to be disabled' },
                            ),
                          ),
                        },
                        {
                          description:
                            'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                        },
                      ),
                    ),
                    lastModifiedGeofenceTimestamp: Type.String({
                      format: 'date-time',
                      description:
                        "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                    }),
                    rate: Type.Optional(
                      Type.Object(
                        {
                          distanceM: Type.Optional(
                            Type.Number({
                              minimum: 0,
                              description:
                                'Send an update if the device has moved farther than the specified distance in meters',
                            }),
                          ),
                          sampleMs: Type.Optional(
                            Type.Number({
                              minimum: 0,
                              description: 'The rate at which to sample signals in milliseconds',
                            }),
                          ),
                          sendMs: Type.Optional(
                            Type.Number({
                              minimum: 0,
                              description:
                                'The rate at which to send sample results in milliseconds',
                            }),
                          ),
                        },
                        {
                          description:
                            'This can be used to specify the rates at which the device performs certain tasks.',
                        },
                      ),
                    ),
                    sensorAlarmConfig: Type.Optional(
                      Type.Object(
                        {
                          alertAccelerationGMax: Type.Optional(
                            Type.Number({
                              description: 'An upper threshold value for acceleration in g-forces.',
                            }),
                          ),
                          alertAccelerationGMin: Type.Optional(
                            Type.Number({
                              description: 'A lower threshold value for acceleration in g-forces.',
                            }),
                          ),
                          alertBatteryLevelPMax: Type.Optional(
                            Type.Number({
                              description: 'An upper threshold value for battery level percentage.',
                            }),
                          ),
                          alertBatteryLevelPMin: Type.Optional(
                            Type.Number({
                              description: 'A lower threshold value for battery level percentage.',
                            }),
                          ),
                          alertPressureHpaMax: Type.Optional(
                            Type.Number({
                              description: 'An upper threshold value for pressure in hectopascals.',
                            }),
                          ),
                          alertPressureHpaMin: Type.Optional(
                            Type.Number({
                              description: 'A lower threshold value for pressure in hectopascals.',
                            }),
                          ),
                          alertRelativeHumidityMax: Type.Optional(
                            Type.Number({
                              description:
                                'An upper threshold value for relative humidity percentage.',
                            }),
                          ),
                          alertRelativeHumidityMin: Type.Optional(
                            Type.Number({
                              description:
                                'A lower threshold value for relative humidity percentage.',
                            }),
                          ),
                          alertTemperatureCMax: Type.Optional(
                            Type.Number({
                              description:
                                'An upper threshold value for temperature in degrees Celsius.',
                            }),
                          ),
                          alertTemperatureCMin: Type.Optional(
                            Type.Number({
                              description:
                                'A lower threshold value for temperature in degrees Celsius.',
                            }),
                          ),
                          alertTiltDegreeMax: Type.Optional(
                            Type.Number({
                              description: 'An upper threshold value for tilt in degrees.',
                            }),
                          ),
                          alertTiltDegreeMin: Type.Optional(
                            Type.Number({
                              description: 'A lower threshold value for tilt in degrees.',
                            }),
                          ),
                          isAttachAlertEnabled: Type.Optional(
                            Type.Boolean({
                              description: 'True if attach sensor alert in device is enabled.',
                              default: false,
                            }),
                          ),
                          isTamperAlertEnabled: Type.Optional(
                            Type.Boolean({
                              description: 'True if tamper sensor alert in device is enabled.',
                              default: false,
                            }),
                          ),
                        },
                        { description: 'The device sensors alarm configuration.\n' },
                      ),
                    ),
                    sensorLoggingConfigurations: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            samplingFrequency: Type.Optional(
                              Type.Number({
                                minimum: 1,
                                description:
                                  'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                              }),
                            ),
                            type: Type.Union(
                              [
                                Type.Literal('acceleration'),
                                Type.Literal('pressure'),
                                Type.Literal('temperature'),
                                Type.Literal('humidity'),
                                Type.Literal('gnss'),
                              ],
                              { description: 'Type of single sensor logging configuration' },
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        {
                          minItems: 0,
                          maxItems: 5,
                          description:
                            'An array of objects that holds sensor logging configurations',
                        },
                      ),
                    ),
                    sensorLoggingEnabled: Type.Optional(
                      Type.Boolean({ description: 'Flag that sets sensor logging on or off' }),
                    ),
                    stateVersion: Type.Integer({
                      minimum: 0,
                      description:
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    }),
                    syncGeofences: Type.Optional(
                      Type.Boolean({
                        description: 'A boolean value that sets efficient geofencing on or off',
                      }),
                    ),
                    wlanConfigurations: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            password: Type.Optional(
                              Type.String({
                                minLength: 8,
                                maxLength: 63,
                                description:
                                  "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                              }),
                            ),
                            securityMode: Type.Union(
                              [Type.Literal('none'), Type.Literal('wpa2psk')],
                              { description: 'Selected security mode' },
                            ),
                            ssid: Type.String({
                              minLength: 1,
                              maxLength: 32,
                              description:
                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                            }),
                            ssidIsHidden: Type.Optional(
                              Type.Boolean({ description: 'Flag that informs if SSID is hidden' }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        {
                          minItems: 0,
                          maxItems: 10,
                          description: 'An array of objects that holds wlan configurations',
                        },
                      ),
                    ),
                    wlanConnectivityEnabled: Type.Optional(
                      Type.Boolean({
                        description: 'A boolean value that sets wlan connectivity on or off',
                      }),
                    ),
                  },
                  { description: 'Contains device configuration settings.\n' },
                ),
              ),
              timestamp: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'The time of the last update to the desired shadow.\n',
                }),
              ),
            },
            { description: 'The desired shadow of the device.\n' },
          ),
          reported: Type.Object(
            {
              payload: Type.Optional(
                Type.Object(
                  {},
                  { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                ),
              ),
              position: Type.Optional(
                Type.Object(
                  {
                    accuracy: Type.Number({
                      minimum: 0,
                      description:
                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                    alt: Type.Optional(
                      Type.Number({
                        description:
                          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                      }),
                    ),
                    altaccuracy: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description:
                          "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                    ),
                    confidence: Type.Optional(
                      Type.Integer({
                        minimum: 50,
                        maximum: 95,
                        description:
                          'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                      }),
                    ),
                    floor: Type.Optional(
                      Type.Object(
                        {
                          id: Type.String({ description: 'The building id' }),
                          level: Type.Number({
                            minimum: -999,
                            maximum: 999,
                            description: 'The floor in the building in integer format',
                          }),
                          name: Type.String({ description: 'The building name' }),
                        },
                        { description: 'The building where the measurements were taken' },
                      ),
                    ),
                    heading: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 359,
                        description:
                          'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                      }),
                    ),
                    lat: Type.Number({
                      minimum: -90,
                      maximum: 90,
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                    lng: Type.Number({
                      minimum: -180,
                      maximum: 180,
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                    satellitecount: Type.Optional(
                      Type.Integer({
                        minimum: 1,
                        maximum: 50,
                        description:
                          "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                      }),
                    ),
                    speed: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description:
                          'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                      }),
                    ),
                    timestamp: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp of the position',
                      }),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description:
                          "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                      }),
                    ),
                    wlancount: Type.Optional(
                      Type.Integer({
                        minimum: 1,
                        maximum: 254,
                        description:
                          "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                      }),
                    ),
                  },
                  { description: 'The device location' },
                ),
              ),
              system: Type.Optional(
                Type.Object(
                  {
                    client: Type.Optional(
                      Type.Object(
                        {
                          accelerometerSensorRange: Type.Optional(
                            Type.Array(Type.Integer({ minimum: -1000, maximum: 1000 }), {
                              maxItems: 5,
                              description:
                                'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                            }),
                          ),
                          diagnosticscode: Type.Optional(
                            Type.Number({ description: 'Device diagnostics code.' }),
                          ),
                          diskquota: Type.Optional(
                            Type.Number({
                              minimum: 0,
                              description: 'Available disk quota in kilobytes.',
                            }),
                          ),
                          firmware: Type.Optional(
                            Type.String({
                              minLength: 1,
                              maxLength: 150,
                              description: 'Device firmware version information',
                            }),
                          ),
                          hasAccelerometerSensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure acceleration.',
                            }),
                          ),
                          hasAttachSensor: Type.Optional(
                            Type.Boolean({
                              description:
                                'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                            }),
                          ),
                          hasHumiditySensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure humidity.',
                            }),
                          ),
                          hasNoBattery: Type.Optional(
                            Type.Boolean({ description: 'False if a device has a battery.' }),
                          ),
                          hasPressureSensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure pressure.',
                            }),
                          ),
                          hasTamperSensor: Type.Optional(
                            Type.Boolean({
                              description:
                                'True if a device has a sensor to detect if device is disassembled.',
                            }),
                          ),
                          hasTemperatureSensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure temperature.',
                            }),
                          ),
                          homenetwork: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  mcc: Type.Optional(
                                    Type.Integer({
                                      minimum: 200,
                                      maximum: 999,
                                      description: 'Mobile Country Code',
                                    }),
                                  ),
                                  mnc: Type.Optional(
                                    Type.Integer({
                                      minimum: 0,
                                      maximum: 999,
                                      description: 'Mobile Network Code',
                                    }),
                                  ),
                                  nid: Type.Optional(
                                    Type.Integer({
                                      minimum: 0,
                                      maximum: 65535,
                                      description: 'Network Id, NID',
                                    }),
                                  ),
                                  sid: Type.Optional(
                                    Type.Integer({
                                      minimum: 1,
                                      maximum: 32767,
                                      description: 'System Id, SID',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                },
                              ),
                              {
                                maxItems: 2,
                                description:
                                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                              },
                            ),
                          ),
                          manufacturer: Type.Optional(
                            Type.String({
                              minLength: 2,
                              maxLength: 50,
                              description: 'Manufacturer of the device (hardware)',
                            }),
                          ),
                          model: Type.Optional(
                            Type.String({
                              minLength: 1,
                              maxLength: 50,
                              description: 'Model of the device (hardware)',
                            }),
                          ),
                          modules: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  firmwareVersion: Type.Optional(
                                    Type.String({
                                      minLength: 3,
                                      maxLength: 60,
                                      description: 'Installed firmware version',
                                    }),
                                  ),
                                  manufacturer: Type.Optional(
                                    Type.String({
                                      minLength: 2,
                                      maxLength: 50,
                                      description: 'Manufacturer name',
                                    }),
                                  ),
                                  model: Type.Optional(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 50,
                                      description: 'Model or chip name',
                                    }),
                                  ),
                                },
                                { description: 'Software information of an updateable chip.' },
                              ),
                              {
                                maxItems: 10,
                                description: 'Software information of all updateable chips.',
                              },
                            ),
                          ),
                          name: Type.Optional(
                            Type.String({
                              minLength: 3,
                              maxLength: 50,
                              description: 'Name of the client software accessing the HERE API',
                            }),
                          ),
                          platform: Type.Optional(
                            Type.String({
                              minLength: 3,
                              maxLength: 50,
                              description:
                                'Software platform information of the device, for example operating system name and version.',
                            }),
                          ),
                          version: Type.Optional(
                            Type.String({
                              minLength: 3,
                              maxLength: 60,
                              description:
                                'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                            }),
                          ),
                        },
                        {
                          description: 'Information about the client device.\n',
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
                        },
                      ),
                    ),
                    computed: Type.Optional(
                      Type.Object(
                        {
                          lastMovedTimestamp: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            }),
                          ),
                          moving: Type.Optional(
                            Type.Boolean({
                              description:
                                'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            }),
                          ),
                          online: Type.Optional(
                            Type.Boolean({
                              description:
                                "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                            }),
                          ),
                          outlier: Type.Optional(
                            Type.Object(
                              {
                                correctedPosition: Type.Optional(
                                  Type.Object(
                                    {
                                      accuracy: Type.Number({
                                        minimum: 0,
                                        description:
                                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                      }),
                                      lat: Type.Number({
                                        minimum: -90,
                                        maximum: 90,
                                        description:
                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                      }),
                                      lng: Type.Number({
                                        minimum: -180,
                                        maximum: 180,
                                        description:
                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                      }),
                                      timestamp: Type.Optional(
                                        Type.String({
                                          format: 'date-time',
                                          description: 'Timestamp for the corrected position',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'HERE Tracking estimate of more correct position.',
                                    },
                                  ),
                                ),
                                reason: Type.String({
                                  description:
                                    'Reason why position was considered to be an outlier.',
                                }),
                              },
                              {
                                description:
                                  'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'Values computed by HERE Tracking based on other data available.',
                        },
                      ),
                    ),
                    iccid: Type.Optional(
                      Type.String({
                        minLength: 18,
                        maxLength: 22,
                        description: 'SIM card integrated circuit card identifier (ICCID)',
                      }),
                    ),
                    imsi: Type.Optional(
                      Type.String({
                        pattern: '^[0-9]{1,15}$',
                        description: "The IMSI of the device's SIM card.\n",
                        examples: ['123456789012345'],
                      }),
                    ),
                    mode: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('unknown'),
                          Type.Literal('normal'),
                          Type.Literal('flight'),
                          Type.Literal('transport'),
                          Type.Literal('sleep'),
                        ],
                        {
                          description:
                            "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                        },
                      ),
                    ),
                    phoneNumber: Type.Optional(
                      Type.String({
                        pattern: '^\\+[1-9]\\d{1,14}$',
                        description:
                          'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                        examples: ['+491234567890'],
                      }),
                    ),
                    reportedSensorData: Type.Optional(
                      Type.Object(
                        {
                          accelerationG: Type.Optional(
                            Type.Number({
                              minimum: -100,
                              maximum: 100,
                              description: 'A g-force value of acceleration.',
                            }),
                          ),
                          batteryIsCharging: Type.Optional(
                            Type.Boolean({ description: 'True if device battery is charging.' }),
                          ),
                          batteryLevel: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 100,
                              description: 'A value of percentage battery level.',
                            }),
                          ),
                          deviceIsAttached: Type.Optional(
                            Type.Boolean({
                              description: 'True if device is attached to an object.',
                            }),
                          ),
                          deviceIsStationary: Type.Optional(
                            Type.Boolean({
                              description: "True if device hasn't detected movement.",
                            }),
                          ),
                          deviceIsTampered: Type.Optional(
                            Type.Boolean({ description: 'True if device is tampered.' }),
                          ),
                          pressureHpa: Type.Optional(
                            Type.Number({
                              minimum: 300,
                              maximum: 1500,
                              description: 'A value of pressure in hectopascal.',
                            }),
                          ),
                          relativeHumidity: Type.Optional(
                            Type.Number({
                              minimum: 0,
                              maximum: 100,
                              description: 'A value of relative humidity in percent.',
                            }),
                          ),
                          temperatureC: Type.Optional(
                            Type.Number({
                              minimum: -70,
                              maximum: 100,
                              description: 'A value of temperature in celcius.',
                            }),
                          ),
                          tiltDegree: Type.Optional(
                            Type.Number({ description: 'A value of tilt in degrees.' }),
                          ),
                        },
                        {
                          description:
                            'The last known device sensor data reported by the device.\n',
                        },
                      ),
                    ),
                    stateVersion: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description:
                          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                      }),
                    ),
                  },
                  {
                    description:
                      'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                  },
                ),
              ),
              timestamp: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'This describes when the reported measurements were taken.\n',
                }),
              ),
            },
            {
              description:
                'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
            },
          ),
        }),
        trackingId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        ),
      }),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 1000,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { ref: 'responseAllShadowsV4', additionalProperties: false },
)

export type ResponseAllShadowsV4 = Static<typeof ResponseAllShadowsV4Schema>

export const ResponseAllShipmentPlansSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object(
        {
          autoStart: Type.Optional(
            Type.Boolean({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              default: true,
            }),
          ),
          createdAt: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp indicating when the shipment plan has been created',
            }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
          ruleIds: Type.Optional(
            Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
              maxItems: 10,
              description: 'Array of `ruleId`s to associate with the shipment',
            }),
          ),
          segments: Type.Array(
            Type.Object(
              {
                description: Type.Optional(
                  Type.String({ maxLength: 1000, description: 'Description of the segment' }),
                ),
                destination: Type.Optional(
                  Type.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Destination location of this segment',
                  }),
                ),
                durationS: Type.Optional(
                  Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
                ),
                name: Type.Optional(
                  Type.String({ maxLength: 50, description: 'Name of the segment' }),
                ),
                origin: Type.Optional(
                  Type.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Origin location of this segment',
                  }),
                ),
                segmentPlanId: Type.Optional(
                  Type.String({
                    pattern:
                      '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Segment plan ID',
                  }),
                ),
                trackingId: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                  }),
                ),
                transportMode: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('car'),
                      Type.Literal('truck'),
                      Type.Literal('sea'),
                      Type.Literal('air'),
                      Type.Literal('undefined'),
                    ],
                    { description: 'Transport mode of the segment' },
                  ),
                ),
              },
              {
                additionalProperties: false,
                description: 'Segment plan details',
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
              },
            ),
            {
              minItems: 1,
              maxItems: 20,
              description:
                'Array of objects each defining the origin and destination of the segment',
            },
          ),
          shipmentPlanId: Type.String({
            pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment plan ID',
          }),
          subShipment: Type.Optional(
            Type.Boolean({
              description: 'Flag telling if shipment is a subShipment.',
              default: false,
            }),
          ),
        },
        {
          additionalProperties: false,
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
        },
      ),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    total: Type.Integer({ minimum: 0, description: 'Total count of matching results' }),
  },
  { ref: 'responseAllShipmentPlans', additionalProperties: false },
)

export type ResponseAllShipmentPlans = Static<typeof ResponseAllShipmentPlansSchema>

export const ResponseAllShipmentsSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object(
        {
          autoStart: Type.Boolean({
            description:
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          }),
          calculatedEta: Type.Optional(
            Type.String({ format: 'date-time', description: 'Calculated  ETA for the shipment' }),
          ),
          calculatedEtd: Type.Optional(
            Type.String({ format: 'date-time', description: 'Calculated ETD for the shipment' }),
          ),
          createdAt: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp indicating when the shipment has been created',
            }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
          ),
          endedAt: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp indicating when the shipment ended',
            }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
          providedEta: Type.Optional(
            Type.String({ format: 'date-time', description: 'User provided ETA for the shipment' }),
          ),
          providedEtd: Type.Optional(
            Type.String({ format: 'date-time', description: 'User provided ETD for the shipment' }),
          ),
          ruleIds: Type.Optional(
            Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
              maxItems: 10,
              description: 'Array of `ruleId`s to associate with the shipment',
            }),
          ),
          segments: Type.Array(
            Type.Object(
              {
                calculatedEta: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'Calculated  ETA for the segment',
                  }),
                ),
                calculatedEtd: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'Calculated ETD for the segment',
                  }),
                ),
                createdAt: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'Timestamp indicating when this segment created',
                  }),
                ),
                description: Type.Optional(
                  Type.String({ maxLength: 1000, description: 'Description of the segment' }),
                ),
                destination: Type.Optional(
                  Type.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Destination location of this segment',
                  }),
                ),
                endedAt: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'Timestamp indicating when this segment ended',
                  }),
                ),
                name: Type.Optional(
                  Type.String({ maxLength: 50, description: 'Name of the segment' }),
                ),
                origin: Type.Optional(
                  Type.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Origin location of this segment',
                  }),
                ),
                providedEta: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'User provided ETA for the segment',
                  }),
                ),
                providedEtd: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'User provided ETD for the segment',
                  }),
                ),
                segmentId: Type.Optional(
                  Type.String({
                    pattern:
                      '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Segment ID',
                  }),
                ),
                startedAt: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'Timestamp indicating when this segment started',
                  }),
                ),
                status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('pending'),
                      Type.Literal('ongoing'),
                      Type.Literal('completed'),
                      Type.Literal('cancelled'),
                    ],
                    { description: 'Status of the segment' },
                  ),
                ),
                trackingId: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
                ),
                transportMode: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('car'),
                      Type.Literal('truck'),
                      Type.Literal('sea'),
                      Type.Literal('air'),
                      Type.Literal('undefined'),
                    ],
                    { description: 'Transport mode of the segment' },
                  ),
                ),
              },
              {
                additionalProperties: false,
                description: 'Segment details',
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
              },
            ),
            { description: 'Array containing the segment details' },
          ),
          shipmentId: Type.String({
            pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment ID',
          }),
          shipmentPlanId: Type.Optional(
            Type.String({
              pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: "A shipment plan's id that the shipment was generated from.",
            }),
          ),
          startedAt: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp indicating when the shipment started',
            }),
          ),
          status: Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('ongoing'),
              Type.Literal('completed'),
              Type.Literal('cancelled'),
            ],
            { description: 'Status of the shipment' },
          ),
          subShipment: Type.Optional(
            Type.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
          ),
        },
        {
          additionalProperties: false,
          description: 'Shipment details',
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
        },
      ),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    total: Type.Optional(Type.Integer({ description: 'Total number of shipments for query' })),
  },
  {
    ref: 'responseAllShipments',
    additionalProperties: false,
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
  },
)

export type ResponseAllShipments = Static<typeof ResponseAllShipmentsSchema>

export const ResponseAssociationRuleSchema = Type.Object(
  {
    rule: Type.Union([
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Rule description' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
          threshold: Type.Object(
            {
              durationS: Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
            },
          ),
          type: Type.Literal('detention', { description: 'The rule type' }),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Rule description' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
          threshold: Type.Object(
            {
              durationS: Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
            },
          ),
          type: Type.Literal('dwelling', { description: 'The rule type' }),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Rule description' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
          threshold: Type.Object(
            {
              durationS: Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
            },
          ),
          type: Type.Literal('utilization', { description: 'The rule type' }),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Rule description' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
          type: Type.Literal('online', { description: 'The rule type' }),
        },
        { additionalProperties: false },
      ),
    ]),
    ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  },
  { ref: 'responseAssociationRule' },
)

export type ResponseAssociationRule = Static<typeof ResponseAssociationRuleSchema>

export const ResponseCountSchema = Type.Object(
  {
    count: Type.Number({
      minimum: 0,
      description: 'The number of created device licenses for given `appId`',
    }),
    updatedAt: Type.String({ description: 'Timestamp of the last `count` update' }),
  },
  {
    ref: 'responseCount',
    additionalProperties: false,
    examples: [{ count: 1337, updatedAt: '2018-04-03T12:08:56.501Z' }],
  },
)

export type ResponseCount = Static<typeof ResponseCountSchema>

export const ResponseCreateDeviceLicensesSchema = Type.Object(
  {
    jobId: Type.String({
      format: 'uuid',
      description: 'The batch job ID, needed for subsequent requests. Valid for 24 hours.',
    }),
  },
  {
    ref: 'responseCreateDeviceLicenses',
    additionalProperties: false,
    examples: [{ jobId: '344a17a4-1b19-4420-bb6f-8400b87071fd' }],
  },
)

export type ResponseCreateDeviceLicenses = Static<typeof ResponseCreateDeviceLicensesSchema>

export const ResponseCreateGeofenceSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Geofence ID' }),
    message: Type.Optional(Type.String()),
  },
  { ref: 'responseCreateGeofence' },
)

export type ResponseCreateGeofence = Static<typeof ResponseCreateGeofenceSchema>

export const ResponseCreateLocationSchema = Type.Object(
  {
    locationId: Type.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Location ID',
    }),
  },
  { ref: 'responseCreateLocation' },
)

export type ResponseCreateLocation = Static<typeof ResponseCreateLocationSchema>

export const ResponseCreateRuleSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    message: Type.Optional(
      Type.String({ description: 'Set to `created` if the sensor rule creation was successful.' }),
    ),
  },
  { ref: 'responseCreateRule' },
)

export type ResponseCreateRule = Static<typeof ResponseCreateRuleSchema>

export const ResponseCreateShipmentSchema = Type.Object(
  {
    shipmentId: Type.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
  },
  {
    ref: 'responseCreateShipment',
    additionalProperties: false,
    examples: [{ shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001' }],
  },
)

export type ResponseCreateShipment = Static<typeof ResponseCreateShipmentSchema>

export const ResponseCreateShipmentPlanSchema = Type.Object(
  {
    shipmentPlanId: Type.String({
      pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment plan ID',
    }),
  },
  {
    ref: 'responseCreateShipmentPlan',
    additionalProperties: false,
    examples: [{ shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a' }],
  },
)

export type ResponseCreateShipmentPlan = Static<typeof ResponseCreateShipmentPlanSchema>

export const ResponseDevicesAssociatedWithRuleSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object(
            {
              appId: Type.Optional(
                Type.String({
                  minLength: 8,
                  description:
                    'Virtual device application ID, only present when the device is virtual',
                }),
              ),
              externalId: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'Virtual device external ID, only present when the device is virtual',
                }),
              ),
              trackingId: Type.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
            },
            { description: 'Response body contains a single device object.\n' },
          ),
        ),
      ),
    }),
  ],
  {
    ref: 'responseDevicesAssociatedWithRule',
    description:
      'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
  },
)

export type ResponseDevicesAssociatedWithRule = Static<
  typeof ResponseDevicesAssociatedWithRuleSchema
>

export const ResponseGetMetadataBatchDevicesSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Array(
        Type.Object(
          {
            data: Type.Object(
              {},
              { description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] },
            ),
            id: Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    }),
  ],
  { ref: 'responseGetMetadataBatchDevices' },
)

export type ResponseGetMetadataBatchDevices = Static<typeof ResponseGetMetadataBatchDevicesSchema>

export const ResponseGetMetadataBatchGeofencesSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Array(
        Type.Object(
          {
            data: Type.Object(
              {},
              { description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] },
            ),
            id: Type.String({ format: 'uuid', description: 'Geofence ID' }),
          },
          { additionalProperties: false },
        ),
      ),
    }),
  ],
  { ref: 'responseGetMetadataBatchGeofences' },
)

export type ResponseGetMetadataBatchGeofences = Static<
  typeof ResponseGetMetadataBatchGeofencesSchema
>

export const ResponseGetMetadataBatchSensorRulesSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Array(
        Type.Object(
          {
            data: Type.Object(
              {},
              { description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] },
            ),
            id: Type.String({ format: 'uuid', description: 'Sensor rule ID' }),
          },
          { additionalProperties: false },
        ),
      ),
    }),
  ],
  {
    ref: 'responseGetMetadataBatchSensorRules',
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
  },
)

export type ResponseGetMetadataBatchSensorRules = Static<
  typeof ResponseGetMetadataBatchSensorRulesSchema
>

export const ResponseGetMetadataDevicesSchema = Type.Object(
  {
    data: Type.Object(
      {},
      { description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] },
    ),
    id: Type.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  },
  { ref: 'responseGetMetadataDevices', additionalProperties: false },
)

export type ResponseGetMetadataDevices = Static<typeof ResponseGetMetadataDevicesSchema>

export const ResponseGetMetadataGeofencesSchema = Type.Object(
  {
    data: Type.Object(
      {},
      { description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] },
    ),
    id: Type.String({ format: 'uuid', description: 'Geofence ID' }),
  },
  { ref: 'responseGetMetadataGeofences', additionalProperties: false },
)

export type ResponseGetMetadataGeofences = Static<typeof ResponseGetMetadataGeofencesSchema>

export const ResponseGetMetadataSensorRulesSchema = Type.Object(
  {
    data: Type.Object(
      {},
      { description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] },
    ),
    id: Type.String({ format: 'uuid', description: 'Sensor rule ID' }),
  },
  { ref: 'responseGetMetadataSensorRules', additionalProperties: false },
)

export type ResponseGetMetadataSensorRules = Static<typeof ResponseGetMetadataSensorRulesSchema>

export const ResponseGetMetadataUserSchema = Type.Object(
  {
    data: Type.Object(
      {},
      { description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] },
    ),
    id: Type.String({
      pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'The HERE Account ID of a user.',
    }),
  },
  { ref: 'responseGetMetadataUser' },
)

export type ResponseGetMetadataUser = Static<typeof ResponseGetMetadataUserSchema>

export const ResponseGetconnectorsSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Intersect([
        Type.Object({
          connectorId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the connector.',
            }),
          ),
          projectId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 200, description: 'Brief description of the connector.' }),
            ),
            driverId: Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the driver to be used with this connector.',
            }),
            enabled: Type.Boolean({
              description:
                'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
            }),
            externalCloudInfo: Type.Object(
              {},
              {
                description:
                  "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
              },
            ),
            name: Type.String({
              minLength: 1,
              maxLength: 100,
              description: 'Name of the connector.',
            }),
            refreshIntervalS: Type.Optional(
              Type.Integer({
                minimum: 60,
                description:
                  "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
              }),
            ),
          },
          {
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
          },
        ),
        Type.Object({
          lastExecTs: Type.Optional(
            Type.String({
              maxLength: 50,
              description: 'Timestamp of the last connection execution.',
            }),
          ),
        }),
        Type.Object({
          totalAddedDevices: Type.Integer({
            minimum: 0,
            description: 'Number of external devices added to the connector.',
          }),
        }),
        Type.Object({
          createdAt: Type.String({
            format: 'date-time',
            description: 'Timestamp of the connector creation.',
          }),
        }),
      ]),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { ref: 'responseGetconnectors', additionalProperties: false },
)

export type ResponseGetconnectors = Static<typeof ResponseGetconnectorsSchema>

export const ResponseJobResultsSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object(
            {
              deviceId: Type.String({
                description:
                  'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
              }),
              deviceSecret: Type.Optional(
                Type.String({
                  description:
                    'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                }),
              ),
              externalId: Type.Optional(
                Type.String({
                  description:
                    'Virtual device external ID, only present when provisioning virtual devices.',
                }),
              ),
              trackingId: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'A JSON object containing the newly created device credentials',
              examples: [
                {
                  deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
                  deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
                  trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
                },
              ],
            },
          ),
        ),
      ),
      errors: Type.Optional(
        Type.Array(
          Type.Object({
            error: Type.Optional(
              Type.Object(
                {
                  code: Type.Integer({ description: 'An HTTP status code' }),
                  details: Type.Optional(
                    Type.Any({
                      description: 'An optional object containing more information about the error',
                    }),
                  ),
                  error: Type.String({ description: 'An HTTP error description' }),
                  id: Type.String({
                    format: 'uuid',
                    description: 'An error ID that allows you to trace the error details',
                  }),
                  message: Type.Optional(
                    Type.String({ description: 'Descriptive text that explains the error' }),
                  ),
                },
                {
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
                },
              ),
            ),
            id: Type.Optional(
              Type.String({ description: 'ID for the device to which error occurred' }),
            ),
          }),
        ),
      ),
    }),
  ],
  {
    ref: 'responseJobResults',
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
  },
)

export type ResponseJobResults = Static<typeof ResponseJobResultsSchema>

export const ResponseJobStatusSchema = Type.Object(
  {
    percent: Type.Number({
      minimum: 0,
      maximum: 100,
      description: 'The percentage of the job that was completed at the time of the request.',
    }),
    status: Type.Union([Type.Literal('started'), Type.Literal('complete')], {
      description:
        'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
    }),
  },
  {
    ref: 'responseJobStatus',
    additionalProperties: false,
    examples: [{ percent: 10, status: 'started' }],
  },
)

export type ResponseJobStatus = Static<typeof ResponseJobStatusSchema>

export const ResponseLabelByJsonSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Object({}, { description: 'An object containing label key-value pairs.' }),
    ),
    resourceId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
    }),
    resourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('device'),
          Type.Literal('geofence'),
          Type.Literal('location'),
          Type.Literal('rule'),
          Type.Literal('sensorRule'),
          Type.Literal('shipment'),
        ],
        { description: 'The resource type, for example "device", "geofence".' },
      ),
    ),
  },
  { ref: 'responseLabelByJson' },
)

export type ResponseLabelByJson = Static<typeof ResponseLabelByJsonSchema>

export const ResponseLabelsByJsonSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object({
        labels: Type.Optional(
          Type.Object({}, { description: 'An object containing label key-value pairs.' }),
        ),
        resourceId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
        }),
        resourceType: Type.Optional(
          Type.Union(
            [
              Type.Literal('device'),
              Type.Literal('geofence'),
              Type.Literal('location'),
              Type.Literal('rule'),
              Type.Literal('sensorRule'),
              Type.Literal('shipment'),
            ],
            { description: 'The resource type, for example "device", "geofence".' },
          ),
        ),
      }),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { ref: 'responseLabelsByJson', additionalProperties: false },
)

export type ResponseLabelsByJson = Static<typeof ResponseLabelsByJsonSchema>

export const ResponseListDevicesSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            appId: Type.Optional(
              Type.String({
                minLength: 8,
                description:
                  'Virtual device application ID, only present when the device is virtual',
              }),
            ),
            externalId: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description: 'Virtual device external ID, only present when the device is virtual',
              }),
            ),
            shadow: Type.Optional(
              Type.Object(
                {
                  desired: Type.Optional(
                    Type.Object(
                      {
                        payload: Type.Optional(
                          Type.Object(
                            {},
                            {
                              description:
                                'A free format JSON object.\nThe maximum size is 1000B.\n',
                            },
                          ),
                        ),
                        system: Type.Optional(
                          Type.Object(
                            {
                              detectOutliers: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'A boolean value that sets outlier detection on or off',
                                }),
                              ),
                              disableTracking: Type.Optional(
                                Type.Object(
                                  {
                                    periods: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          begin: Type.Optional(
                                            Type.Integer({
                                              minimum: 2,
                                              maximum: 4102448400000,
                                              description:
                                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                            }),
                                          ),
                                          end: Type.Optional(
                                            Type.Integer({
                                              minimum: 2,
                                              maximum: 4102448400000,
                                              description:
                                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                            }),
                                          ),
                                        }),
                                        {
                                          minItems: 0,
                                          maxItems: 1,
                                          description:
                                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                        },
                                      ),
                                    ),
                                    position: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('all', {
                                            description:
                                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                          }),
                                          Type.Array(
                                            Type.Union(
                                              [
                                                Type.Literal('bt'),
                                                Type.Literal('country'),
                                                Type.Literal('gsm'),
                                                Type.Literal('wcdma'),
                                                Type.Literal('tdscdma'),
                                                Type.Literal('lte'),
                                                Type.Literal('cdma'),
                                                Type.Literal('wlan'),
                                                Type.Literal('gps'),
                                              ],
                                              {
                                                description:
                                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                              },
                                            ),
                                            { minItems: 1 },
                                          ),
                                          Type.Literal('', {
                                            description:
                                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                          }),
                                        ],
                                        { description: 'Define position methods to be disabled' },
                                      ),
                                    ),
                                    sensors: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('all', {
                                            description:
                                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                          }),
                                          Type.Array(
                                            Type.Union(
                                              [
                                                Type.Literal('accelerationG'),
                                                Type.Literal('deviceIsAttached'),
                                                Type.Literal('deviceIsStationary'),
                                                Type.Literal('batteryIsCharging'),
                                                Type.Literal('batteryLevel'),
                                                Type.Literal('pressureHpa'),
                                                Type.Literal('relativeHumidity'),
                                                Type.Literal('deviceIsTampered'),
                                                Type.Literal('temperatureC'),
                                                Type.Literal('tiltDegree'),
                                              ],
                                              {
                                                description:
                                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                              },
                                            ),
                                            { minItems: 1 },
                                          ),
                                          Type.Literal('', {
                                            description:
                                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                          }),
                                        ],
                                        { description: 'Define sensors to be disabled' },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                                  },
                                ),
                              ),
                              lastModifiedGeofenceTimestamp: Type.Integer({
                                minimum: 0,
                                maximum: 4102448400000,
                                description:
                                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                              }),
                              rate: Type.Optional(
                                Type.Object(
                                  {
                                    distanceM: Type.Optional(
                                      Type.Number({
                                        minimum: 0,
                                        description:
                                          'Send an update if the device has moved farther than the specified distance in meters',
                                      }),
                                    ),
                                    sampleMs: Type.Optional(
                                      Type.Number({
                                        minimum: 0,
                                        description:
                                          'The rate at which to sample signals in milliseconds',
                                      }),
                                    ),
                                    sendMs: Type.Optional(
                                      Type.Number({
                                        minimum: 0,
                                        description:
                                          'The rate at which to send sample results in milliseconds',
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      'This can be used to specify the rates at which the device performs certain tasks.',
                                  },
                                ),
                              ),
                              sensorAlarmConfig: Type.Optional(
                                Type.Object(
                                  {
                                    alertAccelerationGMax: Type.Optional(
                                      Type.Number({
                                        description:
                                          'An upper threshold value for acceleration in g-forces.',
                                      }),
                                    ),
                                    alertAccelerationGMin: Type.Optional(
                                      Type.Number({
                                        description:
                                          'A lower threshold value for acceleration in g-forces.',
                                      }),
                                    ),
                                    alertBatteryLevelPMax: Type.Optional(
                                      Type.Number({
                                        description:
                                          'An upper threshold value for battery level percentage.',
                                      }),
                                    ),
                                    alertBatteryLevelPMin: Type.Optional(
                                      Type.Number({
                                        description:
                                          'A lower threshold value for battery level percentage.',
                                      }),
                                    ),
                                    alertPressureHpaMax: Type.Optional(
                                      Type.Number({
                                        description:
                                          'An upper threshold value for pressure in hectopascals.',
                                      }),
                                    ),
                                    alertPressureHpaMin: Type.Optional(
                                      Type.Number({
                                        description:
                                          'A lower threshold value for pressure in hectopascals.',
                                      }),
                                    ),
                                    alertRelativeHumidityMax: Type.Optional(
                                      Type.Number({
                                        description:
                                          'An upper threshold value for relative humidity percentage.',
                                      }),
                                    ),
                                    alertRelativeHumidityMin: Type.Optional(
                                      Type.Number({
                                        description:
                                          'A lower threshold value for relative humidity percentage.',
                                      }),
                                    ),
                                    alertTemperatureCMax: Type.Optional(
                                      Type.Number({
                                        description:
                                          'An upper threshold value for temperature in degrees Celsius.',
                                      }),
                                    ),
                                    alertTemperatureCMin: Type.Optional(
                                      Type.Number({
                                        description:
                                          'A lower threshold value for temperature in degrees Celsius.',
                                      }),
                                    ),
                                    alertTiltDegreeMax: Type.Optional(
                                      Type.Number({
                                        description:
                                          'An upper threshold value for tilt in degrees.',
                                      }),
                                    ),
                                    alertTiltDegreeMin: Type.Optional(
                                      Type.Number({
                                        description: 'A lower threshold value for tilt in degrees.',
                                      }),
                                    ),
                                    isAttachAlertEnabled: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'True if attach sensor alert in device is enabled.',
                                        default: false,
                                      }),
                                    ),
                                    isTamperAlertEnabled: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'True if tamper sensor alert in device is enabled.',
                                        default: false,
                                      }),
                                    ),
                                  },
                                  { description: 'The device sensors alarm configuration.\n' },
                                ),
                              ),
                              sensorLoggingConfigurations: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      samplingFrequency: Type.Optional(
                                        Type.Number({
                                          minimum: 1,
                                          description:
                                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                        }),
                                      ),
                                      type: Type.Union(
                                        [
                                          Type.Literal('acceleration'),
                                          Type.Literal('pressure'),
                                          Type.Literal('temperature'),
                                          Type.Literal('humidity'),
                                          Type.Literal('gnss'),
                                        ],
                                        {
                                          description:
                                            'Type of single sensor logging configuration',
                                        },
                                      ),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  {
                                    minItems: 0,
                                    maxItems: 5,
                                    description:
                                      'An array of objects that holds sensor logging configurations',
                                  },
                                ),
                              ),
                              sensorLoggingEnabled: Type.Optional(
                                Type.Boolean({
                                  description: 'Flag that sets sensor logging on or off',
                                }),
                              ),
                              stateVersion: Type.Integer({
                                minimum: 0,
                                description:
                                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                              }),
                              syncGeofences: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'A boolean value that sets efficient geofencing on or off',
                                }),
                              ),
                              wlanConfigurations: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      password: Type.Optional(
                                        Type.String({
                                          minLength: 8,
                                          maxLength: 63,
                                          description:
                                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                        }),
                                      ),
                                      securityMode: Type.Union(
                                        [Type.Literal('none'), Type.Literal('wpa2psk')],
                                        { description: 'Selected security mode' },
                                      ),
                                      ssid: Type.String({
                                        minLength: 1,
                                        maxLength: 32,
                                        description:
                                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                      }),
                                      ssidIsHidden: Type.Optional(
                                        Type.Boolean({
                                          description: 'Flag that informs if SSID is hidden',
                                        }),
                                      ),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  {
                                    minItems: 0,
                                    maxItems: 10,
                                    description:
                                      'An array of objects that holds wlan configurations',
                                  },
                                ),
                              ),
                              wlanConnectivityEnabled: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'A boolean value that sets wlan connectivity on or off',
                                }),
                              ),
                            },
                            { description: 'Contains device configuration settings.\n' },
                          ),
                        ),
                        timestamp: Type.Optional(
                          Type.Integer({
                            minimum: 2,
                            maximum: 4102448400000,
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                          }),
                        ),
                      },
                      { description: 'The desired shadow of the device.\n' },
                    ),
                  ),
                  reported: Type.Optional(
                    Type.Object(
                      {
                        payload: Type.Optional(
                          Type.Object(
                            {},
                            {
                              description:
                                'A free format JSON object.\nThe maximum size is 1000B.\n',
                            },
                          ),
                        ),
                        position: Type.Optional(
                          Type.Object(
                            {
                              accuracy: Type.Number({
                                minimum: 0,
                                description:
                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                              }),
                              alt: Type.Optional(
                                Type.Number({
                                  description:
                                    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                }),
                              ),
                              altaccuracy: Type.Optional(
                                Type.Number({
                                  minimum: 0,
                                  description:
                                    "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                }),
                              ),
                              confidence: Type.Optional(
                                Type.Integer({
                                  minimum: 50,
                                  maximum: 95,
                                  description:
                                    'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                }),
                              ),
                              floor: Type.Optional(
                                Type.Object(
                                  {
                                    id: Type.String({ description: 'The building id' }),
                                    level: Type.Number({
                                      minimum: -999,
                                      maximum: 999,
                                      description: 'The floor in the building in integer format',
                                    }),
                                    name: Type.String({ description: 'The building name' }),
                                  },
                                  { description: 'The building where the measurements were taken' },
                                ),
                              ),
                              heading: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 359,
                                  description:
                                    'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                }),
                              ),
                              lat: Type.Number({
                                minimum: -90,
                                maximum: 90,
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                              lng: Type.Number({
                                minimum: -180,
                                maximum: 180,
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                              satellitecount: Type.Optional(
                                Type.Integer({
                                  minimum: 1,
                                  maximum: 50,
                                  description:
                                    "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                }),
                              ),
                              speed: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  description:
                                    'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                }),
                              ),
                              timestamp: Type.Optional(
                                Type.Integer({
                                  minimum: 2,
                                  maximum: 4102448400000,
                                  description: 'Timestamp of the position',
                                }),
                              ),
                              type: Type.Optional(
                                Type.String({
                                  description:
                                    "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                }),
                              ),
                              wlancount: Type.Optional(
                                Type.Integer({
                                  minimum: 1,
                                  maximum: 254,
                                  description:
                                    "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                }),
                              ),
                            },
                            { description: 'The device location' },
                          ),
                        ),
                        system: Type.Optional(
                          Type.Object(
                            {
                              client: Type.Optional(
                                Type.Object(
                                  {
                                    accelerometerSensorRange: Type.Optional(
                                      Type.Array(Type.Integer({ minimum: -1000, maximum: 1000 }), {
                                        maxItems: 5,
                                        description:
                                          'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                      }),
                                    ),
                                    diagnosticscode: Type.Optional(
                                      Type.Number({ description: 'Device diagnostics code.' }),
                                    ),
                                    diskquota: Type.Optional(
                                      Type.Number({
                                        minimum: 0,
                                        description: 'Available disk quota in kilobytes.',
                                      }),
                                    ),
                                    firmware: Type.Optional(
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 150,
                                        description: 'Device firmware version information',
                                      }),
                                    ),
                                    hasAccelerometerSensor: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'True if a device has a sensor to measure acceleration.',
                                      }),
                                    ),
                                    hasAttachSensor: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                      }),
                                    ),
                                    hasHumiditySensor: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'True if a device has a sensor to measure humidity.',
                                      }),
                                    ),
                                    hasNoBattery: Type.Optional(
                                      Type.Boolean({
                                        description: 'False if a device has a battery.',
                                      }),
                                    ),
                                    hasPressureSensor: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'True if a device has a sensor to measure pressure.',
                                      }),
                                    ),
                                    hasTamperSensor: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'True if a device has a sensor to detect if device is disassembled.',
                                      }),
                                    ),
                                    hasTemperatureSensor: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'True if a device has a sensor to measure temperature.',
                                      }),
                                    ),
                                    homenetwork: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            mcc: Type.Optional(
                                              Type.Integer({
                                                minimum: 200,
                                                maximum: 999,
                                                description: 'Mobile Country Code',
                                              }),
                                            ),
                                            mnc: Type.Optional(
                                              Type.Integer({
                                                minimum: 0,
                                                maximum: 999,
                                                description: 'Mobile Network Code',
                                              }),
                                            ),
                                            nid: Type.Optional(
                                              Type.Integer({
                                                minimum: 0,
                                                maximum: 65535,
                                                description: 'Network Id, NID',
                                              }),
                                            ),
                                            sid: Type.Optional(
                                              Type.Integer({
                                                minimum: 1,
                                                maximum: 32767,
                                                description: 'System Id, SID',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                          },
                                        ),
                                        {
                                          maxItems: 2,
                                          description:
                                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                        },
                                      ),
                                    ),
                                    manufacturer: Type.Optional(
                                      Type.String({
                                        minLength: 2,
                                        maxLength: 50,
                                        description: 'Manufacturer of the device (hardware)',
                                      }),
                                    ),
                                    model: Type.Optional(
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 50,
                                        description: 'Model of the device (hardware)',
                                      }),
                                    ),
                                    modules: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            firmwareVersion: Type.Optional(
                                              Type.String({
                                                minLength: 3,
                                                maxLength: 60,
                                                description: 'Installed firmware version',
                                              }),
                                            ),
                                            manufacturer: Type.Optional(
                                              Type.String({
                                                minLength: 2,
                                                maxLength: 50,
                                                description: 'Manufacturer name',
                                              }),
                                            ),
                                            model: Type.Optional(
                                              Type.String({
                                                minLength: 1,
                                                maxLength: 50,
                                                description: 'Model or chip name',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'Software information of an updateable chip.',
                                          },
                                        ),
                                        {
                                          maxItems: 10,
                                          description:
                                            'Software information of all updateable chips.',
                                        },
                                      ),
                                    ),
                                    name: Type.Optional(
                                      Type.String({
                                        minLength: 3,
                                        maxLength: 50,
                                        description:
                                          'Name of the client software accessing the HERE API',
                                      }),
                                    ),
                                    platform: Type.Optional(
                                      Type.String({
                                        minLength: 3,
                                        maxLength: 50,
                                        description:
                                          'Software platform information of the device, for example operating system name and version.',
                                      }),
                                    ),
                                    version: Type.Optional(
                                      Type.String({
                                        minLength: 3,
                                        maxLength: 60,
                                        description:
                                          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                      }),
                                    ),
                                  },
                                  {
                                    description: 'Information about the client device.\n',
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
                                  },
                                ),
                              ),
                              computed: Type.Optional(
                                Type.Object(
                                  {
                                    lastMovedTimestamp: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                      }),
                                    ),
                                    moving: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                      }),
                                    ),
                                    online: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                      }),
                                    ),
                                    outlier: Type.Optional(
                                      Type.Object(
                                        {
                                          correctedPosition: Type.Optional(
                                            Type.Object(
                                              {
                                                accuracy: Type.Number({
                                                  minimum: 0,
                                                  description:
                                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                                }),
                                                lat: Type.Number({
                                                  minimum: -90,
                                                  maximum: 90,
                                                  description:
                                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                }),
                                                lng: Type.Number({
                                                  minimum: -180,
                                                  maximum: 180,
                                                  description:
                                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                }),
                                                timestamp: Type.Optional(
                                                  Type.Integer({
                                                    minimum: 2,
                                                    maximum: 4102448400000,
                                                    description:
                                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                                  }),
                                                ),
                                              },
                                              {
                                                description:
                                                  'HERE Tracking estimate of more correct position.',
                                              },
                                            ),
                                          ),
                                          reason: Type.String({
                                            description:
                                              'Reason why position was considered to be an outlier.',
                                          }),
                                        },
                                        {
                                          description:
                                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'Values computed by HERE Tracking based on other data available.',
                                  },
                                ),
                              ),
                              iccid: Type.Optional(
                                Type.String({
                                  minLength: 18,
                                  maxLength: 22,
                                  description:
                                    'SIM card integrated circuit card identifier (ICCID)',
                                }),
                              ),
                              imsi: Type.Optional(
                                Type.String({
                                  pattern: '^[0-9]{1,15}$',
                                  description: "The IMSI of the device's SIM card.\n",
                                  examples: ['123456789012345'],
                                }),
                              ),
                              mode: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('unknown'),
                                    Type.Literal('normal'),
                                    Type.Literal('flight'),
                                    Type.Literal('transport'),
                                    Type.Literal('sleep'),
                                  ],
                                  {
                                    description:
                                      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                  },
                                ),
                              ),
                              phoneNumber: Type.Optional(
                                Type.String({
                                  pattern: '^\\+[1-9]\\d{1,14}$',
                                  description:
                                    'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                  examples: ['+491234567890'],
                                }),
                              ),
                              reportedSensorData: Type.Optional(
                                Type.Object(
                                  {
                                    accelerationG: Type.Optional(
                                      Type.Number({
                                        minimum: -100,
                                        maximum: 100,
                                        description: 'A g-force value of acceleration.',
                                      }),
                                    ),
                                    batteryIsCharging: Type.Optional(
                                      Type.Boolean({
                                        description: 'True if device battery is charging.',
                                      }),
                                    ),
                                    batteryLevel: Type.Optional(
                                      Type.Integer({
                                        minimum: 0,
                                        maximum: 100,
                                        description: 'A value of percentage battery level.',
                                      }),
                                    ),
                                    deviceIsAttached: Type.Optional(
                                      Type.Boolean({
                                        description: 'True if device is attached to an object.',
                                      }),
                                    ),
                                    deviceIsStationary: Type.Optional(
                                      Type.Boolean({
                                        description: "True if device hasn't detected movement.",
                                      }),
                                    ),
                                    deviceIsTampered: Type.Optional(
                                      Type.Boolean({ description: 'True if device is tampered.' }),
                                    ),
                                    pressureHpa: Type.Optional(
                                      Type.Number({
                                        minimum: 300,
                                        maximum: 1500,
                                        description: 'A value of pressure in hectopascal.',
                                      }),
                                    ),
                                    relativeHumidity: Type.Optional(
                                      Type.Number({
                                        minimum: 0,
                                        maximum: 100,
                                        description: 'A value of relative humidity in percent.',
                                      }),
                                    ),
                                    temperatureC: Type.Optional(
                                      Type.Number({
                                        minimum: -70,
                                        maximum: 100,
                                        description: 'A value of temperature in celcius.',
                                      }),
                                    ),
                                    tiltDegree: Type.Optional(
                                      Type.Number({ description: 'A value of tilt in degrees.' }),
                                    ),
                                  },
                                  {
                                    description:
                                      'The last known device sensor data reported by the device.\n',
                                  },
                                ),
                              ),
                              stateVersion: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  description:
                                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                }),
                              ),
                            },
                            {
                              description:
                                'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                            },
                          ),
                        ),
                        timestamp: Type.Optional(
                          Type.Integer({
                            minimum: 2,
                            maximum: 4102448400000,
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                          }),
                        ),
                      },
                      {
                        description:
                          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                      },
                    ),
                  ),
                },
                { description: 'The data that Shadows persists for each device.\n' },
              ),
            ),
            trackingId: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
            ),
          }),
        ),
      ),
    }),
  ],
  { ref: 'responseListDevices' },
)

export type ResponseListDevices = Static<typeof ResponseListDevicesSchema>

export const ResponseLocationBodySchema = Type.Object(
  {
    address: Type.Optional(
      Type.Object(
        {
          city: Type.Optional(Type.String({ maxLength: 100, description: 'City' })),
          country: Type.Optional(Type.String({ maxLength: 100, description: 'Country' })),
          postalCode: Type.Optional(Type.String({ maxLength: 10, description: 'Postal code' })),
          state: Type.Optional(Type.String({ maxLength: 100, description: 'State' })),
          street: Type.Optional(Type.String({ maxLength: 100, description: 'Street address' })),
        },
        { description: 'Location address.' },
      ),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the location.' }),
    ),
    externalLocationId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 100,
        description: 'External location id in external cloud',
      }),
    ),
    geofenceId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
      }),
    ),
    location: Type.Optional(
      Type.Object(
        {
          lat: Type.Number({
            minimum: -90,
            maximum: 90,
            description:
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          }),
          lng: Type.Number({
            minimum: -180,
            maximum: 180,
            description:
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          }),
        },
        { description: 'Location coordinates.' },
      ),
    ),
    locationId: Type.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Location ID',
    }),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the location.' })),
  },
  {
    ref: 'responseLocationBody',
    additionalProperties: false,
    description: 'Location object body.',
    examples: [
      {
        description: 'Rostock Port Hafenbecken C',
        geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
        location: { lat: 54.155147, lng: 12.12204 },
        locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
        name: 'Rostock Port',
      },
    ],
  },
)

export type ResponseLocationBody = Static<typeof ResponseLocationBodySchema>

export const ResponseLoginSchema = Type.Object(
  {
    accessToken: Type.Optional(Type.String()),
    expiresIn: Type.Optional(
      Type.Integer({
        description:
          'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
      }),
    ),
    realm: Type.Optional(Type.String({ description: 'Current realm ID' })),
    refreshToken: Type.Optional(Type.String()),
    tokenType: Type.Optional(Type.String({ description: 'The token type is bearer' })),
    userId: Type.Optional(
      Type.String({
        pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'The HERE Account ID of a user.',
      }),
    ),
  },
  {
    ref: 'responseLogin',
    examples: [
      {
        accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
        expiresIn: 86400,
        realm: 'here',
        refreshToken: '5qlkthf8mgl5lsrn8br5vdisco',
        userId: 'HERE-12345678-9abc-4def-0123-456789abcdef',
      },
    ],
  },
)

export type ResponseLogin = Static<typeof ResponseLoginSchema>

export const ResponseProjectFeaturesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({}, { description: 'Project specific data that can be set by a project admin' }),
    ),
    indoorPositioning: Type.Boolean({
      description: 'Flag telling if indoor positioning is enabled for the project.',
    }),
    licenseStatus: Type.Object(
      {
        expired: Type.Boolean({ description: 'True if a license has expired.' }),
        expiryDate: Type.Optional(Type.String({ description: 'A license expiration date.' })),
      },
      { description: 'License status of the project' },
    ),
    licenseType: Type.String({ description: 'License type of the project' }),
  },
  { ref: 'responseProjectFeatures', additionalProperties: false },
)

export type ResponseProjectFeatures = Static<typeof ResponseProjectFeaturesSchema>

export const ResponseRegistrationsSchema = Type.Object(
  { count: Type.Optional(Type.Number()), data: Type.Optional(Type.Array(Type.String())) },
  { ref: 'responseRegistrations', examples: [{ count: 1, data: ['webhook'] }] },
)

export type ResponseRegistrations = Static<typeof ResponseRegistrationsSchema>

export const ResponseRegistrationsV3Schema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Object({
              channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
              channelType: Type.Literal('webhook'),
              eventSource: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('attach'),
                    Type.Literal('battery'),
                    Type.Literal('geofence'),
                    Type.Literal('humidity'),
                    Type.Literal('pressure'),
                    Type.Literal('tamper'),
                    Type.Literal('temperature'),
                    Type.Literal('acceleration'),
                    Type.Literal('dwelling'),
                    Type.Literal('stock'),
                    Type.Literal('detention'),
                    Type.Literal('utilization'),
                    Type.Literal('online'),
                    Type.Literal('shipmentSchedule'),
                  ],
                  { description: 'The event source rule type.\n' },
                ),
              ),
              eventType: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('BELOW_RANGE'),
                    Type.Literal('IN_RANGE'),
                    Type.Literal('ABOVE_RANGE'),
                    Type.Literal('FALSE_TO_TRUE'),
                    Type.Literal('TRUE_TO_FALSE'),
                    Type.Literal('EVENT'),
                    Type.Literal('INSIDE_GEOFENCE'),
                    Type.Literal('OUTSIDE_GEOFENCE'),
                    Type.Literal('OVERSTOCK'),
                    Type.Literal('NORMAL_VOLUME'),
                    Type.Literal('UNDERSTOCK'),
                    Type.Literal('DWELLING_STARTED'),
                    Type.Literal('DWELLING_ENDED'),
                    Type.Literal('DETENTION_STARTED'),
                    Type.Literal('DETENTION_ENDED'),
                    Type.Literal('UTILIZED'),
                    Type.Literal('UNUTILIZED'),
                    Type.Literal('SHIPMENT_EARLY'),
                    Type.Literal('SHIPMENT_ON_TIME'),
                    Type.Literal('SHIPMENT_DELAYED'),
                  ],
                  {
                    description:
                      'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                  },
                ),
              ),
              initialState: Type.Optional(
                Type.Boolean({
                  description:
                    'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                }),
              ),
              ruleId: Type.Optional(
                Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
              ),
              url: Type.String({
                description:
                  'A URL for webhook notifications capable of receiving POST requests.\n',
              }),
            }),
            Type.Object({
              channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
              channelType: Type.Literal('email'),
              emailBounce: Type.Optional(
                Type.Boolean({
                  description:
                    "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
                }),
              ),
              eventSource: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('attach'),
                    Type.Literal('battery'),
                    Type.Literal('geofence'),
                    Type.Literal('humidity'),
                    Type.Literal('pressure'),
                    Type.Literal('tamper'),
                    Type.Literal('temperature'),
                    Type.Literal('acceleration'),
                    Type.Literal('dwelling'),
                    Type.Literal('stock'),
                    Type.Literal('detention'),
                    Type.Literal('utilization'),
                    Type.Literal('online'),
                    Type.Literal('shipmentSchedule'),
                  ],
                  { description: 'The event source rule type.\n' },
                ),
              ),
              eventType: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('BELOW_RANGE'),
                    Type.Literal('IN_RANGE'),
                    Type.Literal('ABOVE_RANGE'),
                    Type.Literal('FALSE_TO_TRUE'),
                    Type.Literal('TRUE_TO_FALSE'),
                    Type.Literal('EVENT'),
                    Type.Literal('INSIDE_GEOFENCE'),
                    Type.Literal('OUTSIDE_GEOFENCE'),
                    Type.Literal('OVERSTOCK'),
                    Type.Literal('NORMAL_VOLUME'),
                    Type.Literal('UNDERSTOCK'),
                    Type.Literal('DWELLING_STARTED'),
                    Type.Literal('DWELLING_ENDED'),
                    Type.Literal('DETENTION_STARTED'),
                    Type.Literal('DETENTION_ENDED'),
                    Type.Literal('UTILIZED'),
                    Type.Literal('UNUTILIZED'),
                    Type.Literal('SHIPMENT_EARLY'),
                    Type.Literal('SHIPMENT_ON_TIME'),
                    Type.Literal('SHIPMENT_DELAYED'),
                  ],
                  {
                    description:
                      'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                  },
                ),
              ),
              initialState: Type.Optional(
                Type.Boolean({
                  description:
                    'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                }),
              ),
              ruleId: Type.Optional(
                Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
              ),
              userId: Type.String({
                pattern:
                  '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'User Id.\n',
              }),
            }),
            Type.Object({
              channelId: Type.String({ format: 'uuid', description: 'channel ID\n' }),
              channelType: Type.Literal('browserPull'),
              eventSource: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('attach'),
                    Type.Literal('battery'),
                    Type.Literal('geofence'),
                    Type.Literal('humidity'),
                    Type.Literal('pressure'),
                    Type.Literal('tamper'),
                    Type.Literal('temperature'),
                    Type.Literal('acceleration'),
                    Type.Literal('dwelling'),
                    Type.Literal('stock'),
                    Type.Literal('detention'),
                    Type.Literal('utilization'),
                    Type.Literal('online'),
                    Type.Literal('shipmentSchedule'),
                  ],
                  { description: 'The event source rule type.\n' },
                ),
              ),
              eventType: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('BELOW_RANGE'),
                    Type.Literal('IN_RANGE'),
                    Type.Literal('ABOVE_RANGE'),
                    Type.Literal('FALSE_TO_TRUE'),
                    Type.Literal('TRUE_TO_FALSE'),
                    Type.Literal('EVENT'),
                    Type.Literal('INSIDE_GEOFENCE'),
                    Type.Literal('OUTSIDE_GEOFENCE'),
                    Type.Literal('OVERSTOCK'),
                    Type.Literal('NORMAL_VOLUME'),
                    Type.Literal('UNDERSTOCK'),
                    Type.Literal('DWELLING_STARTED'),
                    Type.Literal('DWELLING_ENDED'),
                    Type.Literal('DETENTION_STARTED'),
                    Type.Literal('DETENTION_ENDED'),
                    Type.Literal('UTILIZED'),
                    Type.Literal('UNUTILIZED'),
                    Type.Literal('SHIPMENT_EARLY'),
                    Type.Literal('SHIPMENT_ON_TIME'),
                    Type.Literal('SHIPMENT_DELAYED'),
                  ],
                  {
                    description:
                      'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                  },
                ),
              ),
              initialState: Type.Optional(
                Type.Boolean({
                  description:
                    'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                }),
              ),
              ruleId: Type.Optional(
                Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
              ),
              userId: Type.String({
                pattern:
                  '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'User Id.\n',
              }),
            }),
          ]),
        ),
      ),
    }),
  ],
  {
    ref: 'responseRegistrationsV3',
    description:
      'Response body contains an array of notification registration objects, count indicating the number of registrations,\nand pageToken if available. If no registrations are found, an object with empty data array is returned.\n',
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
  },
)

export type ResponseRegistrationsV3 = Static<typeof ResponseRegistrationsV3Schema>

export const ResponseRelevantShipmentsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            currentSegmentCalculatedEta: Type.Optional(Type.String({ format: 'date-time' })),
            currentSegmentCalculatedEtd: Type.Optional(Type.String({ format: 'date-time' })),
            currentSegmentId: Type.Optional(
              Type.String({
                pattern:
                  '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Segment ID',
              }),
            ),
            currentSegmentProvidedEta: Type.Optional(Type.String({ format: 'date-time' })),
            currentSegmentProvidedEtd: Type.Optional(Type.String({ format: 'date-time' })),
            currentSegmentStartedAt: Type.Optional(Type.String({ format: 'date-time' })),
            currentSegmentStatus: Type.Optional(
              Type.Union(
                [
                  Type.Literal('pending'),
                  Type.Literal('ongoing'),
                  Type.Literal('completed'),
                  Type.Literal('cancelled'),
                ],
                { description: 'Status of the segment' },
              ),
            ),
            shipmentId: Type.Optional(
              Type.String({
                pattern:
                  '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Shipment ID',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'responseRelevantShipments', additionalProperties: false },
)

export type ResponseRelevantShipments = Static<typeof ResponseRelevantShipmentsSchema>

export const ResponseReportsByJsonSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Union([
        Type.Object({
          timestamp: Type.String({
            format: 'date-time',
            description: 'Timestamp of the beginning of the interval\n',
          }),
          value: Type.Number({
            description:
              'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
          }),
        }),
        Type.Object({
          trackingId: Type.String({
            minLength: 1,
            maxLength: 50,
            description: 'Tracking ID on which the `value` is calculated\n',
          }),
          value: Type.Number({
            description:
              'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
          }),
        }),
        Type.Object({
          geofenceId: Type.String({
            format: 'uuid',
            description: 'Geofence ID on which the `value` is calculated\n',
          }),
          value: Type.Number({
            description:
              'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
          }),
        }),
        Type.Object({
          timestamp: Type.String({
            format: 'date-time',
            description: 'Timestamp of the beginning of the event\n',
          }),
          trackingId: Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          value: Type.Number({ description: 'Duration of the event in seconds' }),
        }),
      ]),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('started'),
        Type.Literal('completed'),
        Type.Literal('failed'),
      ],
      {
        description:
          "Status of the report creation. \nWhen the status is `pending` or `started`, re-check the status later again. \nThe actual reports can be queried only when the report creation status is 'completed'.\n",
      },
    ),
  },
  { ref: 'responseReportsByJson', additionalProperties: false },
)

export type ResponseReportsByJson = Static<typeof ResponseReportsByJsonSchema>

export const ResponseResourcesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'number of items returned in the response' }),
    items: Type.Array(
      Type.Object({ resourceId: Type.String() }, { description: 'matching resource id' }),
      { description: 'Array of matching resource ids' },
    ),
    limit: Type.Integer({ description: 'number of items as specified in request' }),
    nextPageToken: Type.Optional(Type.String({ description: 'token to fetch the next page' })),
    total: Type.Integer({
      description: 'total number of items at the moment when the first page was requested',
    }),
  },
  {
    ref: 'responseResources',
    additionalProperties: false,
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
  },
)

export type ResponseResources = Static<typeof ResponseResourcesSchema>

export const ResponseRetrieveBatchSchema = Type.Array(
  Type.Object({
    appId: Type.Optional(
      Type.String({
        minLength: 8,
        description: 'Virtual device application ID, only present when the device is virtual',
      }),
    ),
    body: Type.Optional(
      Type.Object(
        {
          desired: Type.Optional(
            Type.Object(
              {
                payload: Type.Optional(
                  Type.Object(
                    {},
                    { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                  ),
                ),
                system: Type.Optional(
                  Type.Object(
                    {
                      detectOutliers: Type.Optional(
                        Type.Boolean({
                          description: 'A boolean value that sets outlier detection on or off',
                        }),
                      ),
                      disableTracking: Type.Optional(
                        Type.Object(
                          {
                            periods: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  begin: Type.Optional(
                                    Type.Integer({
                                      minimum: 2,
                                      maximum: 4102448400000,
                                      description:
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                    }),
                                  ),
                                  end: Type.Optional(
                                    Type.Integer({
                                      minimum: 2,
                                      maximum: 4102448400000,
                                      description:
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                    }),
                                  ),
                                }),
                                {
                                  minItems: 0,
                                  maxItems: 1,
                                  description:
                                    'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                },
                              ),
                            ),
                            position: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('all', {
                                    description:
                                      'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                  }),
                                  Type.Array(
                                    Type.Union(
                                      [
                                        Type.Literal('bt'),
                                        Type.Literal('country'),
                                        Type.Literal('gsm'),
                                        Type.Literal('wcdma'),
                                        Type.Literal('tdscdma'),
                                        Type.Literal('lte'),
                                        Type.Literal('cdma'),
                                        Type.Literal('wlan'),
                                        Type.Literal('gps'),
                                      ],
                                      {
                                        description:
                                          'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                      },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  Type.Literal('', {
                                    description:
                                      'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                  }),
                                ],
                                { description: 'Define position methods to be disabled' },
                              ),
                            ),
                            sensors: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('all', {
                                    description:
                                      'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                  }),
                                  Type.Array(
                                    Type.Union(
                                      [
                                        Type.Literal('accelerationG'),
                                        Type.Literal('deviceIsAttached'),
                                        Type.Literal('deviceIsStationary'),
                                        Type.Literal('batteryIsCharging'),
                                        Type.Literal('batteryLevel'),
                                        Type.Literal('pressureHpa'),
                                        Type.Literal('relativeHumidity'),
                                        Type.Literal('deviceIsTampered'),
                                        Type.Literal('temperatureC'),
                                        Type.Literal('tiltDegree'),
                                      ],
                                      {
                                        description:
                                          'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                      },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  Type.Literal('', {
                                    description:
                                      'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                  }),
                                ],
                                { description: 'Define sensors to be disabled' },
                              ),
                            ),
                          },
                          {
                            description:
                              'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                          },
                        ),
                      ),
                      lastModifiedGeofenceTimestamp: Type.Integer({
                        minimum: 0,
                        maximum: 4102448400000,
                        description:
                          "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                      }),
                      rate: Type.Optional(
                        Type.Object(
                          {
                            distanceM: Type.Optional(
                              Type.Number({
                                minimum: 0,
                                description:
                                  'Send an update if the device has moved farther than the specified distance in meters',
                              }),
                            ),
                            sampleMs: Type.Optional(
                              Type.Number({
                                minimum: 0,
                                description: 'The rate at which to sample signals in milliseconds',
                              }),
                            ),
                            sendMs: Type.Optional(
                              Type.Number({
                                minimum: 0,
                                description:
                                  'The rate at which to send sample results in milliseconds',
                              }),
                            ),
                          },
                          {
                            description:
                              'This can be used to specify the rates at which the device performs certain tasks.',
                          },
                        ),
                      ),
                      sensorAlarmConfig: Type.Optional(
                        Type.Object(
                          {
                            alertAccelerationGMax: Type.Optional(
                              Type.Number({
                                description:
                                  'An upper threshold value for acceleration in g-forces.',
                              }),
                            ),
                            alertAccelerationGMin: Type.Optional(
                              Type.Number({
                                description:
                                  'A lower threshold value for acceleration in g-forces.',
                              }),
                            ),
                            alertBatteryLevelPMax: Type.Optional(
                              Type.Number({
                                description:
                                  'An upper threshold value for battery level percentage.',
                              }),
                            ),
                            alertBatteryLevelPMin: Type.Optional(
                              Type.Number({
                                description:
                                  'A lower threshold value for battery level percentage.',
                              }),
                            ),
                            alertPressureHpaMax: Type.Optional(
                              Type.Number({
                                description:
                                  'An upper threshold value for pressure in hectopascals.',
                              }),
                            ),
                            alertPressureHpaMin: Type.Optional(
                              Type.Number({
                                description:
                                  'A lower threshold value for pressure in hectopascals.',
                              }),
                            ),
                            alertRelativeHumidityMax: Type.Optional(
                              Type.Number({
                                description:
                                  'An upper threshold value for relative humidity percentage.',
                              }),
                            ),
                            alertRelativeHumidityMin: Type.Optional(
                              Type.Number({
                                description:
                                  'A lower threshold value for relative humidity percentage.',
                              }),
                            ),
                            alertTemperatureCMax: Type.Optional(
                              Type.Number({
                                description:
                                  'An upper threshold value for temperature in degrees Celsius.',
                              }),
                            ),
                            alertTemperatureCMin: Type.Optional(
                              Type.Number({
                                description:
                                  'A lower threshold value for temperature in degrees Celsius.',
                              }),
                            ),
                            alertTiltDegreeMax: Type.Optional(
                              Type.Number({
                                description: 'An upper threshold value for tilt in degrees.',
                              }),
                            ),
                            alertTiltDegreeMin: Type.Optional(
                              Type.Number({
                                description: 'A lower threshold value for tilt in degrees.',
                              }),
                            ),
                            isAttachAlertEnabled: Type.Optional(
                              Type.Boolean({
                                description: 'True if attach sensor alert in device is enabled.',
                                default: false,
                              }),
                            ),
                            isTamperAlertEnabled: Type.Optional(
                              Type.Boolean({
                                description: 'True if tamper sensor alert in device is enabled.',
                                default: false,
                              }),
                            ),
                          },
                          { description: 'The device sensors alarm configuration.\n' },
                        ),
                      ),
                      sensorLoggingConfigurations: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              samplingFrequency: Type.Optional(
                                Type.Number({
                                  minimum: 1,
                                  description:
                                    'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                }),
                              ),
                              type: Type.Union(
                                [
                                  Type.Literal('acceleration'),
                                  Type.Literal('pressure'),
                                  Type.Literal('temperature'),
                                  Type.Literal('humidity'),
                                  Type.Literal('gnss'),
                                ],
                                { description: 'Type of single sensor logging configuration' },
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          {
                            minItems: 0,
                            maxItems: 5,
                            description:
                              'An array of objects that holds sensor logging configurations',
                          },
                        ),
                      ),
                      sensorLoggingEnabled: Type.Optional(
                        Type.Boolean({ description: 'Flag that sets sensor logging on or off' }),
                      ),
                      stateVersion: Type.Integer({
                        minimum: 0,
                        description:
                          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                      }),
                      syncGeofences: Type.Optional(
                        Type.Boolean({
                          description: 'A boolean value that sets efficient geofencing on or off',
                        }),
                      ),
                      wlanConfigurations: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              password: Type.Optional(
                                Type.String({
                                  minLength: 8,
                                  maxLength: 63,
                                  description:
                                    "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                }),
                              ),
                              securityMode: Type.Union(
                                [Type.Literal('none'), Type.Literal('wpa2psk')],
                                { description: 'Selected security mode' },
                              ),
                              ssid: Type.String({
                                minLength: 1,
                                maxLength: 32,
                                description:
                                  'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                              }),
                              ssidIsHidden: Type.Optional(
                                Type.Boolean({
                                  description: 'Flag that informs if SSID is hidden',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          {
                            minItems: 0,
                            maxItems: 10,
                            description: 'An array of objects that holds wlan configurations',
                          },
                        ),
                      ),
                      wlanConnectivityEnabled: Type.Optional(
                        Type.Boolean({
                          description: 'A boolean value that sets wlan connectivity on or off',
                        }),
                      ),
                    },
                    { description: 'Contains device configuration settings.\n' },
                  ),
                ),
                timestamp: Type.Optional(
                  Type.Integer({
                    minimum: 2,
                    maximum: 4102448400000,
                    description:
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                  }),
                ),
              },
              { description: 'The desired shadow of the device.\n' },
            ),
          ),
          reported: Type.Optional(
            Type.Object(
              {
                payload: Type.Optional(
                  Type.Object(
                    {},
                    { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                  ),
                ),
                position: Type.Optional(
                  Type.Object(
                    {
                      accuracy: Type.Number({
                        minimum: 0,
                        description:
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                      alt: Type.Optional(
                        Type.Number({
                          description:
                            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                        }),
                      ),
                      altaccuracy: Type.Optional(
                        Type.Number({
                          minimum: 0,
                          description:
                            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                        }),
                      ),
                      confidence: Type.Optional(
                        Type.Integer({
                          minimum: 50,
                          maximum: 95,
                          description:
                            'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                        }),
                      ),
                      floor: Type.Optional(
                        Type.Object(
                          {
                            id: Type.String({ description: 'The building id' }),
                            level: Type.Number({
                              minimum: -999,
                              maximum: 999,
                              description: 'The floor in the building in integer format',
                            }),
                            name: Type.String({ description: 'The building name' }),
                          },
                          { description: 'The building where the measurements were taken' },
                        ),
                      ),
                      heading: Type.Optional(
                        Type.Integer({
                          minimum: 0,
                          maximum: 359,
                          description:
                            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                        }),
                      ),
                      lat: Type.Number({
                        minimum: -90,
                        maximum: 90,
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                      lng: Type.Number({
                        minimum: -180,
                        maximum: 180,
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                      satellitecount: Type.Optional(
                        Type.Integer({
                          minimum: 1,
                          maximum: 50,
                          description:
                            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                        }),
                      ),
                      speed: Type.Optional(
                        Type.Integer({
                          minimum: 0,
                          description:
                            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                        }),
                      ),
                      timestamp: Type.Optional(
                        Type.Integer({
                          minimum: 2,
                          maximum: 4102448400000,
                          description: 'Timestamp of the position',
                        }),
                      ),
                      type: Type.Optional(
                        Type.String({
                          description:
                            "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                        }),
                      ),
                      wlancount: Type.Optional(
                        Type.Integer({
                          minimum: 1,
                          maximum: 254,
                          description:
                            "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                        }),
                      ),
                    },
                    { description: 'The device location' },
                  ),
                ),
                system: Type.Optional(
                  Type.Object(
                    {
                      client: Type.Optional(
                        Type.Object(
                          {
                            accelerometerSensorRange: Type.Optional(
                              Type.Array(Type.Integer({ minimum: -1000, maximum: 1000 }), {
                                maxItems: 5,
                                description:
                                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                              }),
                            ),
                            diagnosticscode: Type.Optional(
                              Type.Number({ description: 'Device diagnostics code.' }),
                            ),
                            diskquota: Type.Optional(
                              Type.Number({
                                minimum: 0,
                                description: 'Available disk quota in kilobytes.',
                              }),
                            ),
                            firmware: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 150,
                                description: 'Device firmware version information',
                              }),
                            ),
                            hasAccelerometerSensor: Type.Optional(
                              Type.Boolean({
                                description:
                                  'True if a device has a sensor to measure acceleration.',
                              }),
                            ),
                            hasAttachSensor: Type.Optional(
                              Type.Boolean({
                                description:
                                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                              }),
                            ),
                            hasHumiditySensor: Type.Optional(
                              Type.Boolean({
                                description: 'True if a device has a sensor to measure humidity.',
                              }),
                            ),
                            hasNoBattery: Type.Optional(
                              Type.Boolean({ description: 'False if a device has a battery.' }),
                            ),
                            hasPressureSensor: Type.Optional(
                              Type.Boolean({
                                description: 'True if a device has a sensor to measure pressure.',
                              }),
                            ),
                            hasTamperSensor: Type.Optional(
                              Type.Boolean({
                                description:
                                  'True if a device has a sensor to detect if device is disassembled.',
                              }),
                            ),
                            hasTemperatureSensor: Type.Optional(
                              Type.Boolean({
                                description:
                                  'True if a device has a sensor to measure temperature.',
                              }),
                            ),
                            homenetwork: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    mcc: Type.Optional(
                                      Type.Integer({
                                        minimum: 200,
                                        maximum: 999,
                                        description: 'Mobile Country Code',
                                      }),
                                    ),
                                    mnc: Type.Optional(
                                      Type.Integer({
                                        minimum: 0,
                                        maximum: 999,
                                        description: 'Mobile Network Code',
                                      }),
                                    ),
                                    nid: Type.Optional(
                                      Type.Integer({
                                        minimum: 0,
                                        maximum: 65535,
                                        description: 'Network Id, NID',
                                      }),
                                    ),
                                    sid: Type.Optional(
                                      Type.Integer({
                                        minimum: 1,
                                        maximum: 32767,
                                        description: 'System Id, SID',
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                  },
                                ),
                                {
                                  maxItems: 2,
                                  description:
                                    'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                },
                              ),
                            ),
                            manufacturer: Type.Optional(
                              Type.String({
                                minLength: 2,
                                maxLength: 50,
                                description: 'Manufacturer of the device (hardware)',
                              }),
                            ),
                            model: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description: 'Model of the device (hardware)',
                              }),
                            ),
                            modules: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    firmwareVersion: Type.Optional(
                                      Type.String({
                                        minLength: 3,
                                        maxLength: 60,
                                        description: 'Installed firmware version',
                                      }),
                                    ),
                                    manufacturer: Type.Optional(
                                      Type.String({
                                        minLength: 2,
                                        maxLength: 50,
                                        description: 'Manufacturer name',
                                      }),
                                    ),
                                    model: Type.Optional(
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 50,
                                        description: 'Model or chip name',
                                      }),
                                    ),
                                  },
                                  { description: 'Software information of an updateable chip.' },
                                ),
                                {
                                  maxItems: 10,
                                  description: 'Software information of all updateable chips.',
                                },
                              ),
                            ),
                            name: Type.Optional(
                              Type.String({
                                minLength: 3,
                                maxLength: 50,
                                description: 'Name of the client software accessing the HERE API',
                              }),
                            ),
                            platform: Type.Optional(
                              Type.String({
                                minLength: 3,
                                maxLength: 50,
                                description:
                                  'Software platform information of the device, for example operating system name and version.',
                              }),
                            ),
                            version: Type.Optional(
                              Type.String({
                                minLength: 3,
                                maxLength: 60,
                                description:
                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                              }),
                            ),
                          },
                          {
                            description: 'Information about the client device.\n',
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
                          },
                        ),
                      ),
                      computed: Type.Optional(
                        Type.Object(
                          {
                            lastMovedTimestamp: Type.Optional(
                              Type.Integer({
                                description:
                                  'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              }),
                            ),
                            moving: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              }),
                            ),
                            online: Type.Optional(
                              Type.Boolean({
                                description:
                                  "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                              }),
                            ),
                            outlier: Type.Optional(
                              Type.Object(
                                {
                                  correctedPosition: Type.Optional(
                                    Type.Object(
                                      {
                                        accuracy: Type.Number({
                                          minimum: 0,
                                          description:
                                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                        }),
                                        lat: Type.Number({
                                          minimum: -90,
                                          maximum: 90,
                                          description:
                                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                        }),
                                        lng: Type.Number({
                                          minimum: -180,
                                          maximum: 180,
                                          description:
                                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                        }),
                                        timestamp: Type.Optional(
                                          Type.Integer({
                                            minimum: 2,
                                            maximum: 4102448400000,
                                            description:
                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                          }),
                                        ),
                                      },
                                      {
                                        description:
                                          'HERE Tracking estimate of more correct position.',
                                      },
                                    ),
                                  ),
                                  reason: Type.String({
                                    description:
                                      'Reason why position was considered to be an outlier.',
                                  }),
                                },
                                {
                                  description:
                                    'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                },
                              ),
                            ),
                          },
                          {
                            description:
                              'Values computed by HERE Tracking based on other data available.',
                          },
                        ),
                      ),
                      iccid: Type.Optional(
                        Type.String({
                          minLength: 18,
                          maxLength: 22,
                          description: 'SIM card integrated circuit card identifier (ICCID)',
                        }),
                      ),
                      imsi: Type.Optional(
                        Type.String({
                          pattern: '^[0-9]{1,15}$',
                          description: "The IMSI of the device's SIM card.\n",
                          examples: ['123456789012345'],
                        }),
                      ),
                      mode: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('unknown'),
                            Type.Literal('normal'),
                            Type.Literal('flight'),
                            Type.Literal('transport'),
                            Type.Literal('sleep'),
                          ],
                          {
                            description:
                              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                          },
                        ),
                      ),
                      phoneNumber: Type.Optional(
                        Type.String({
                          pattern: '^\\+[1-9]\\d{1,14}$',
                          description:
                            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                          examples: ['+491234567890'],
                        }),
                      ),
                      reportedSensorData: Type.Optional(
                        Type.Object(
                          {
                            accelerationG: Type.Optional(
                              Type.Number({
                                minimum: -100,
                                maximum: 100,
                                description: 'A g-force value of acceleration.',
                              }),
                            ),
                            batteryIsCharging: Type.Optional(
                              Type.Boolean({ description: 'True if device battery is charging.' }),
                            ),
                            batteryLevel: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 100,
                                description: 'A value of percentage battery level.',
                              }),
                            ),
                            deviceIsAttached: Type.Optional(
                              Type.Boolean({
                                description: 'True if device is attached to an object.',
                              }),
                            ),
                            deviceIsStationary: Type.Optional(
                              Type.Boolean({
                                description: "True if device hasn't detected movement.",
                              }),
                            ),
                            deviceIsTampered: Type.Optional(
                              Type.Boolean({ description: 'True if device is tampered.' }),
                            ),
                            pressureHpa: Type.Optional(
                              Type.Number({
                                minimum: 300,
                                maximum: 1500,
                                description: 'A value of pressure in hectopascal.',
                              }),
                            ),
                            relativeHumidity: Type.Optional(
                              Type.Number({
                                minimum: 0,
                                maximum: 100,
                                description: 'A value of relative humidity in percent.',
                              }),
                            ),
                            temperatureC: Type.Optional(
                              Type.Number({
                                minimum: -70,
                                maximum: 100,
                                description: 'A value of temperature in celcius.',
                              }),
                            ),
                            tiltDegree: Type.Optional(
                              Type.Number({ description: 'A value of tilt in degrees.' }),
                            ),
                          },
                          {
                            description:
                              'The last known device sensor data reported by the device.\n',
                          },
                        ),
                      ),
                      stateVersion: Type.Optional(
                        Type.Integer({
                          minimum: 0,
                          description:
                            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                        }),
                      ),
                    },
                    {
                      description:
                        'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                    },
                  ),
                ),
                timestamp: Type.Optional(
                  Type.Integer({
                    minimum: 2,
                    maximum: 4102448400000,
                    description:
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                  }),
                ),
              },
              {
                description:
                  'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
              },
            ),
          ),
        },
        { description: 'The data that Shadows persists for each device.\n' },
      ),
    ),
    externalId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    statusCode: Type.Optional(Type.Integer()),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    ),
  }),
  {
    ref: 'responseRetrieveBatch',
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
  },
)

export type ResponseRetrieveBatch = Static<typeof ResponseRetrieveBatchSchema>

export const ResponseRuleByJsonSchema = Type.Object(
  {
    rule: Type.Union([
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Rule description' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
          threshold: Type.Object(
            {
              durationS: Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
            },
          ),
          type: Type.Literal('utilization', { description: 'The rule type' }),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Rule description' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
          threshold: Type.Object(
            {
              durationS: Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
            },
          ),
          type: Type.Literal('detention', { description: 'The rule type' }),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Rule description' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
          threshold: Type.Object(
            {
              durationS: Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
            },
          ),
          type: Type.Literal('dwelling', { description: 'The rule type' }),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Rule description' }),
          ),
          geofenceId: Type.String({ format: 'uuid', description: 'Geofence ID' }),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
          threshold: Type.Object(
            {
              maxVolume: Type.Optional(
                Type.Integer({ minimum: 0, description: 'A maximum volume of stock' }),
              ),
              minVolume: Type.Optional(
                Type.Integer({ minimum: 0, description: 'A minimum volume of stock' }),
              ),
            },
            { additionalProperties: false },
          ),
          type: Type.Literal('stock', { description: 'The rule type' }),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Rule description' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
          type: Type.Literal('online', { description: 'The rule type' }),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Rule description' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
          threshold: Type.Object(
            {
              after: Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description:
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                }),
              ),
              before: Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description:
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          type: Type.Literal('shipmentSchedule', { description: 'The rule type' }),
        },
        { additionalProperties: false },
      ),
    ]),
    ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  },
  { ref: 'responseRuleByJson' },
)

export type ResponseRuleByJson = Static<typeof ResponseRuleByJsonSchema>

export const ResponseRulesByJsonSchema = Type.Object(
  {
    count: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: Type.Array(
      Type.Object({
        rule: Type.Union([
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
              threshold: Type.Object(
                {
                  durationS: Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description: 'Duration in seconds',
                  }),
                },
                {
                  additionalProperties: false,
                  description:
                    'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                },
              ),
              type: Type.Literal('utilization', { description: 'The rule type' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
              threshold: Type.Object(
                {
                  durationS: Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description: 'Duration in seconds',
                  }),
                },
                {
                  additionalProperties: false,
                  description:
                    'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                },
              ),
              type: Type.Literal('detention', { description: 'The rule type' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
              threshold: Type.Object(
                {
                  durationS: Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description: 'Duration in seconds',
                  }),
                },
                {
                  additionalProperties: false,
                  description:
                    'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                },
              ),
              type: Type.Literal('dwelling', { description: 'The rule type' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              geofenceId: Type.String({ format: 'uuid', description: 'Geofence ID' }),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
              threshold: Type.Object(
                {
                  maxVolume: Type.Optional(
                    Type.Integer({ minimum: 0, description: 'A maximum volume of stock' }),
                  ),
                  minVolume: Type.Optional(
                    Type.Integer({ minimum: 0, description: 'A minimum volume of stock' }),
                  ),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('stock', { description: 'The rule type' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
              type: Type.Literal('online', { description: 'The rule type' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              description: Type.Optional(
                Type.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
              threshold: Type.Object(
                {
                  after: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 2147483647,
                      description:
                        'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                    }),
                  ),
                  before: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 2147483647,
                      description:
                        'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              type: Type.Literal('shipmentSchedule', { description: 'The rule type' }),
            },
            { additionalProperties: false },
          ),
        ]),
        ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      }),
    ),
    limit: Type.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { ref: 'responseRulesByJson', additionalProperties: false },
)

export type ResponseRulesByJson = Static<typeof ResponseRulesByJsonSchema>

export const ResponseSegmentBodySchema = Type.Object(
  {
    calculatedEta: Type.Optional(
      Type.String({ format: 'date-time', description: 'Calculated  ETA for the segment' }),
    ),
    calculatedEtd: Type.Optional(
      Type.String({ format: 'date-time', description: 'Calculated ETD for the segment' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when this segment created',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: Type.Optional(
      Type.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Destination location of this segment',
      }),
    ),
    endedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when this segment ended',
      }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
    origin: Type.Optional(
      Type.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Origin location of this segment',
      }),
    ),
    providedEta: Type.Optional(
      Type.String({ format: 'date-time', description: 'User provided ETA for the segment' }),
    ),
    providedEtd: Type.Optional(
      Type.String({ format: 'date-time', description: 'User provided ETD for the segment' }),
    ),
    segmentId: Type.Optional(
      Type.String({
        pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Segment ID',
      }),
    ),
    startedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when this segment started',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('ongoing'),
          Type.Literal('completed'),
          Type.Literal('cancelled'),
        ],
        { description: 'Status of the segment' },
      ),
    ),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      }),
    ),
    transportMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('car'),
          Type.Literal('truck'),
          Type.Literal('sea'),
          Type.Literal('air'),
          Type.Literal('undefined'),
        ],
        { description: 'Transport mode of the segment' },
      ),
    ),
  },
  {
    ref: 'responseSegmentBody',
    additionalProperties: false,
    description: 'Segment details',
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
  },
)

export type ResponseSegmentBody = Static<typeof ResponseSegmentBodySchema>

export const ResponseSegmentPlanBodySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: Type.Optional(
      Type.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Destination location of this segment',
      }),
    ),
    durationS: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
    origin: Type.Optional(
      Type.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Origin location of this segment',
      }),
    ),
    segmentPlanId: Type.Optional(
      Type.String({
        pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Segment plan ID',
      }),
    ),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    ),
    transportMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('car'),
          Type.Literal('truck'),
          Type.Literal('sea'),
          Type.Literal('air'),
          Type.Literal('undefined'),
        ],
        { description: 'Transport mode of the segment' },
      ),
    ),
  },
  {
    ref: 'responseSegmentPlanBody',
    additionalProperties: false,
    description: 'Segment plan details',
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
  },
)

export type ResponseSegmentPlanBody = Static<typeof ResponseSegmentPlanBodySchema>

export const ResponseSegmentsWithShipmentIdSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
    ),
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            calculatedEta: Type.Optional(
              Type.String({ format: 'date-time', description: 'Calculated  ETA for the segment' }),
            ),
            calculatedEtd: Type.Optional(
              Type.String({ format: 'date-time', description: 'Calculated ETD for the segment' }),
            ),
            createdAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Timestamp indicating when this segment created',
              }),
            ),
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            destination: Type.Optional(
              Type.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Destination location of this segment',
              }),
            ),
            endedAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Timestamp indicating when this segment ended',
              }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
            origin: Type.Optional(
              Type.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Origin location of this segment',
              }),
            ),
            providedEta: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'User provided ETA for the segment',
              }),
            ),
            providedEtd: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'User provided ETD for the segment',
              }),
            ),
            segmentId: Type.Optional(
              Type.String({
                pattern:
                  '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Segment ID',
              }),
            ),
            shipmentId: Type.Optional(
              Type.String({
                pattern:
                  '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Shipment ID',
              }),
            ),
            startedAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Timestamp indicating when this segment started',
              }),
            ),
            status: Type.Optional(
              Type.Union(
                [
                  Type.Literal('pending'),
                  Type.Literal('ongoing'),
                  Type.Literal('completed'),
                  Type.Literal('cancelled'),
                ],
                { description: 'Status of the segment' },
              ),
            ),
            trackingId: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            ),
            transportMode: Type.Optional(
              Type.Union(
                [
                  Type.Literal('car'),
                  Type.Literal('truck'),
                  Type.Literal('sea'),
                  Type.Literal('air'),
                  Type.Literal('undefined'),
                ],
                { description: 'Transport mode of the segment' },
              ),
            ),
          },
          { description: 'Segment details with shipmentId' },
        ),
      ),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of items as specified in request',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { ref: 'responseSegmentsWithShipmentId' },
)

export type ResponseSegmentsWithShipmentId = Static<typeof ResponseSegmentsWithShipmentIdSchema>

export const ResponseSensorRuleByJsonSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    name: Type.Optional(Type.String()),
    range: Type.Optional(
      Type.Object({
        begin: Type.Number({ description: 'The lower threshold value.' }),
        end: Type.Number({ description: 'The upper threshold value.' }),
      }),
    ),
    threshold: Type.Optional(
      Type.Object({ value: Type.Number({ description: 'Threshold value' }) }),
    ),
    type: Type.Union(
      [
        Type.Literal('attach'),
        Type.Literal('battery'),
        Type.Literal('humidity'),
        Type.Literal('pressure'),
        Type.Literal('tamper'),
        Type.Literal('temperature'),
        Type.Literal('acceleration'),
      ],
      { description: 'The sensor type.' },
    ),
  },
  {
    ref: 'responseSensorRuleByJson',
    description: 'Response body contains a single sensor rule object',
  },
)

export type ResponseSensorRuleByJson = Static<typeof ResponseSensorRuleByJsonSchema>

export const ResponseSensorRulesByJsonSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object(
            {
              description: Type.Optional(Type.String()),
              id: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
              name: Type.Optional(Type.String()),
              range: Type.Optional(
                Type.Object({
                  begin: Type.Number({ description: 'The lower threshold value.' }),
                  end: Type.Number({ description: 'The upper threshold value.' }),
                }),
              ),
              threshold: Type.Optional(
                Type.Object({ value: Type.Number({ description: 'Threshold value' }) }),
              ),
              type: Type.Union(
                [
                  Type.Literal('attach'),
                  Type.Literal('battery'),
                  Type.Literal('humidity'),
                  Type.Literal('pressure'),
                  Type.Literal('tamper'),
                  Type.Literal('temperature'),
                  Type.Literal('acceleration'),
                ],
                { description: 'The sensor type.' },
              ),
            },
            { description: 'Response body contains a single sensor rule object' },
          ),
        ),
      ),
    }),
  ],
  {
    ref: 'responseSensorRulesByJson',
    description:
      'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
  },
)

export type ResponseSensorRulesByJson = Static<typeof ResponseSensorRulesByJsonSchema>

export const ResponseShipmentBodySchema = Type.Object(
  {
    autoStart: Type.Boolean({
      description:
        'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
    }),
    calculatedEta: Type.Optional(
      Type.String({ format: 'date-time', description: 'Calculated  ETA for the shipment' }),
    ),
    calculatedEtd: Type.Optional(
      Type.String({ format: 'date-time', description: 'Calculated ETD for the shipment' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when the shipment has been created',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    endedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when the shipment ended',
      }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
    providedEta: Type.Optional(
      Type.String({ format: 'date-time', description: 'User provided ETA for the shipment' }),
    ),
    providedEtd: Type.Optional(
      Type.String({ format: 'date-time', description: 'User provided ETD for the shipment' }),
    ),
    ruleIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    segments: Type.Array(
      Type.Object(
        {
          calculatedEta: Type.Optional(
            Type.String({ format: 'date-time', description: 'Calculated  ETA for the segment' }),
          ),
          calculatedEtd: Type.Optional(
            Type.String({ format: 'date-time', description: 'Calculated ETD for the segment' }),
          ),
          createdAt: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp indicating when this segment created',
            }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Description of the segment' }),
          ),
          destination: Type.Optional(
            Type.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Destination location of this segment',
            }),
          ),
          endedAt: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp indicating when this segment ended',
            }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
          origin: Type.Optional(
            Type.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Origin location of this segment',
            }),
          ),
          providedEta: Type.Optional(
            Type.String({ format: 'date-time', description: 'User provided ETA for the segment' }),
          ),
          providedEtd: Type.Optional(
            Type.String({ format: 'date-time', description: 'User provided ETD for the segment' }),
          ),
          segmentId: Type.Optional(
            Type.String({
              pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Segment ID',
            }),
          ),
          startedAt: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Timestamp indicating when this segment started',
            }),
          ),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('ongoing'),
                Type.Literal('completed'),
                Type.Literal('cancelled'),
              ],
              { description: 'Status of the segment' },
            ),
          ),
          trackingId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            }),
          ),
          transportMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('car'),
                Type.Literal('truck'),
                Type.Literal('sea'),
                Type.Literal('air'),
                Type.Literal('undefined'),
              ],
              { description: 'Transport mode of the segment' },
            ),
          ),
        },
        {
          additionalProperties: false,
          description: 'Segment details',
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
        },
      ),
      { description: 'Array containing the segment details' },
    ),
    shipmentId: Type.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
    shipmentPlanId: Type.Optional(
      Type.String({
        pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: "A shipment plan's id that the shipment was generated from.",
      }),
    ),
    startedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when the shipment started',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('ongoing'),
        Type.Literal('completed'),
        Type.Literal('cancelled'),
      ],
      { description: 'Status of the shipment' },
    ),
    subShipment: Type.Optional(
      Type.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
    ),
  },
  {
    ref: 'responseShipmentBody',
    additionalProperties: false,
    description: 'Shipment details',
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
  },
)

export type ResponseShipmentBody = Static<typeof ResponseShipmentBodySchema>

export const ResponseShipmentPlanSchema = Type.Object(
  {
    autoStart: Type.Optional(
      Type.Boolean({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        default: true,
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when the shipment plan has been created',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
    ruleIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    segments: Type.Array(
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Description of the segment' }),
          ),
          destination: Type.Optional(
            Type.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Destination location of this segment',
            }),
          ),
          durationS: Type.Optional(
            Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
          origin: Type.Optional(
            Type.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Origin location of this segment',
            }),
          ),
          segmentPlanId: Type.Optional(
            Type.String({
              pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Segment plan ID',
            }),
          ),
          trackingId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
          ),
          transportMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('car'),
                Type.Literal('truck'),
                Type.Literal('sea'),
                Type.Literal('air'),
                Type.Literal('undefined'),
              ],
              { description: 'Transport mode of the segment' },
            ),
          ),
        },
        {
          additionalProperties: false,
          description: 'Segment plan details',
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
        },
      ),
      {
        minItems: 1,
        maxItems: 20,
        description: 'Array of objects each defining the origin and destination of the segment',
      },
    ),
    shipmentPlanId: Type.String({
      pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment plan ID',
    }),
    subShipment: Type.Optional(
      Type.Boolean({ description: 'Flag telling if shipment is a subShipment.', default: false }),
    ),
  },
  {
    ref: 'responseShipmentPlan',
    additionalProperties: false,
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
  },
)

export type ResponseShipmentPlan = Static<typeof ResponseShipmentPlanSchema>

export const ResponseShipmentsAssociatedWithRuleSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.String({
            pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment ID',
          }),
          { description: 'Array of shipment IDs' },
        ),
      ),
    }),
  ],
  {
    ref: 'responseShipmentsAssociatedWithRule',
    description:
      'Response body contains an array of shipment IDs, count indicating the number of returned devices,\nand pageToken if available. If no shipments are found, an object with empty data array is returned.\n',
  },
)

export type ResponseShipmentsAssociatedWithRule = Static<
  typeof ResponseShipmentsAssociatedWithRuleSchema
>

export const ResponseTelemetrySchema = Type.Object(
  {
    payload: Type.Optional(
      Type.Object({}, { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' }),
    ),
    system: Type.Optional(
      Type.Object(
        {
          detectOutliers: Type.Optional(
            Type.Boolean({ description: 'A boolean value that sets outlier detection on or off' }),
          ),
          disableTracking: Type.Optional(
            Type.Object(
              {
                periods: Type.Optional(
                  Type.Array(
                    Type.Object({
                      begin: Type.Optional(
                        Type.Integer({
                          minimum: 2,
                          maximum: 4102448400000,
                          description:
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                        }),
                      ),
                      end: Type.Optional(
                        Type.Integer({
                          minimum: 2,
                          maximum: 4102448400000,
                          description:
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                        }),
                      ),
                    }),
                    {
                      minItems: 0,
                      maxItems: 1,
                      description:
                        'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                    },
                  ),
                ),
                position: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('all', {
                        description:
                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                      }),
                      Type.Array(
                        Type.Union(
                          [
                            Type.Literal('bt'),
                            Type.Literal('country'),
                            Type.Literal('gsm'),
                            Type.Literal('wcdma'),
                            Type.Literal('tdscdma'),
                            Type.Literal('lte'),
                            Type.Literal('cdma'),
                            Type.Literal('wlan'),
                            Type.Literal('gps'),
                          ],
                          {
                            description:
                              'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                          },
                        ),
                        { minItems: 1 },
                      ),
                      Type.Literal('', {
                        description:
                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                      }),
                    ],
                    { description: 'Define position methods to be disabled' },
                  ),
                ),
                sensors: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('all', {
                        description:
                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                      }),
                      Type.Array(
                        Type.Union(
                          [
                            Type.Literal('accelerationG'),
                            Type.Literal('deviceIsAttached'),
                            Type.Literal('deviceIsStationary'),
                            Type.Literal('batteryIsCharging'),
                            Type.Literal('batteryLevel'),
                            Type.Literal('pressureHpa'),
                            Type.Literal('relativeHumidity'),
                            Type.Literal('deviceIsTampered'),
                            Type.Literal('temperatureC'),
                            Type.Literal('tiltDegree'),
                          ],
                          {
                            description:
                              'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                          },
                        ),
                        { minItems: 1 },
                      ),
                      Type.Literal('', {
                        description:
                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                      }),
                    ],
                    { description: 'Define sensors to be disabled' },
                  ),
                ),
              },
              {
                description:
                  'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
              },
            ),
          ),
          lastModifiedGeofenceTimestamp: Type.Integer({
            minimum: 0,
            maximum: 4102448400000,
            description:
              "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
          }),
          rate: Type.Optional(
            Type.Object(
              {
                distanceM: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  }),
                ),
                sampleMs: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description: 'The rate at which to sample signals in milliseconds',
                  }),
                ),
                sendMs: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description: 'The rate at which to send sample results in milliseconds',
                  }),
                ),
              },
              {
                description:
                  'This can be used to specify the rates at which the device performs certain tasks.',
              },
            ),
          ),
          sensorAlarmConfig: Type.Optional(
            Type.Object(
              {
                alertAccelerationGMax: Type.Optional(
                  Type.Number({
                    description: 'An upper threshold value for acceleration in g-forces.',
                  }),
                ),
                alertAccelerationGMin: Type.Optional(
                  Type.Number({
                    description: 'A lower threshold value for acceleration in g-forces.',
                  }),
                ),
                alertBatteryLevelPMax: Type.Optional(
                  Type.Number({
                    description: 'An upper threshold value for battery level percentage.',
                  }),
                ),
                alertBatteryLevelPMin: Type.Optional(
                  Type.Number({
                    description: 'A lower threshold value for battery level percentage.',
                  }),
                ),
                alertPressureHpaMax: Type.Optional(
                  Type.Number({
                    description: 'An upper threshold value for pressure in hectopascals.',
                  }),
                ),
                alertPressureHpaMin: Type.Optional(
                  Type.Number({
                    description: 'A lower threshold value for pressure in hectopascals.',
                  }),
                ),
                alertRelativeHumidityMax: Type.Optional(
                  Type.Number({
                    description: 'An upper threshold value for relative humidity percentage.',
                  }),
                ),
                alertRelativeHumidityMin: Type.Optional(
                  Type.Number({
                    description: 'A lower threshold value for relative humidity percentage.',
                  }),
                ),
                alertTemperatureCMax: Type.Optional(
                  Type.Number({
                    description: 'An upper threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTemperatureCMin: Type.Optional(
                  Type.Number({
                    description: 'A lower threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTiltDegreeMax: Type.Optional(
                  Type.Number({ description: 'An upper threshold value for tilt in degrees.' }),
                ),
                alertTiltDegreeMin: Type.Optional(
                  Type.Number({ description: 'A lower threshold value for tilt in degrees.' }),
                ),
                isAttachAlertEnabled: Type.Optional(
                  Type.Boolean({
                    description: 'True if attach sensor alert in device is enabled.',
                    default: false,
                  }),
                ),
                isTamperAlertEnabled: Type.Optional(
                  Type.Boolean({
                    description: 'True if tamper sensor alert in device is enabled.',
                    default: false,
                  }),
                ),
              },
              { description: 'The device sensors alarm configuration.\n' },
            ),
          ),
          sensorLoggingConfigurations: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  samplingFrequency: Type.Optional(
                    Type.Number({
                      minimum: 1,
                      description:
                        'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                    }),
                  ),
                  type: Type.Union(
                    [
                      Type.Literal('acceleration'),
                      Type.Literal('pressure'),
                      Type.Literal('temperature'),
                      Type.Literal('humidity'),
                      Type.Literal('gnss'),
                    ],
                    { description: 'Type of single sensor logging configuration' },
                  ),
                },
                { additionalProperties: false },
              ),
              {
                minItems: 0,
                maxItems: 5,
                description: 'An array of objects that holds sensor logging configurations',
              },
            ),
          ),
          sensorLoggingEnabled: Type.Optional(
            Type.Boolean({ description: 'Flag that sets sensor logging on or off' }),
          ),
          stateVersion: Type.Integer({
            minimum: 0,
            description:
              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
          }),
          syncGeofences: Type.Optional(
            Type.Boolean({
              description: 'A boolean value that sets efficient geofencing on or off',
            }),
          ),
          wlanConfigurations: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  password: Type.Optional(
                    Type.String({
                      minLength: 8,
                      maxLength: 63,
                      description:
                        "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                    }),
                  ),
                  securityMode: Type.Union([Type.Literal('none'), Type.Literal('wpa2psk')], {
                    description: 'Selected security mode',
                  }),
                  ssid: Type.String({
                    minLength: 1,
                    maxLength: 32,
                    description:
                      'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                  }),
                  ssidIsHidden: Type.Optional(
                    Type.Boolean({ description: 'Flag that informs if SSID is hidden' }),
                  ),
                },
                { additionalProperties: false },
              ),
              {
                minItems: 0,
                maxItems: 10,
                description: 'An array of objects that holds wlan configurations',
              },
            ),
          ),
          wlanConnectivityEnabled: Type.Optional(
            Type.Boolean({ description: 'A boolean value that sets wlan connectivity on or off' }),
          ),
        },
        { description: 'Contains device configuration settings.\n' },
      ),
    ),
    timestamp: Type.Optional(
      Type.Integer({
        minimum: 2,
        maximum: 4102448400000,
        description:
          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
      }),
    ),
  },
  { ref: 'responseTelemetry', description: 'The desired shadow of the device.\n' },
)

export type ResponseTelemetry = Static<typeof ResponseTelemetrySchema>

export const ResponseTokenSchema = Type.Object(
  { accessToken: Type.Optional(Type.String()), expiresIn: Type.Optional(Type.Integer()) },
  {
    ref: 'responseToken',
    examples: [
      {
        accessToken:
          'h1.ySDEpBjW2fXM0Nk1IyBohA.6YOv1MfQUd1K7MCg9elZrrVTT5fKfqYECYUrD7Y77d-p9KqIZrVfjpIrkMqVC9MmfUILOm7xk7VuhCH59o0oLJCl6M8Q8cGHTKVrPcpqiEzUQKs7pSZXxVbIui0O5caUgJ3GHrS1X4aZQuB1KSsngvWMcIz0M0a4g4x8bICUHNRbISbQOWNTc7CcxRIJegIlj24dUawrhtnuQh50JUUY2pHYpSh_t8R0AVkm8JO-WEtWW3SZiLa30IR0gz2121vlRjdNolnJYsuJzHoaEKEkrMj9ffybtcBVWo9dkY1qmDQ-DRg_loVenJK45kjHJijkQ902r_vhH8jtoXTrZ1RBFHuZtwLW8xXBw70BCWPu4OYGgthjaq61mpE8iP1s7MG7gbAiW_S249aaoWMUxQN6djw8cNoTP6YPM-ivSieRMxwPl56mhRQ5GRjQa8AYkuOvoCFg-LCMIxTYhrDZM4HFWQ.duHFPjvWUQbdArCL5CU7bTowK5fD07ro83r6CRWjuB_1TK2VyO1lvfNFZIZePWLyTlN0y9uqD7Uro6t87h_a0zfpeU8_529KrB9vgpcBARF5LGBo8Rh7y2islYxCGJ2pAxHADtxkfiZ8TCoEatg0F3jkeggOl8YUFkeaI2g7WtnhZwrXBwW9QizQH3EM_Djnu66-kv_aM-uddpzZJJ7CmrJiwhucaEJeYRDSpuzzZWT6_NwBg6_xLjyseCv5AGs8EmsuStCFP0Ey7UDIqo9V2RA9uDP64Q0mvEw3EUTHmJGHF_8E2s4iIpjKJCvUGsGYAy8XrjeW10EBAMkfrn6cwA',
        expiresIn: 86399,
      },
    ],
  },
)

export type ResponseToken = Static<typeof ResponseTokenSchema>

export const ResponseTokenExchangeSchema = Type.Object(
  {
    accessToken: Type.Optional(Type.String({ description: 'Project-scoped access token.' })),
    expiresIn: Type.Optional(
      Type.Integer({
        description:
          'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
      }),
    ),
    issuedTokenType: Type.Optional(
      Type.String({
        description:
          'The type of token issued when grantType is "urn:ietf:params:oauth:grant-type:token-exchange".',
      }),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
      }),
    ),
    tokenType: Type.Optional(Type.String({ description: "The token type is 'Bearer'." })),
  },
  {
    ref: 'responseTokenExchange',
    examples: [
      {
        accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
        expiresIn: 86400,
        issuedTokenType: 'urn:ietf:params:oauth:token-type:access_token',
        scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
        tokenType: 'Bearer',
      },
    ],
  },
)

export type ResponseTokenExchange = Static<typeof ResponseTokenExchangeSchema>

export const ResponseTracesSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 1000,
          description: 'The number of items in the response.',
          default: 1000,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({}),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object(
            {
              payload: Type.Optional(
                Type.Object(
                  {},
                  { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                ),
              ),
              position: Type.Optional(
                Type.Object(
                  {
                    accuracy: Type.Number({
                      minimum: 0,
                      description:
                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                    alt: Type.Optional(
                      Type.Number({
                        description:
                          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                      }),
                    ),
                    altaccuracy: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description:
                          "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                    ),
                    confidence: Type.Optional(
                      Type.Integer({
                        minimum: 50,
                        maximum: 95,
                        description:
                          'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                      }),
                    ),
                    floor: Type.Optional(
                      Type.Object(
                        {
                          id: Type.String({ description: 'The building id' }),
                          level: Type.Number({
                            minimum: -999,
                            maximum: 999,
                            description: 'The floor in the building in integer format',
                          }),
                          name: Type.String({ description: 'The building name' }),
                        },
                        { description: 'The building where the measurements were taken' },
                      ),
                    ),
                    heading: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 359,
                        description:
                          'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                      }),
                    ),
                    lat: Type.Number({
                      minimum: -90,
                      maximum: 90,
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                    lng: Type.Number({
                      minimum: -180,
                      maximum: 180,
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                    satellitecount: Type.Optional(
                      Type.Integer({
                        minimum: 1,
                        maximum: 50,
                        description:
                          "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                      }),
                    ),
                    speed: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description:
                          'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                      }),
                    ),
                    timestamp: Type.Optional(
                      Type.Integer({
                        minimum: 2,
                        maximum: 4102448400000,
                        description: 'Timestamp of the position',
                      }),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description:
                          "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                      }),
                    ),
                    wlancount: Type.Optional(
                      Type.Integer({
                        minimum: 1,
                        maximum: 254,
                        description:
                          "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                      }),
                    ),
                  },
                  { description: 'The device location' },
                ),
              ),
              serverTimestamp: Type.Optional(
                Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThis describes when the measurements were processed by the backend.\n',
                }),
              ),
              system: Type.Optional(
                Type.Object(
                  {
                    client: Type.Optional(
                      Type.Object(
                        {
                          accelerometerSensorRange: Type.Optional(
                            Type.Array(Type.Integer({ minimum: -1000, maximum: 1000 }), {
                              maxItems: 5,
                              description:
                                'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                            }),
                          ),
                          diagnosticscode: Type.Optional(
                            Type.Number({ description: 'Device diagnostics code.' }),
                          ),
                          diskquota: Type.Optional(
                            Type.Number({
                              minimum: 0,
                              description: 'Available disk quota in kilobytes.',
                            }),
                          ),
                          firmware: Type.Optional(
                            Type.String({
                              minLength: 1,
                              maxLength: 150,
                              description: 'Device firmware version information',
                            }),
                          ),
                          hasAccelerometerSensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure acceleration.',
                            }),
                          ),
                          hasAttachSensor: Type.Optional(
                            Type.Boolean({
                              description:
                                'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                            }),
                          ),
                          hasHumiditySensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure humidity.',
                            }),
                          ),
                          hasNoBattery: Type.Optional(
                            Type.Boolean({ description: 'False if a device has a battery.' }),
                          ),
                          hasPressureSensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure pressure.',
                            }),
                          ),
                          hasTamperSensor: Type.Optional(
                            Type.Boolean({
                              description:
                                'True if a device has a sensor to detect if device is disassembled.',
                            }),
                          ),
                          hasTemperatureSensor: Type.Optional(
                            Type.Boolean({
                              description: 'True if a device has a sensor to measure temperature.',
                            }),
                          ),
                          homenetwork: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  mcc: Type.Optional(
                                    Type.Integer({
                                      minimum: 200,
                                      maximum: 999,
                                      description: 'Mobile Country Code',
                                    }),
                                  ),
                                  mnc: Type.Optional(
                                    Type.Integer({
                                      minimum: 0,
                                      maximum: 999,
                                      description: 'Mobile Network Code',
                                    }),
                                  ),
                                  nid: Type.Optional(
                                    Type.Integer({
                                      minimum: 0,
                                      maximum: 65535,
                                      description: 'Network Id, NID',
                                    }),
                                  ),
                                  sid: Type.Optional(
                                    Type.Integer({
                                      minimum: 1,
                                      maximum: 32767,
                                      description: 'System Id, SID',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                },
                              ),
                              {
                                maxItems: 2,
                                description:
                                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                              },
                            ),
                          ),
                          manufacturer: Type.Optional(
                            Type.String({
                              minLength: 2,
                              maxLength: 50,
                              description: 'Manufacturer of the device (hardware)',
                            }),
                          ),
                          model: Type.Optional(
                            Type.String({
                              minLength: 1,
                              maxLength: 50,
                              description: 'Model of the device (hardware)',
                            }),
                          ),
                          modules: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  firmwareVersion: Type.Optional(
                                    Type.String({
                                      minLength: 3,
                                      maxLength: 60,
                                      description: 'Installed firmware version',
                                    }),
                                  ),
                                  manufacturer: Type.Optional(
                                    Type.String({
                                      minLength: 2,
                                      maxLength: 50,
                                      description: 'Manufacturer name',
                                    }),
                                  ),
                                  model: Type.Optional(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 50,
                                      description: 'Model or chip name',
                                    }),
                                  ),
                                },
                                { description: 'Software information of an updateable chip.' },
                              ),
                              {
                                maxItems: 10,
                                description: 'Software information of all updateable chips.',
                              },
                            ),
                          ),
                          name: Type.Optional(
                            Type.String({
                              minLength: 3,
                              maxLength: 50,
                              description: 'Name of the client software accessing the HERE API',
                            }),
                          ),
                          platform: Type.Optional(
                            Type.String({
                              minLength: 3,
                              maxLength: 50,
                              description:
                                'Software platform information of the device, for example operating system name and version.',
                            }),
                          ),
                          version: Type.Optional(
                            Type.String({
                              minLength: 3,
                              maxLength: 60,
                              description:
                                'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                            }),
                          ),
                        },
                        {
                          description: 'Information about the client device.\n',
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
                        },
                      ),
                    ),
                    computed: Type.Optional(
                      Type.Object(
                        {
                          moving: Type.Optional(
                            Type.Boolean({
                              description:
                                'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            }),
                          ),
                          outlier: Type.Optional(
                            Type.Object(
                              {
                                correctedPosition: Type.Optional(
                                  Type.Object(
                                    {
                                      accuracy: Type.Number({
                                        minimum: 0,
                                        description:
                                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                      }),
                                      lat: Type.Number({
                                        minimum: -90,
                                        maximum: 90,
                                        description:
                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                      }),
                                      lng: Type.Number({
                                        minimum: -180,
                                        maximum: 180,
                                        description:
                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                      }),
                                      timestamp: Type.Optional(
                                        Type.Integer({
                                          minimum: 2,
                                          maximum: 4102448400000,
                                          description:
                                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'HERE Tracking estimate of more correct position.',
                                    },
                                  ),
                                ),
                                reason: Type.String({
                                  description:
                                    'Reason why position was considered to be an outlier.',
                                }),
                              },
                              {
                                description:
                                  'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'Values computed by HERE Tracking based on other data available.',
                        },
                      ),
                    ),
                    iccid: Type.Optional(
                      Type.String({
                        minLength: 18,
                        maxLength: 22,
                        description: 'SIM card integrated circuit card identifier (ICCID)',
                      }),
                    ),
                    imsi: Type.Optional(
                      Type.String({
                        pattern: '^[0-9]{1,15}$',
                        description: "The IMSI of the device's SIM card.\n",
                        examples: ['123456789012345'],
                      }),
                    ),
                    mode: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('unknown'),
                          Type.Literal('normal'),
                          Type.Literal('flight'),
                          Type.Literal('transport'),
                          Type.Literal('sleep'),
                        ],
                        {
                          description:
                            "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                        },
                      ),
                    ),
                    phoneNumber: Type.Optional(
                      Type.String({
                        pattern: '^\\+[1-9]\\d{1,14}$',
                        description:
                          'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                        examples: ['+491234567890'],
                      }),
                    ),
                    reportedSensorData: Type.Optional(
                      Type.Object(
                        {
                          accelerationG: Type.Optional(
                            Type.Number({
                              minimum: -100,
                              maximum: 100,
                              description: 'A g-force value of acceleration.',
                            }),
                          ),
                          batteryIsCharging: Type.Optional(
                            Type.Boolean({ description: 'True if device battery is charging.' }),
                          ),
                          batteryLevel: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 100,
                              description: 'A value of percentage battery level.',
                            }),
                          ),
                          deviceIsAttached: Type.Optional(
                            Type.Boolean({
                              description: 'True if device is attached to an object.',
                            }),
                          ),
                          deviceIsStationary: Type.Optional(
                            Type.Boolean({
                              description: "True if device hasn't detected movement.",
                            }),
                          ),
                          deviceIsTampered: Type.Optional(
                            Type.Boolean({ description: 'True if device is tampered.' }),
                          ),
                          pressureHpa: Type.Optional(
                            Type.Number({
                              minimum: 300,
                              maximum: 1500,
                              description: 'A value of pressure in hectopascal.',
                            }),
                          ),
                          relativeHumidity: Type.Optional(
                            Type.Number({
                              minimum: 0,
                              maximum: 100,
                              description: 'A value of relative humidity in percent.',
                            }),
                          ),
                          temperatureC: Type.Optional(
                            Type.Number({
                              minimum: -70,
                              maximum: 100,
                              description: 'A value of temperature in celcius.',
                            }),
                          ),
                          tiltDegree: Type.Optional(
                            Type.Number({ description: 'A value of tilt in degrees.' }),
                          ),
                        },
                        {
                          description:
                            'The last known device sensor data reported by the device.\n',
                        },
                      ),
                    ),
                    stateVersion: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description:
                          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                      }),
                    ),
                  },
                  {
                    description:
                      'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                  },
                ),
              ),
              timestamp: Type.Optional(
                Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                }),
              ),
              trackingDisabled: Type.Optional(
                Type.Array(
                  Type.Union([
                    Type.Literal('position'),
                    Type.Literal('sensors'),
                    Type.Literal('bt'),
                    Type.Literal('country'),
                    Type.Literal('gsm'),
                    Type.Literal('wcdma'),
                    Type.Literal('tdscdma'),
                    Type.Literal('lte'),
                    Type.Literal('cdma'),
                    Type.Literal('wlan'),
                    Type.Literal('gps'),
                    Type.Literal('accelerationG'),
                    Type.Literal('deviceIsAttached'),
                    Type.Literal('deviceIsStationary'),
                    Type.Literal('batteryIsCharging'),
                    Type.Literal('batteryLevel'),
                    Type.Literal('pressureHpa'),
                    Type.Literal('relativeHumidity'),
                    Type.Literal('deviceIsTampered'),
                    Type.Literal('temperatureC'),
                    Type.Literal('tiltDegree'),
                  ]),
                  {
                    description:
                      'Array containing the properties that were removed from the original device data as per disableTracking property in the device shadow. `position` refers to all positioning data and `sensors` to all reported sensor data.\n',
                  },
                ),
              ),
            },
            { description: 'A trace sample reported by the device.' },
          ),
        ),
      ),
    }),
  ],
  {
    ref: 'responseTraces',
    description:
      'The response body contains an array of traces, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no traces are found, an object with an empty data array is returned.\n\nTraces are sorted in descending order based on their timestamps.\n',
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
  },
)

export type ResponseTraces = Static<typeof ResponseTracesSchema>

export const ResponseTrackingIdSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        minLength: 8,
        description: 'Virtual device application ID, only present when the device is virtual',
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    trackingId: Type.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  },
  {
    ref: 'responseTrackingId',
    additionalProperties: false,
    examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }],
  },
)

export type ResponseTrackingId = Static<typeof ResponseTrackingIdSchema>

export const ResponseTransitionsSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object(
            {
              geofence: Type.Optional(
                Type.Union([
                  Type.Object({
                    definition: Type.Object(
                      {
                        center: Type.Object(
                          {
                            lat: Type.Number({
                              minimum: -90,
                              maximum: 90,
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                            lng: Type.Number({
                              minimum: -180,
                              maximum: 180,
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                          },
                          { description: 'The coordinates of the center point of the circle.' },
                        ),
                        floor: Type.Optional(
                          Type.Object(
                            {
                              id: Type.String({
                                minLength: 1,
                                maxLength: 100,
                                description: 'The building ID',
                              }),
                              level: Type.Optional(
                                Type.Number({
                                  minimum: -999,
                                  maximum: 999,
                                  description: 'The floor of the geofence in integer format',
                                }),
                              ),
                              name: Type.String({
                                minLength: 1,
                                maxLength: 255,
                                description: 'The building name',
                              }),
                            },
                            { description: 'The building associated with the geofence' },
                          ),
                        ),
                        radius: Type.Number({
                          minimum: 0,
                          description: 'The radius of the circle in meters.',
                        }),
                      },
                      { description: 'An object that defines the area of a circular geofence' },
                    ),
                    description: Type.Optional(
                      Type.String({
                        maxLength: 1000,
                        description:
                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        maxLength: 50,
                        description: 'A human-readable name of the geofence.',
                      }),
                    ),
                    type: Type.Literal('circle', { description: 'The geofence type.' }),
                  }),
                  Type.Object({
                    definition: Type.Object(
                      {
                        floor: Type.Optional(
                          Type.Object(
                            {
                              id: Type.String({
                                minLength: 1,
                                maxLength: 100,
                                description: 'The building ID',
                              }),
                              level: Type.Optional(
                                Type.Number({
                                  minimum: -999,
                                  maximum: 999,
                                  description: 'The floor of the geofence in integer format',
                                }),
                              ),
                              name: Type.String({
                                minLength: 1,
                                maxLength: 255,
                                description: 'The building name',
                              }),
                            },
                            { description: 'The building associated with the geofence' },
                          ),
                        ),
                        points: Type.Array(
                          Type.Object({
                            lat: Type.Number({
                              minimum: -90,
                              maximum: 90,
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                            lng: Type.Number({
                              minimum: -180,
                              maximum: 180,
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                          }),
                          {
                            minItems: 3,
                            maxItems: 10,
                            description:
                              'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                          },
                        ),
                      },
                      { description: 'An object that defines the area of a polygonal geofence.' },
                    ),
                    description: Type.Optional(
                      Type.String({
                        maxLength: 1000,
                        description:
                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        maxLength: 50,
                        description: 'A human-readable name of the geofence.',
                      }),
                    ),
                    type: Type.Literal('polygon', { description: 'The geofence type.' }),
                  }),
                  Type.Object({
                    definition: Type.Optional(
                      Type.Object(
                        {
                          floor: Type.Optional(
                            Type.Object(
                              {
                                id: Type.String({
                                  minLength: 1,
                                  maxLength: 100,
                                  description: 'The building ID',
                                }),
                                level: Type.Optional(
                                  Type.Number({
                                    minimum: -999,
                                    maximum: 999,
                                    description: 'The floor of the geofence in integer format',
                                  }),
                                ),
                                name: Type.String({
                                  minLength: 1,
                                  maxLength: 255,
                                  description: 'The building name',
                                }),
                              },
                              { description: 'The building associated with the geofence' },
                            ),
                          ),
                          location: Type.Optional(
                            Type.Object(
                              {
                                address: Type.Optional(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 255,
                                    description: 'Address',
                                  }),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 255,
                                    description: 'Country',
                                  }),
                                ),
                                position: Type.Optional(
                                  Type.Object(
                                    {
                                      lat: Type.Number({
                                        minimum: -90,
                                        maximum: 90,
                                        description:
                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                      }),
                                      lng: Type.Number({
                                        minimum: -180,
                                        maximum: 180,
                                        description:
                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                      }),
                                    },
                                    { description: 'Coordinates for visualization purposes' },
                                  ),
                                ),
                                room: Type.Optional(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 100,
                                    description: 'The room ID',
                                  }),
                                ),
                              },
                              { description: 'Details of the geofence location' },
                            ),
                          ),
                        },
                        { description: 'An object that defines the area of a POI geofence.' },
                      ),
                    ),
                    description: Type.Optional(
                      Type.String({
                        maxLength: 1000,
                        description:
                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        maxLength: 50,
                        description: 'A human-readable name of the geofence.',
                      }),
                    ),
                    type: Type.Literal('poi', { description: 'The geofence type.' }),
                  }),
                ]),
              ),
              geofenceId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
              inOut: Type.Union([
                Type.Literal('PING_OUTSIDE_FENCE'),
                Type.Literal('PING_IN_FENCE'),
              ]),
              notificationStatus: Type.Union([Type.Literal('SENT'), Type.Literal('NOT_SENT')]),
              timestamp: Type.Integer({
                minimum: 2,
                maximum: 4102448400000,
                description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
              trackingId: Type.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
            },
            {
              additionalProperties: false,
              description:
                '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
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
            },
          ),
        ),
      ),
    }),
  ],
  {
    ref: 'responseTransitions',
    description:
      'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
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
  },
)

export type ResponseTransitions = Static<typeof ResponseTransitionsSchema>

export const ResponseUpdateRuleSchema = Type.Intersect(
  [
    Type.Object({
      message: Type.Optional(
        Type.String({
          description: 'The message text is "updated" if the sensor rule update was successful.',
        }),
      ),
    }),
    Type.Object(
      {
        description: Type.Optional(Type.String()),
        id: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
        name: Type.Optional(Type.String()),
        range: Type.Optional(
          Type.Object({
            begin: Type.Number({ description: 'The lower threshold value.' }),
            end: Type.Number({ description: 'The upper threshold value.' }),
          }),
        ),
        threshold: Type.Optional(
          Type.Object({ value: Type.Number({ description: 'Threshold value' }) }),
        ),
        type: Type.Union(
          [
            Type.Literal('attach'),
            Type.Literal('battery'),
            Type.Literal('humidity'),
            Type.Literal('pressure'),
            Type.Literal('tamper'),
            Type.Literal('temperature'),
            Type.Literal('acceleration'),
          ],
          { description: 'The sensor type.' },
        ),
      },
      { description: 'Response body contains a single sensor rule object' },
    ),
  ],
  { ref: 'responseUpdateRule' },
)

export type ResponseUpdateRule = Static<typeof ResponseUpdateRuleSchema>

export const ResultObjectSchema = Type.Object(
  {
    connectorId: Type.Optional(
      Type.String({ minLength: 1, maxLength: 50, description: 'Identifier of the connector.' }),
    ),
    deviceId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'Device ID of a provisioned device',
      }),
    ),
    deviceSecret: Type.Optional(
      Type.String({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      }),
    ),
    errors: Type.Optional(
      Type.Array(
        Type.Object(
          {
            code: Type.Optional(Type.Integer({ description: 'Error code' })),
            details: Type.Optional(Type.String({ description: 'Error details' })),
            message: Type.Optional(Type.String({ description: 'Error description' })),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    externalDeviceId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'Identifier of the device on the external cloud.',
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'The name of the device. Must be unique within a project.',
      }),
    ),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    ),
  },
  { ref: 'resultObject', additionalProperties: false },
)

export type ResultObject = Static<typeof ResultObjectSchema>

export const RuleSchema = Type.Union(
  [
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Rule description' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
        threshold: Type.Object(
          {
            durationS: Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: 'Duration in seconds',
            }),
          },
          {
            additionalProperties: false,
            description:
              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
          },
        ),
        type: Type.Literal('utilization', { description: 'The rule type' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Rule description' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
        threshold: Type.Object(
          {
            durationS: Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: 'Duration in seconds',
            }),
          },
          {
            additionalProperties: false,
            description:
              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
          },
        ),
        type: Type.Literal('detention', { description: 'The rule type' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Rule description' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
        threshold: Type.Object(
          {
            durationS: Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: 'Duration in seconds',
            }),
          },
          {
            additionalProperties: false,
            description:
              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
          },
        ),
        type: Type.Literal('dwelling', { description: 'The rule type' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Rule description' }),
        ),
        geofenceId: Type.String({ format: 'uuid', description: 'Geofence ID' }),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
        threshold: Type.Object(
          {
            maxVolume: Type.Optional(
              Type.Integer({ minimum: 0, description: 'A maximum volume of stock' }),
            ),
            minVolume: Type.Optional(
              Type.Integer({ minimum: 0, description: 'A minimum volume of stock' }),
            ),
          },
          { additionalProperties: false },
        ),
        type: Type.Literal('stock', { description: 'The rule type' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Rule description' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
        type: Type.Literal('online', { description: 'The rule type' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Rule description' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
        threshold: Type.Object(
          {
            after: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              }),
            ),
            before: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        type: Type.Literal('shipmentSchedule', { description: 'The rule type' }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'rule' },
)

export type Rule = Static<typeof RuleSchema>

export const RuleIdSchema = Type.String({
  ref: 'ruleId',
  format: 'uuid',
  description: 'Must be a valid UUIDv4.\n',
})

export type RuleId = Static<typeof RuleIdSchema>

export const RuleIdsSchema = Type.Array(
  Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  {
    ref: 'ruleIds',
    maxItems: 10,
    description: 'Array of `ruleId`s to associate with the shipment',
  },
)

export type RuleIds = Static<typeof RuleIdsSchema>

export const RulesSchema = Type.Array(
  Type.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }),
  {
    ref: 'rules',
    maxItems: 10,
    description: 'Rule or sensor rule IDs to be associated with the device',
  },
)

export type Rules = Static<typeof RulesSchema>

export const SampleMsSchema = Type.Number({
  ref: 'sampleMs',
  minimum: 0,
  description: 'The rate at which to sample signals in milliseconds',
})

export type SampleMs = Static<typeof SampleMsSchema>

export const ScanSchema = Type.Object(
  {
    bt: Type.Optional(
      Type.Array(
        Type.Object(
          {
            eddystoneId: Type.Optional(
              Type.String({
                minLength: 24,
                maxLength: 24,
                description:
                  'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
              }),
            ),
            iBeaconId: Type.Optional(
              Type.String({
                minLength: 28,
                maxLength: 28,
                description:
                  'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
              }),
            ),
            mac: Type.Optional(
              Type.String({
                pattern:
                  '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                description:
                  'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
              }),
            ),
            rss: Type.Integer({
              minimum: -128,
              maximum: 0,
              description: 'Received signal strength (dBm) at the terminal',
            }),
            timestamp: Type.Optional(
              Type.String({ format: 'date-time', description: 'Time of the measurement (UTC)' }),
            ),
          },
          {
            description:
              'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
          },
        ),
        { maxItems: 128, description: 'Bluetooth access points' },
      ),
    ),
    cdma: Type.Optional(
      Type.Array(
        Type.Object(
          {
            baselat: Type.Optional(
              Type.Number({
                minimum: -90,
                maximum: 90,
                description: 'Base station latitude (Optional)',
              }),
            ),
            baselng: Type.Optional(
              Type.Number({
                minimum: -180,
                maximum: 180,
                description: 'Base station longitude (Optional)',
              }),
            ),
            bsid: Type.Integer({ minimum: 0, maximum: 65535, description: 'Base Station ID, BID' }),
            channel: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 2047,
                description:
                  'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
              }),
            ),
            nid: Type.Integer({ minimum: 0, maximum: 65535, description: 'Network Id, NID' }),
            nmr: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    bsid: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 65535,
                        description: 'Base Station ID (Optional)',
                      }),
                    ),
                    channel: Type.Integer({
                      minimum: 0,
                      maximum: 2047,
                      description: 'CDMA channel frequency',
                    }),
                    frequency: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 2047,
                        description: "Deprecated. Use 'channel' instead.",
                      }),
                    ),
                    pilotpower: Type.Optional(
                      Type.Integer({
                        minimum: -142,
                        maximum: -49,
                        description:
                          'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                      }),
                    ),
                    pnoffset: Type.Integer({
                      minimum: 0,
                      maximum: 511,
                      description: 'Pseudonoise offset',
                    }),
                  },
                  { description: 'CDMA Network measurement' },
                ),
                { maxItems: 32, description: 'CDMA Network measurements (Optional)' },
              ),
            ),
            pilotpower: Type.Optional(
              Type.Integer({
                minimum: -142,
                maximum: -49,
                description:
                  'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
              }),
            ),
            pnoffset: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 511,
                description:
                  'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
              }),
            ),
            rz: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 4095,
                description: 'Registration zone (Optional)',
              }),
            ),
            sid: Type.Integer({ minimum: 1, maximum: 32767, description: 'System Id, SID' }),
            timestamp: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Time of the cell measurement (UTC) (Optional)',
              }),
            ),
          },
          { description: 'CDMA measurement' },
        ),
        { maxItems: 16, description: 'CDMA cells' },
      ),
    ),
    country: Type.Optional(
      Type.Object(
        { mcc: Type.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }) },
        {
          description:
            'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
        },
      ),
    ),
    gps: Type.Optional(
      Type.Object(
        {
          accuracy: Type.Number({
            minimum: 0,
            description:
              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
          }),
          alt: Type.Optional(
            Type.Number({
              description:
                'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
            }),
          ),
          altaccuracy: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
            }),
          ),
          heading: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 359,
              description:
                'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
            }),
          ),
          lat: Type.Number({
            minimum: -90,
            maximum: 90,
            description:
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          }),
          lng: Type.Number({
            minimum: -180,
            maximum: 180,
            description:
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          }),
          satellitecount: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 50,
              description:
                "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
            }),
          ),
          speed: Type.Optional(
            Type.Integer({
              minimum: 0,
              description:
                'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
            }),
          ),
          timestamp: Type.Optional(
            Type.Integer({
              minimum: 2,
              maximum: 4102448400000,
              description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
            }),
          ),
        },
        {
          description:
            "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
        },
      ),
    ),
    gsm: Type.Optional(
      Type.Array(
        Type.Object(
          {
            bcch: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 1023,
                description:
                  'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
              }),
            ),
            bsic: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 63,
                description:
                  'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
              }),
            ),
            cid: Type.Integer({
              minimum: 0,
              maximum: 65535,
              description:
                'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
            }),
            lac: Type.Integer({ minimum: 1, maximum: 65535, description: 'Location Area Code' }),
            mcc: Type.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
            mnc: Type.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
            nmr: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    bcch: Type.Integer({
                      minimum: 0,
                      maximum: 1023,
                      description:
                        'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                    }),
                    bsic: Type.Integer({
                      minimum: 0,
                      maximum: 63,
                      description: 'Base Station Identity Code (for instance, color code)',
                    }),
                    cid: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 65535,
                        description: 'Cell Identifier (Optional)',
                      }),
                    ),
                    lac: Type.Optional(
                      Type.Integer({
                        minimum: 1,
                        maximum: 65535,
                        description: 'Location Area Code (Optional)',
                      }),
                    ),
                    rxlevel: Type.Optional(
                      Type.Integer({
                        minimum: -110,
                        maximum: -25,
                        description:
                          'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                      }),
                    ),
                  },
                  { description: 'GSM Network measurement' },
                ),
                { maxItems: 16, description: 'Network measurements (Optional)' },
              ),
            ),
            rxlevel: Type.Optional(
              Type.Integer({
                minimum: -110,
                maximum: -25,
                description:
                  'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
              }),
            ),
            ta: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 63,
                description:
                  'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
              }),
            ),
            timestamp: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Time of the cell measurement (UTC) (Optional)',
              }),
            ),
          },
          { description: 'GSM measurement' },
        ),
        { maxItems: 16, description: 'GSM cells (GERAN)' },
      ),
    ),
    lte: Type.Optional(
      Type.Array(
        Type.Object(
          {
            cid: Type.Integer({
              minimum: 0,
              maximum: 268435455,
              description:
                'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
            }),
            earfcn: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 65535,
                description:
                  'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
              }),
            ),
            mcc: Type.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
            mnc: Type.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
            nmr: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    cid: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 268435455,
                        description: 'E-UTRA Cell Identifier (Optional)',
                      }),
                    ),
                    earfcn: Type.Integer({
                      minimum: 0,
                      maximum: 65535,
                      description: 'Evolved Absolute Radio Frequency Channel',
                    }),
                    pci: Type.Integer({
                      minimum: 0,
                      maximum: 503,
                      description: 'Physical Cell Identity',
                    }),
                    rsrp: Type.Optional(
                      Type.Integer({
                        minimum: -140,
                        maximum: -44,
                        description:
                          'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                      }),
                    ),
                    rsrq: Type.Optional(
                      Type.Number({
                        minimum: -19.5,
                        maximum: -3,
                        description:
                          'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                      }),
                    ),
                  },
                  { description: 'LTE Network measurement' },
                ),
                { maxItems: 16, description: 'Network measurements (Optional)' },
              ),
            ),
            pci: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 503,
                description:
                  'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
              }),
            ),
            rsrp: Type.Optional(
              Type.Integer({
                minimum: -140,
                maximum: -44,
                description:
                  'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
              }),
            ),
            rsrq: Type.Optional(
              Type.Number({
                minimum: -19.5,
                maximum: -3,
                description:
                  'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
              }),
            ),
            ta: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 1282,
                description:
                  'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
              }),
            ),
            tac: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 65535,
                description: 'Tracking Area Code (Optional)',
              }),
            ),
            timestamp: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Time of the cell measurement (UTC) (Optional)',
              }),
            ),
          },
          { description: 'LTE measurement' },
        ),
        { maxItems: 16, description: 'LTE cells (E-UTRA, 4G)' },
      ),
    ),
    tdscdma: Type.Optional(
      Type.Array(
        Type.Object(
          {
            cellparams: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 127,
                description:
                  'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
              }),
            ),
            cid: Type.Integer({
              minimum: 0,
              maximum: 268435455,
              description:
                'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
            }),
            lac: Type.Optional(
              Type.Integer({
                minimum: 1,
                maximum: 65535,
                description: 'Location Area Code (Optional)',
              }),
            ),
            mcc: Type.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
            mnc: Type.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
            nmr: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    cellparams: Type.Integer({
                      minimum: 0,
                      maximum: 127,
                      description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                    }),
                    cid: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 268435455,
                        description: 'Cell Identifier (uc-id) (Optional)',
                      }),
                    ),
                    pathloss: Type.Optional(
                      Type.Integer({
                        minimum: 46,
                        maximum: 158,
                        description:
                          'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                      }),
                    ),
                    rscp: Type.Optional(
                      Type.Integer({
                        minimum: -120,
                        maximum: -25,
                        description:
                          'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                      }),
                    ),
                    uarfcn: Type.Integer({
                      minimum: 0,
                      maximum: 16383,
                      description: 'Carrier frequency of a UTRA-TDD Serving Cell',
                    }),
                  },
                  { description: 'TD-SCDMA Network measurement' },
                ),
                {
                  maxItems: 256,
                  description:
                    'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                },
              ),
            ),
            pathloss: Type.Optional(
              Type.Integer({
                minimum: 46,
                maximum: 158,
                description:
                  'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
              }),
            ),
            rscp: Type.Optional(
              Type.Integer({
                minimum: -120,
                maximum: -25,
                description:
                  'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
              }),
            ),
            ta: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 1530,
                description:
                  'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
              }),
            ),
            timestamp: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Time of the cell measurement (UTC) (Optional)',
              }),
            ),
            uarfcn: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 16383,
                description:
                  'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
              }),
            ),
          },
          { description: 'TD-SCDMA measurement' },
        ),
        { maxItems: 16, description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' },
      ),
    ),
    wcdma: Type.Optional(
      Type.Array(
        Type.Object(
          {
            cid: Type.Integer({
              minimum: 0,
              maximum: 268435455,
              description:
                'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
            }),
            lac: Type.Optional(
              Type.Integer({
                minimum: 1,
                maximum: 65535,
                description: 'Location Area Code (Optional)',
              }),
            ),
            mcc: Type.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
            mnc: Type.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
            nmr: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    cid: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 268435455,
                        description: 'UTRAN Cell Identifier (uc-id) (Optional)',
                      }),
                    ),
                    pathloss: Type.Optional(
                      Type.Integer({
                        minimum: 46,
                        maximum: 158,
                        description: 'UTRAN path loss (dB) (Optional).',
                      }),
                    ),
                    psc: Type.Integer({
                      minimum: 0,
                      maximum: 511,
                      description:
                        'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                    }),
                    rscp: Type.Optional(
                      Type.Integer({
                        minimum: -120,
                        maximum: -25,
                        description:
                          'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                      }),
                    ),
                    uarfcndl: Type.Integer({
                      minimum: 0,
                      maximum: 16383,
                      description: 'Downlink frequency of a UTRA-FDD Serving Cell',
                    }),
                  },
                  { description: 'WCDMA Network measurement' },
                ),
                {
                  maxItems: 256,
                  description:
                    'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                },
              ),
            ),
            pathloss: Type.Optional(
              Type.Integer({
                minimum: 46,
                maximum: 158,
                description: 'UTRAN path loss (dB) (Optional).',
              }),
            ),
            psc: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 511,
                description:
                  'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
              }),
            ),
            rscp: Type.Optional(
              Type.Integer({
                minimum: -120,
                maximum: -25,
                description:
                  'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
              }),
            ),
            timestamp: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Time of the cell measurement (UTC) (Optional)',
              }),
            ),
            uarfcndl: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 16383,
                description:
                  'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
              }),
            ),
          },
          { description: 'WCDMA measurement' },
        ),
        { maxItems: 16, description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' },
      ),
    ),
    wlan: Type.Optional(
      Type.Array(
        Type.Object(
          {
            band: Type.Optional(
              Type.Union([Type.Literal(2.4), Type.Literal(3.65), Type.Literal(5)], {
                description:
                  'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
              }),
            ),
            mac: Type.String({
              pattern:
                '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
              description:
                "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
            }),
            powrx: Type.Optional(
              Type.Integer({
                minimum: -128,
                maximum: 0,
                description: 'Received signal level (dBm) at the terminal (Optional)',
              }),
            ),
            timestamp: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Time of the wlan measurement (UTC) (Optional)',
              }),
            ),
          },
          { description: 'WLAN measurement' },
        ),
        { maxItems: 128, description: 'WLAN access points' },
      ),
    ),
  },
  {
    ref: 'scan',
    description: 'Radio measurements used for positioning or radio map contribution.\n',
  },
)

export type Scan = Static<typeof ScanSchema>

export const SegmentDescriptionSchema = Type.String({
  ref: 'segmentDescription',
  maxLength: 1000,
  description: 'Description of the segment',
})

export type SegmentDescription = Static<typeof SegmentDescriptionSchema>

export const SegmentNameSchema = Type.String({
  ref: 'segmentName',
  maxLength: 50,
  description: 'Name of the segment',
})

export type SegmentName = Static<typeof SegmentNameSchema>

export const SegmentStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('ongoing'),
    Type.Literal('completed'),
    Type.Literal('cancelled'),
  ],
  { ref: 'segmentStatus', description: 'Status of the segment' },
)

export type SegmentStatus = Static<typeof SegmentStatusSchema>

export const SegmentsWithShipmentIdSchema = Type.Object(
  {
    calculatedEta: Type.Optional(
      Type.String({ format: 'date-time', description: 'Calculated  ETA for the segment' }),
    ),
    calculatedEtd: Type.Optional(
      Type.String({ format: 'date-time', description: 'Calculated ETD for the segment' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when this segment created',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: Type.Optional(
      Type.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Destination location of this segment',
      }),
    ),
    endedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when this segment ended',
      }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
    origin: Type.Optional(
      Type.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Origin location of this segment',
      }),
    ),
    providedEta: Type.Optional(
      Type.String({ format: 'date-time', description: 'User provided ETA for the segment' }),
    ),
    providedEtd: Type.Optional(
      Type.String({ format: 'date-time', description: 'User provided ETD for the segment' }),
    ),
    segmentId: Type.Optional(
      Type.String({
        pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Segment ID',
      }),
    ),
    shipmentId: Type.Optional(
      Type.String({
        pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment ID',
      }),
    ),
    startedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp indicating when this segment started',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('ongoing'),
          Type.Literal('completed'),
          Type.Literal('cancelled'),
        ],
        { description: 'Status of the segment' },
      ),
    ),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      }),
    ),
    transportMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('car'),
          Type.Literal('truck'),
          Type.Literal('sea'),
          Type.Literal('air'),
          Type.Literal('undefined'),
        ],
        { description: 'Transport mode of the segment' },
      ),
    ),
  },
  { ref: 'segmentsWithShipmentId', description: 'Segment details with shipmentId' },
)

export type SegmentsWithShipmentId = Static<typeof SegmentsWithShipmentIdSchema>

export const SendMsSchema = Type.Number({
  ref: 'sendMs',
  minimum: 0,
  description: 'The rate at which to send sample results in milliseconds',
})

export type SendMs = Static<typeof SendMsSchema>

export const SensorRuleSchema = Type.Union(
  [
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: Type.Object(
          {
            begin: Type.Number({
              minimum: 0,
              maximum: 100,
              description: 'A minimum battery sensor alarm threshold value. Must be less than end.',
            }),
            end: Type.Number({
              minimum: 0,
              maximum: 100,
              description:
                'A maximum battery sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: Type.Literal('battery', { description: 'The sensor type.' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: Type.Object(
          {
            begin: Type.Number({
              minimum: 0,
              maximum: 100,
              description:
                'A minimum humidity sensor alarm threshold value. Must be less than end.',
            }),
            end: Type.Number({
              minimum: 0,
              maximum: 100,
              description:
                'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: Type.Literal('humidity', { description: 'The sensor type.' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: Type.Object(
          {
            begin: Type.Number({
              minimum: 300,
              maximum: 1500,
              description:
                'A minimum pressure sensor alarm threshold value. Must be less than end.',
            }),
            end: Type.Number({
              minimum: 300,
              maximum: 1500,
              description:
                'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: Type.Literal('pressure', { description: 'The sensor type.' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: Type.Object(
          {
            begin: Type.Number({
              minimum: -70,
              maximum: 100,
              description:
                'A minimum temperature sensor alarm threshold value. Must be less than end.',
            }),
            end: Type.Number({
              minimum: -70,
              maximum: 100,
              description:
                'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: Type.Literal('temperature', { description: 'The sensor type.' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
        type: Type.Union([Type.Literal('attach'), Type.Literal('tamper')], {
          description: 'The sensor type.',
        }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.Optional(
          Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
        threshold: Type.Object(
          {
            value: Type.Number({
              minimum: 2,
              maximum: 100,
              description: 'An acceleration sensor alarm threshold value.',
            }),
          },
          { additionalProperties: false },
        ),
        type: Type.Literal('acceleration', { description: 'The sensor type.' }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'sensorRule' },
)

export type SensorRule = Static<typeof SensorRuleSchema>

export const SensorRuleIdSchema = Type.String({
  ref: 'sensorRuleId',
  format: 'uuid',
  description: 'Must be a valid UUIDv4.\n',
})

export type SensorRuleId = Static<typeof SensorRuleIdSchema>

export const SensorThresholdRangeSchema = Type.Object(
  {
    begin: Type.Number({ description: 'The lower threshold value.' }),
    end: Type.Number({ description: 'The upper threshold value.' }),
  },
  { ref: 'sensorThresholdRange' },
)

export type SensorThresholdRange = Static<typeof SensorThresholdRangeSchema>

export const SensorThresholdValueSchema = Type.Object(
  { value: Type.Number({ description: 'Threshold value' }) },
  { ref: 'sensorThresholdValue' },
)

export type SensorThresholdValue = Static<typeof SensorThresholdValueSchema>

export const SensorTypeSchema = Type.Union(
  [
    Type.Literal('attach'),
    Type.Literal('battery'),
    Type.Literal('humidity'),
    Type.Literal('pressure'),
    Type.Literal('tamper'),
    Type.Literal('temperature'),
    Type.Literal('acceleration'),
  ],
  { ref: 'sensorType', description: 'The sensor type.' },
)

export type SensorType = Static<typeof SensorTypeSchema>

export const ShadowStateResponseSchema = Type.Union(
  [
    Type.Object(
      {
        payload: Type.Optional(
          Type.Object(
            {},
            { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
          ),
        ),
        system: Type.Optional(
          Type.Object(
            {
              detectOutliers: Type.Optional(
                Type.Boolean({
                  description: 'A boolean value that sets outlier detection on or off',
                }),
              ),
              disableTracking: Type.Optional(
                Type.Object(
                  {
                    periods: Type.Optional(
                      Type.Array(
                        Type.Object({
                          begin: Type.Optional(
                            Type.Integer({
                              minimum: 2,
                              maximum: 4102448400000,
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                            }),
                          ),
                          end: Type.Optional(
                            Type.Integer({
                              minimum: 2,
                              maximum: 4102448400000,
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                            }),
                          ),
                        }),
                        {
                          minItems: 0,
                          maxItems: 1,
                          description:
                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                        },
                      ),
                    ),
                    position: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('all', {
                            description:
                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                          }),
                          Type.Array(
                            Type.Union(
                              [
                                Type.Literal('bt'),
                                Type.Literal('country'),
                                Type.Literal('gsm'),
                                Type.Literal('wcdma'),
                                Type.Literal('tdscdma'),
                                Type.Literal('lte'),
                                Type.Literal('cdma'),
                                Type.Literal('wlan'),
                                Type.Literal('gps'),
                              ],
                              {
                                description:
                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                              },
                            ),
                            { minItems: 1 },
                          ),
                          Type.Literal('', {
                            description:
                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                          }),
                        ],
                        { description: 'Define position methods to be disabled' },
                      ),
                    ),
                    sensors: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('all', {
                            description:
                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                          }),
                          Type.Array(
                            Type.Union(
                              [
                                Type.Literal('accelerationG'),
                                Type.Literal('deviceIsAttached'),
                                Type.Literal('deviceIsStationary'),
                                Type.Literal('batteryIsCharging'),
                                Type.Literal('batteryLevel'),
                                Type.Literal('pressureHpa'),
                                Type.Literal('relativeHumidity'),
                                Type.Literal('deviceIsTampered'),
                                Type.Literal('temperatureC'),
                                Type.Literal('tiltDegree'),
                              ],
                              {
                                description:
                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                              },
                            ),
                            { minItems: 1 },
                          ),
                          Type.Literal('', {
                            description:
                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                          }),
                        ],
                        { description: 'Define sensors to be disabled' },
                      ),
                    ),
                  },
                  {
                    description:
                      'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                  },
                ),
              ),
              lastModifiedGeofenceTimestamp: Type.Integer({
                minimum: 0,
                maximum: 4102448400000,
                description:
                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
              }),
              rate: Type.Optional(
                Type.Object(
                  {
                    distanceM: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description:
                          'Send an update if the device has moved farther than the specified distance in meters',
                      }),
                    ),
                    sampleMs: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description: 'The rate at which to sample signals in milliseconds',
                      }),
                    ),
                    sendMs: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description: 'The rate at which to send sample results in milliseconds',
                      }),
                    ),
                  },
                  {
                    description:
                      'This can be used to specify the rates at which the device performs certain tasks.',
                  },
                ),
              ),
              sensorAlarmConfig: Type.Optional(
                Type.Object(
                  {
                    alertAccelerationGMax: Type.Optional(
                      Type.Number({
                        description: 'An upper threshold value for acceleration in g-forces.',
                      }),
                    ),
                    alertAccelerationGMin: Type.Optional(
                      Type.Number({
                        description: 'A lower threshold value for acceleration in g-forces.',
                      }),
                    ),
                    alertBatteryLevelPMax: Type.Optional(
                      Type.Number({
                        description: 'An upper threshold value for battery level percentage.',
                      }),
                    ),
                    alertBatteryLevelPMin: Type.Optional(
                      Type.Number({
                        description: 'A lower threshold value for battery level percentage.',
                      }),
                    ),
                    alertPressureHpaMax: Type.Optional(
                      Type.Number({
                        description: 'An upper threshold value for pressure in hectopascals.',
                      }),
                    ),
                    alertPressureHpaMin: Type.Optional(
                      Type.Number({
                        description: 'A lower threshold value for pressure in hectopascals.',
                      }),
                    ),
                    alertRelativeHumidityMax: Type.Optional(
                      Type.Number({
                        description: 'An upper threshold value for relative humidity percentage.',
                      }),
                    ),
                    alertRelativeHumidityMin: Type.Optional(
                      Type.Number({
                        description: 'A lower threshold value for relative humidity percentage.',
                      }),
                    ),
                    alertTemperatureCMax: Type.Optional(
                      Type.Number({
                        description: 'An upper threshold value for temperature in degrees Celsius.',
                      }),
                    ),
                    alertTemperatureCMin: Type.Optional(
                      Type.Number({
                        description: 'A lower threshold value for temperature in degrees Celsius.',
                      }),
                    ),
                    alertTiltDegreeMax: Type.Optional(
                      Type.Number({ description: 'An upper threshold value for tilt in degrees.' }),
                    ),
                    alertTiltDegreeMin: Type.Optional(
                      Type.Number({ description: 'A lower threshold value for tilt in degrees.' }),
                    ),
                    isAttachAlertEnabled: Type.Optional(
                      Type.Boolean({
                        description: 'True if attach sensor alert in device is enabled.',
                        default: false,
                      }),
                    ),
                    isTamperAlertEnabled: Type.Optional(
                      Type.Boolean({
                        description: 'True if tamper sensor alert in device is enabled.',
                        default: false,
                      }),
                    ),
                  },
                  { description: 'The device sensors alarm configuration.\n' },
                ),
              ),
              sensorLoggingConfigurations: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      samplingFrequency: Type.Optional(
                        Type.Number({
                          minimum: 1,
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        }),
                      ),
                      type: Type.Union(
                        [
                          Type.Literal('acceleration'),
                          Type.Literal('pressure'),
                          Type.Literal('temperature'),
                          Type.Literal('humidity'),
                          Type.Literal('gnss'),
                        ],
                        { description: 'Type of single sensor logging configuration' },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  {
                    minItems: 0,
                    maxItems: 5,
                    description: 'An array of objects that holds sensor logging configurations',
                  },
                ),
              ),
              sensorLoggingEnabled: Type.Optional(
                Type.Boolean({ description: 'Flag that sets sensor logging on or off' }),
              ),
              stateVersion: Type.Integer({
                minimum: 0,
                description:
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              }),
              syncGeofences: Type.Optional(
                Type.Boolean({
                  description: 'A boolean value that sets efficient geofencing on or off',
                }),
              ),
              wlanConfigurations: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      password: Type.Optional(
                        Type.String({
                          minLength: 8,
                          maxLength: 63,
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        }),
                      ),
                      securityMode: Type.Union([Type.Literal('none'), Type.Literal('wpa2psk')], {
                        description: 'Selected security mode',
                      }),
                      ssid: Type.String({
                        minLength: 1,
                        maxLength: 32,
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                      ssidIsHidden: Type.Optional(
                        Type.Boolean({ description: 'Flag that informs if SSID is hidden' }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  {
                    minItems: 0,
                    maxItems: 10,
                    description: 'An array of objects that holds wlan configurations',
                  },
                ),
              ),
              wlanConnectivityEnabled: Type.Optional(
                Type.Boolean({
                  description: 'A boolean value that sets wlan connectivity on or off',
                }),
              ),
            },
            { description: 'Contains device configuration settings.\n' },
          ),
        ),
        timestamp: Type.Optional(
          Type.Integer({
            minimum: 2,
            maximum: 4102448400000,
            description:
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
          }),
        ),
      },
      { description: 'The desired shadow of the device.\n' },
    ),
    Type.Object(
      {
        payload: Type.Optional(
          Type.Object(
            {},
            { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
          ),
        ),
        position: Type.Optional(
          Type.Object(
            {
              accuracy: Type.Number({
                minimum: 0,
                description:
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
              }),
              alt: Type.Optional(
                Type.Number({
                  description:
                    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                }),
              ),
              altaccuracy: Type.Optional(
                Type.Number({
                  minimum: 0,
                  description:
                    "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                }),
              ),
              confidence: Type.Optional(
                Type.Integer({
                  minimum: 50,
                  maximum: 95,
                  description:
                    'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                }),
              ),
              floor: Type.Optional(
                Type.Object(
                  {
                    id: Type.String({ description: 'The building id' }),
                    level: Type.Number({
                      minimum: -999,
                      maximum: 999,
                      description: 'The floor in the building in integer format',
                    }),
                    name: Type.String({ description: 'The building name' }),
                  },
                  { description: 'The building where the measurements were taken' },
                ),
              ),
              heading: Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 359,
                  description:
                    'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                }),
              ),
              lat: Type.Number({
                minimum: -90,
                maximum: 90,
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
              lng: Type.Number({
                minimum: -180,
                maximum: 180,
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
              satellitecount: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 50,
                  description:
                    "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                }),
              ),
              speed: Type.Optional(
                Type.Integer({
                  minimum: 0,
                  description:
                    'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                }),
              ),
              timestamp: Type.Optional(
                Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Timestamp of the position',
                }),
              ),
              type: Type.Optional(
                Type.String({
                  description:
                    "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                }),
              ),
              wlancount: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 254,
                  description:
                    "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                }),
              ),
            },
            { description: 'The device location' },
          ),
        ),
        system: Type.Optional(
          Type.Object(
            {
              client: Type.Optional(
                Type.Object(
                  {
                    accelerometerSensorRange: Type.Optional(
                      Type.Array(Type.Integer({ minimum: -1000, maximum: 1000 }), {
                        maxItems: 5,
                        description:
                          'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                      }),
                    ),
                    diagnosticscode: Type.Optional(
                      Type.Number({ description: 'Device diagnostics code.' }),
                    ),
                    diskquota: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description: 'Available disk quota in kilobytes.',
                      }),
                    ),
                    firmware: Type.Optional(
                      Type.String({
                        minLength: 1,
                        maxLength: 150,
                        description: 'Device firmware version information',
                      }),
                    ),
                    hasAccelerometerSensor: Type.Optional(
                      Type.Boolean({
                        description: 'True if a device has a sensor to measure acceleration.',
                      }),
                    ),
                    hasAttachSensor: Type.Optional(
                      Type.Boolean({
                        description:
                          'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                      }),
                    ),
                    hasHumiditySensor: Type.Optional(
                      Type.Boolean({
                        description: 'True if a device has a sensor to measure humidity.',
                      }),
                    ),
                    hasNoBattery: Type.Optional(
                      Type.Boolean({ description: 'False if a device has a battery.' }),
                    ),
                    hasPressureSensor: Type.Optional(
                      Type.Boolean({
                        description: 'True if a device has a sensor to measure pressure.',
                      }),
                    ),
                    hasTamperSensor: Type.Optional(
                      Type.Boolean({
                        description:
                          'True if a device has a sensor to detect if device is disassembled.',
                      }),
                    ),
                    hasTemperatureSensor: Type.Optional(
                      Type.Boolean({
                        description: 'True if a device has a sensor to measure temperature.',
                      }),
                    ),
                    homenetwork: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            mcc: Type.Optional(
                              Type.Integer({
                                minimum: 200,
                                maximum: 999,
                                description: 'Mobile Country Code',
                              }),
                            ),
                            mnc: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 999,
                                description: 'Mobile Network Code',
                              }),
                            ),
                            nid: Type.Optional(
                              Type.Integer({
                                minimum: 0,
                                maximum: 65535,
                                description: 'Network Id, NID',
                              }),
                            ),
                            sid: Type.Optional(
                              Type.Integer({
                                minimum: 1,
                                maximum: 32767,
                                description: 'System Id, SID',
                              }),
                            ),
                          },
                          {
                            description:
                              'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                          },
                        ),
                        {
                          maxItems: 2,
                          description:
                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                        },
                      ),
                    ),
                    manufacturer: Type.Optional(
                      Type.String({
                        minLength: 2,
                        maxLength: 50,
                        description: 'Manufacturer of the device (hardware)',
                      }),
                    ),
                    model: Type.Optional(
                      Type.String({
                        minLength: 1,
                        maxLength: 50,
                        description: 'Model of the device (hardware)',
                      }),
                    ),
                    modules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            firmwareVersion: Type.Optional(
                              Type.String({
                                minLength: 3,
                                maxLength: 60,
                                description: 'Installed firmware version',
                              }),
                            ),
                            manufacturer: Type.Optional(
                              Type.String({
                                minLength: 2,
                                maxLength: 50,
                                description: 'Manufacturer name',
                              }),
                            ),
                            model: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description: 'Model or chip name',
                              }),
                            ),
                          },
                          { description: 'Software information of an updateable chip.' },
                        ),
                        {
                          maxItems: 10,
                          description: 'Software information of all updateable chips.',
                        },
                      ),
                    ),
                    name: Type.Optional(
                      Type.String({
                        minLength: 3,
                        maxLength: 50,
                        description: 'Name of the client software accessing the HERE API',
                      }),
                    ),
                    platform: Type.Optional(
                      Type.String({
                        minLength: 3,
                        maxLength: 50,
                        description:
                          'Software platform information of the device, for example operating system name and version.',
                      }),
                    ),
                    version: Type.Optional(
                      Type.String({
                        minLength: 3,
                        maxLength: 60,
                        description:
                          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                      }),
                    ),
                  },
                  {
                    description: 'Information about the client device.\n',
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
                  },
                ),
              ),
              computed: Type.Optional(
                Type.Object(
                  {
                    lastMovedTimestamp: Type.Optional(
                      Type.Integer({
                        description:
                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                      }),
                    ),
                    moving: Type.Optional(
                      Type.Boolean({
                        description:
                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                      }),
                    ),
                    online: Type.Optional(
                      Type.Boolean({
                        description:
                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                      }),
                    ),
                    outlier: Type.Optional(
                      Type.Object(
                        {
                          correctedPosition: Type.Optional(
                            Type.Object(
                              {
                                accuracy: Type.Number({
                                  minimum: 0,
                                  description:
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                }),
                                lat: Type.Number({
                                  minimum: -90,
                                  maximum: 90,
                                  description:
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                }),
                                lng: Type.Number({
                                  minimum: -180,
                                  maximum: 180,
                                  description:
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                }),
                                timestamp: Type.Optional(
                                  Type.Integer({
                                    minimum: 2,
                                    maximum: 4102448400000,
                                    description:
                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                  }),
                                ),
                              },
                              { description: 'HERE Tracking estimate of more correct position.' },
                            ),
                          ),
                          reason: Type.String({
                            description: 'Reason why position was considered to be an outlier.',
                          }),
                        },
                        {
                          description:
                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        },
                      ),
                    ),
                  },
                  {
                    description: 'Values computed by HERE Tracking based on other data available.',
                  },
                ),
              ),
              iccid: Type.Optional(
                Type.String({
                  minLength: 18,
                  maxLength: 22,
                  description: 'SIM card integrated circuit card identifier (ICCID)',
                }),
              ),
              imsi: Type.Optional(
                Type.String({
                  pattern: '^[0-9]{1,15}$',
                  description: "The IMSI of the device's SIM card.\n",
                  examples: ['123456789012345'],
                }),
              ),
              mode: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('unknown'),
                    Type.Literal('normal'),
                    Type.Literal('flight'),
                    Type.Literal('transport'),
                    Type.Literal('sleep'),
                  ],
                  {
                    description:
                      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                  },
                ),
              ),
              phoneNumber: Type.Optional(
                Type.String({
                  pattern: '^\\+[1-9]\\d{1,14}$',
                  description:
                    'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                  examples: ['+491234567890'],
                }),
              ),
              reportedSensorData: Type.Optional(
                Type.Object(
                  {
                    accelerationG: Type.Optional(
                      Type.Number({
                        minimum: -100,
                        maximum: 100,
                        description: 'A g-force value of acceleration.',
                      }),
                    ),
                    batteryIsCharging: Type.Optional(
                      Type.Boolean({ description: 'True if device battery is charging.' }),
                    ),
                    batteryLevel: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 100,
                        description: 'A value of percentage battery level.',
                      }),
                    ),
                    deviceIsAttached: Type.Optional(
                      Type.Boolean({ description: 'True if device is attached to an object.' }),
                    ),
                    deviceIsStationary: Type.Optional(
                      Type.Boolean({ description: "True if device hasn't detected movement." }),
                    ),
                    deviceIsTampered: Type.Optional(
                      Type.Boolean({ description: 'True if device is tampered.' }),
                    ),
                    pressureHpa: Type.Optional(
                      Type.Number({
                        minimum: 300,
                        maximum: 1500,
                        description: 'A value of pressure in hectopascal.',
                      }),
                    ),
                    relativeHumidity: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        maximum: 100,
                        description: 'A value of relative humidity in percent.',
                      }),
                    ),
                    temperatureC: Type.Optional(
                      Type.Number({
                        minimum: -70,
                        maximum: 100,
                        description: 'A value of temperature in celcius.',
                      }),
                    ),
                    tiltDegree: Type.Optional(
                      Type.Number({ description: 'A value of tilt in degrees.' }),
                    ),
                  },
                  { description: 'The last known device sensor data reported by the device.\n' },
                ),
              ),
              stateVersion: Type.Optional(
                Type.Integer({
                  minimum: 0,
                  description:
                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                }),
              ),
            },
            {
              description:
                'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
            },
          ),
        ),
        timestamp: Type.Optional(
          Type.Integer({
            minimum: 2,
            maximum: 4102448400000,
            description:
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
          }),
        ),
      },
      {
        description:
          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
      },
    ),
  ],
  { ref: 'shadowStateResponse' },
)

export type ShadowStateResponse = Static<typeof ShadowStateResponseSchema>

export const ShadowV4Schema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        minLength: 8,
        description: 'Virtual device application ID, only present when the device is virtual',
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    shadow: Type.Object({
      desired: Type.Object(
        {
          payload: Type.Optional(
            Type.Object(
              {},
              { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
            ),
          ),
          system: Type.Optional(
            Type.Object(
              {
                detectOutliers: Type.Optional(
                  Type.Boolean({
                    description: 'A boolean value that sets outlier detection on or off',
                  }),
                ),
                disableTracking: Type.Optional(
                  Type.Object(
                    {
                      periods: Type.Optional(
                        Type.Array(
                          Type.Object({
                            begin: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                              }),
                            ),
                            end: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                              }),
                            ),
                          }),
                          {
                            minItems: 0,
                            maxItems: 1,
                            description:
                              'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                          },
                        ),
                      ),
                      position: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('all', {
                              description:
                                'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                            }),
                            Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('bt'),
                                  Type.Literal('country'),
                                  Type.Literal('gsm'),
                                  Type.Literal('wcdma'),
                                  Type.Literal('tdscdma'),
                                  Type.Literal('lte'),
                                  Type.Literal('cdma'),
                                  Type.Literal('wlan'),
                                  Type.Literal('gps'),
                                ],
                                {
                                  description:
                                    'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                },
                              ),
                              { minItems: 1 },
                            ),
                            Type.Literal('', {
                              description:
                                'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                            }),
                          ],
                          { description: 'Define position methods to be disabled' },
                        ),
                      ),
                      sensors: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('all', {
                              description:
                                'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                            }),
                            Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('accelerationG'),
                                  Type.Literal('deviceIsAttached'),
                                  Type.Literal('deviceIsStationary'),
                                  Type.Literal('batteryIsCharging'),
                                  Type.Literal('batteryLevel'),
                                  Type.Literal('pressureHpa'),
                                  Type.Literal('relativeHumidity'),
                                  Type.Literal('deviceIsTampered'),
                                  Type.Literal('temperatureC'),
                                  Type.Literal('tiltDegree'),
                                ],
                                {
                                  description:
                                    'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                },
                              ),
                              { minItems: 1 },
                            ),
                            Type.Literal('', {
                              description:
                                'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                            }),
                          ],
                          { description: 'Define sensors to be disabled' },
                        ),
                      ),
                    },
                    {
                      description:
                        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                    },
                  ),
                ),
                lastModifiedGeofenceTimestamp: Type.String({
                  format: 'date-time',
                  description:
                    "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                }),
                rate: Type.Optional(
                  Type.Object(
                    {
                      distanceM: Type.Optional(
                        Type.Number({
                          minimum: 0,
                          description:
                            'Send an update if the device has moved farther than the specified distance in meters',
                        }),
                      ),
                      sampleMs: Type.Optional(
                        Type.Number({
                          minimum: 0,
                          description: 'The rate at which to sample signals in milliseconds',
                        }),
                      ),
                      sendMs: Type.Optional(
                        Type.Number({
                          minimum: 0,
                          description: 'The rate at which to send sample results in milliseconds',
                        }),
                      ),
                    },
                    {
                      description:
                        'This can be used to specify the rates at which the device performs certain tasks.',
                    },
                  ),
                ),
                sensorAlarmConfig: Type.Optional(
                  Type.Object(
                    {
                      alertAccelerationGMax: Type.Optional(
                        Type.Number({
                          description: 'An upper threshold value for acceleration in g-forces.',
                        }),
                      ),
                      alertAccelerationGMin: Type.Optional(
                        Type.Number({
                          description: 'A lower threshold value for acceleration in g-forces.',
                        }),
                      ),
                      alertBatteryLevelPMax: Type.Optional(
                        Type.Number({
                          description: 'An upper threshold value for battery level percentage.',
                        }),
                      ),
                      alertBatteryLevelPMin: Type.Optional(
                        Type.Number({
                          description: 'A lower threshold value for battery level percentage.',
                        }),
                      ),
                      alertPressureHpaMax: Type.Optional(
                        Type.Number({
                          description: 'An upper threshold value for pressure in hectopascals.',
                        }),
                      ),
                      alertPressureHpaMin: Type.Optional(
                        Type.Number({
                          description: 'A lower threshold value for pressure in hectopascals.',
                        }),
                      ),
                      alertRelativeHumidityMax: Type.Optional(
                        Type.Number({
                          description: 'An upper threshold value for relative humidity percentage.',
                        }),
                      ),
                      alertRelativeHumidityMin: Type.Optional(
                        Type.Number({
                          description: 'A lower threshold value for relative humidity percentage.',
                        }),
                      ),
                      alertTemperatureCMax: Type.Optional(
                        Type.Number({
                          description:
                            'An upper threshold value for temperature in degrees Celsius.',
                        }),
                      ),
                      alertTemperatureCMin: Type.Optional(
                        Type.Number({
                          description:
                            'A lower threshold value for temperature in degrees Celsius.',
                        }),
                      ),
                      alertTiltDegreeMax: Type.Optional(
                        Type.Number({
                          description: 'An upper threshold value for tilt in degrees.',
                        }),
                      ),
                      alertTiltDegreeMin: Type.Optional(
                        Type.Number({
                          description: 'A lower threshold value for tilt in degrees.',
                        }),
                      ),
                      isAttachAlertEnabled: Type.Optional(
                        Type.Boolean({
                          description: 'True if attach sensor alert in device is enabled.',
                          default: false,
                        }),
                      ),
                      isTamperAlertEnabled: Type.Optional(
                        Type.Boolean({
                          description: 'True if tamper sensor alert in device is enabled.',
                          default: false,
                        }),
                      ),
                    },
                    { description: 'The device sensors alarm configuration.\n' },
                  ),
                ),
                sensorLoggingConfigurations: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        samplingFrequency: Type.Optional(
                          Type.Number({
                            minimum: 1,
                            description:
                              'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                          }),
                        ),
                        type: Type.Union(
                          [
                            Type.Literal('acceleration'),
                            Type.Literal('pressure'),
                            Type.Literal('temperature'),
                            Type.Literal('humidity'),
                            Type.Literal('gnss'),
                          ],
                          { description: 'Type of single sensor logging configuration' },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      minItems: 0,
                      maxItems: 5,
                      description: 'An array of objects that holds sensor logging configurations',
                    },
                  ),
                ),
                sensorLoggingEnabled: Type.Optional(
                  Type.Boolean({ description: 'Flag that sets sensor logging on or off' }),
                ),
                stateVersion: Type.Integer({
                  minimum: 0,
                  description:
                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                }),
                syncGeofences: Type.Optional(
                  Type.Boolean({
                    description: 'A boolean value that sets efficient geofencing on or off',
                  }),
                ),
                wlanConfigurations: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        password: Type.Optional(
                          Type.String({
                            minLength: 8,
                            maxLength: 63,
                            description:
                              "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                          }),
                        ),
                        securityMode: Type.Union([Type.Literal('none'), Type.Literal('wpa2psk')], {
                          description: 'Selected security mode',
                        }),
                        ssid: Type.String({
                          minLength: 1,
                          maxLength: 32,
                          description:
                            'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                        }),
                        ssidIsHidden: Type.Optional(
                          Type.Boolean({ description: 'Flag that informs if SSID is hidden' }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      minItems: 0,
                      maxItems: 10,
                      description: 'An array of objects that holds wlan configurations',
                    },
                  ),
                ),
                wlanConnectivityEnabled: Type.Optional(
                  Type.Boolean({
                    description: 'A boolean value that sets wlan connectivity on or off',
                  }),
                ),
              },
              { description: 'Contains device configuration settings.\n' },
            ),
          ),
          timestamp: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The time of the last update to the desired shadow.\n',
            }),
          ),
        },
        { description: 'The desired shadow of the device.\n' },
      ),
      reported: Type.Object(
        {
          payload: Type.Optional(
            Type.Object(
              {},
              { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
            ),
          ),
          position: Type.Optional(
            Type.Object(
              {
                accuracy: Type.Number({
                  minimum: 0,
                  description:
                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                }),
                alt: Type.Optional(
                  Type.Number({
                    description:
                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                  }),
                ),
                altaccuracy: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                  }),
                ),
                confidence: Type.Optional(
                  Type.Integer({
                    minimum: 50,
                    maximum: 95,
                    description:
                      'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                  }),
                ),
                floor: Type.Optional(
                  Type.Object(
                    {
                      id: Type.String({ description: 'The building id' }),
                      level: Type.Number({
                        minimum: -999,
                        maximum: 999,
                        description: 'The floor in the building in integer format',
                      }),
                      name: Type.String({ description: 'The building name' }),
                    },
                    { description: 'The building where the measurements were taken' },
                  ),
                ),
                heading: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 359,
                    description:
                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                  }),
                ),
                lat: Type.Number({
                  minimum: -90,
                  maximum: 90,
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: Type.Number({
                  minimum: -180,
                  maximum: 180,
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
                satellitecount: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 50,
                    description:
                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                  }),
                ),
                speed: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    description:
                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                  }),
                ),
                timestamp: Type.Optional(
                  Type.String({ format: 'date-time', description: 'Timestamp of the position' }),
                ),
                type: Type.Optional(
                  Type.String({
                    description:
                      "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                  }),
                ),
                wlancount: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 254,
                    description:
                      "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                  }),
                ),
              },
              { description: 'The device location' },
            ),
          ),
          system: Type.Optional(
            Type.Object(
              {
                client: Type.Optional(
                  Type.Object(
                    {
                      accelerometerSensorRange: Type.Optional(
                        Type.Array(Type.Integer({ minimum: -1000, maximum: 1000 }), {
                          maxItems: 5,
                          description:
                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                        }),
                      ),
                      diagnosticscode: Type.Optional(
                        Type.Number({ description: 'Device diagnostics code.' }),
                      ),
                      diskquota: Type.Optional(
                        Type.Number({
                          minimum: 0,
                          description: 'Available disk quota in kilobytes.',
                        }),
                      ),
                      firmware: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 150,
                          description: 'Device firmware version information',
                        }),
                      ),
                      hasAccelerometerSensor: Type.Optional(
                        Type.Boolean({
                          description: 'True if a device has a sensor to measure acceleration.',
                        }),
                      ),
                      hasAttachSensor: Type.Optional(
                        Type.Boolean({
                          description:
                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                        }),
                      ),
                      hasHumiditySensor: Type.Optional(
                        Type.Boolean({
                          description: 'True if a device has a sensor to measure humidity.',
                        }),
                      ),
                      hasNoBattery: Type.Optional(
                        Type.Boolean({ description: 'False if a device has a battery.' }),
                      ),
                      hasPressureSensor: Type.Optional(
                        Type.Boolean({
                          description: 'True if a device has a sensor to measure pressure.',
                        }),
                      ),
                      hasTamperSensor: Type.Optional(
                        Type.Boolean({
                          description:
                            'True if a device has a sensor to detect if device is disassembled.',
                        }),
                      ),
                      hasTemperatureSensor: Type.Optional(
                        Type.Boolean({
                          description: 'True if a device has a sensor to measure temperature.',
                        }),
                      ),
                      homenetwork: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              mcc: Type.Optional(
                                Type.Integer({
                                  minimum: 200,
                                  maximum: 999,
                                  description: 'Mobile Country Code',
                                }),
                              ),
                              mnc: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 999,
                                  description: 'Mobile Network Code',
                                }),
                              ),
                              nid: Type.Optional(
                                Type.Integer({
                                  minimum: 0,
                                  maximum: 65535,
                                  description: 'Network Id, NID',
                                }),
                              ),
                              sid: Type.Optional(
                                Type.Integer({
                                  minimum: 1,
                                  maximum: 32767,
                                  description: 'System Id, SID',
                                }),
                              ),
                            },
                            {
                              description:
                                'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                            },
                          ),
                          {
                            maxItems: 2,
                            description:
                              'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                          },
                        ),
                      ),
                      manufacturer: Type.Optional(
                        Type.String({
                          minLength: 2,
                          maxLength: 50,
                          description: 'Manufacturer of the device (hardware)',
                        }),
                      ),
                      model: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 50,
                          description: 'Model of the device (hardware)',
                        }),
                      ),
                      modules: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              firmwareVersion: Type.Optional(
                                Type.String({
                                  minLength: 3,
                                  maxLength: 60,
                                  description: 'Installed firmware version',
                                }),
                              ),
                              manufacturer: Type.Optional(
                                Type.String({
                                  minLength: 2,
                                  maxLength: 50,
                                  description: 'Manufacturer name',
                                }),
                              ),
                              model: Type.Optional(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 50,
                                  description: 'Model or chip name',
                                }),
                              ),
                            },
                            { description: 'Software information of an updateable chip.' },
                          ),
                          {
                            maxItems: 10,
                            description: 'Software information of all updateable chips.',
                          },
                        ),
                      ),
                      name: Type.Optional(
                        Type.String({
                          minLength: 3,
                          maxLength: 50,
                          description: 'Name of the client software accessing the HERE API',
                        }),
                      ),
                      platform: Type.Optional(
                        Type.String({
                          minLength: 3,
                          maxLength: 50,
                          description:
                            'Software platform information of the device, for example operating system name and version.',
                        }),
                      ),
                      version: Type.Optional(
                        Type.String({
                          minLength: 3,
                          maxLength: 60,
                          description:
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                        }),
                      ),
                    },
                    {
                      description: 'Information about the client device.\n',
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
                    },
                  ),
                ),
                computed: Type.Optional(
                  Type.Object(
                    {
                      lastMovedTimestamp: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description:
                            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        }),
                      ),
                      moving: Type.Optional(
                        Type.Boolean({
                          description:
                            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        }),
                      ),
                      online: Type.Optional(
                        Type.Boolean({
                          description:
                            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                        }),
                      ),
                      outlier: Type.Optional(
                        Type.Object(
                          {
                            correctedPosition: Type.Optional(
                              Type.Object(
                                {
                                  accuracy: Type.Number({
                                    minimum: 0,
                                    description:
                                      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                  }),
                                  lat: Type.Number({
                                    minimum: -90,
                                    maximum: 90,
                                    description:
                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  }),
                                  lng: Type.Number({
                                    minimum: -180,
                                    maximum: 180,
                                    description:
                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  }),
                                  timestamp: Type.Optional(
                                    Type.String({
                                      format: 'date-time',
                                      description: 'Timestamp for the corrected position',
                                    }),
                                  ),
                                },
                                { description: 'HERE Tracking estimate of more correct position.' },
                              ),
                            ),
                            reason: Type.String({
                              description: 'Reason why position was considered to be an outlier.',
                            }),
                          },
                          {
                            description:
                              'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                          },
                        ),
                      ),
                    },
                    {
                      description:
                        'Values computed by HERE Tracking based on other data available.',
                    },
                  ),
                ),
                iccid: Type.Optional(
                  Type.String({
                    minLength: 18,
                    maxLength: 22,
                    description: 'SIM card integrated circuit card identifier (ICCID)',
                  }),
                ),
                imsi: Type.Optional(
                  Type.String({
                    pattern: '^[0-9]{1,15}$',
                    description: "The IMSI of the device's SIM card.\n",
                    examples: ['123456789012345'],
                  }),
                ),
                mode: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('unknown'),
                      Type.Literal('normal'),
                      Type.Literal('flight'),
                      Type.Literal('transport'),
                      Type.Literal('sleep'),
                    ],
                    {
                      description:
                        "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                    },
                  ),
                ),
                phoneNumber: Type.Optional(
                  Type.String({
                    pattern: '^\\+[1-9]\\d{1,14}$',
                    description:
                      'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                    examples: ['+491234567890'],
                  }),
                ),
                reportedSensorData: Type.Optional(
                  Type.Object(
                    {
                      accelerationG: Type.Optional(
                        Type.Number({
                          minimum: -100,
                          maximum: 100,
                          description: 'A g-force value of acceleration.',
                        }),
                      ),
                      batteryIsCharging: Type.Optional(
                        Type.Boolean({ description: 'True if device battery is charging.' }),
                      ),
                      batteryLevel: Type.Optional(
                        Type.Integer({
                          minimum: 0,
                          maximum: 100,
                          description: 'A value of percentage battery level.',
                        }),
                      ),
                      deviceIsAttached: Type.Optional(
                        Type.Boolean({ description: 'True if device is attached to an object.' }),
                      ),
                      deviceIsStationary: Type.Optional(
                        Type.Boolean({ description: "True if device hasn't detected movement." }),
                      ),
                      deviceIsTampered: Type.Optional(
                        Type.Boolean({ description: 'True if device is tampered.' }),
                      ),
                      pressureHpa: Type.Optional(
                        Type.Number({
                          minimum: 300,
                          maximum: 1500,
                          description: 'A value of pressure in hectopascal.',
                        }),
                      ),
                      relativeHumidity: Type.Optional(
                        Type.Number({
                          minimum: 0,
                          maximum: 100,
                          description: 'A value of relative humidity in percent.',
                        }),
                      ),
                      temperatureC: Type.Optional(
                        Type.Number({
                          minimum: -70,
                          maximum: 100,
                          description: 'A value of temperature in celcius.',
                        }),
                      ),
                      tiltDegree: Type.Optional(
                        Type.Number({ description: 'A value of tilt in degrees.' }),
                      ),
                    },
                    { description: 'The last known device sensor data reported by the device.\n' },
                  ),
                ),
                stateVersion: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    description:
                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                  }),
                ),
              },
              {
                description:
                  'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
              },
            ),
          ),
          timestamp: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'This describes when the reported measurements were taken.\n',
            }),
          ),
        },
        {
          description:
            'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
        },
      ),
    }),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    ),
  },
  { ref: 'shadowV4' },
)

export type ShadowV4 = Static<typeof ShadowV4Schema>

export const ShadowsUpdateBodySchema = Type.Object(
  {
    desired: Type.Object(
      {
        payload: Type.Optional(
          Type.Object(
            {},
            { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
          ),
        ),
        system: Type.Optional(
          Type.Object(
            {
              detectOutliers: Type.Optional(
                Type.Boolean({
                  description: 'A boolean value that sets outlier detection on or off',
                }),
              ),
              disableTracking: Type.Optional(
                Type.Object(
                  {
                    periods: Type.Optional(
                      Type.Array(
                        Type.Object({
                          begin: Type.Optional(
                            Type.Integer({
                              minimum: 2,
                              maximum: 4102448400000,
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                            }),
                          ),
                          end: Type.Optional(
                            Type.Integer({
                              minimum: 2,
                              maximum: 4102448400000,
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                            }),
                          ),
                        }),
                        {
                          minItems: 0,
                          maxItems: 1,
                          description:
                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                        },
                      ),
                    ),
                    position: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('all', {
                            description:
                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                          }),
                          Type.Array(
                            Type.Union(
                              [
                                Type.Literal('bt'),
                                Type.Literal('country'),
                                Type.Literal('gsm'),
                                Type.Literal('wcdma'),
                                Type.Literal('tdscdma'),
                                Type.Literal('lte'),
                                Type.Literal('cdma'),
                                Type.Literal('wlan'),
                                Type.Literal('gps'),
                              ],
                              {
                                description:
                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                              },
                            ),
                            { minItems: 1 },
                          ),
                          Type.Literal('', {
                            description:
                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                          }),
                        ],
                        { description: 'Define position methods to be disabled' },
                      ),
                    ),
                    sensors: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('all', {
                            description:
                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                          }),
                          Type.Array(
                            Type.Union(
                              [
                                Type.Literal('accelerationG'),
                                Type.Literal('deviceIsAttached'),
                                Type.Literal('deviceIsStationary'),
                                Type.Literal('batteryIsCharging'),
                                Type.Literal('batteryLevel'),
                                Type.Literal('pressureHpa'),
                                Type.Literal('relativeHumidity'),
                                Type.Literal('deviceIsTampered'),
                                Type.Literal('temperatureC'),
                                Type.Literal('tiltDegree'),
                              ],
                              {
                                description:
                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                              },
                            ),
                            { minItems: 1 },
                          ),
                          Type.Literal('', {
                            description:
                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                          }),
                        ],
                        { description: 'Define sensors to be disabled' },
                      ),
                    ),
                  },
                  {
                    description:
                      'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                  },
                ),
              ),
              rate: Type.Optional(
                Type.Object(
                  {
                    distanceM: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description:
                          'Send an update if the device has moved farther than the specified distance in meters',
                      }),
                    ),
                    sampleMs: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description: 'The rate at which to sample signals in milliseconds',
                      }),
                    ),
                    sendMs: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description: 'The rate at which to send sample results in milliseconds',
                      }),
                    ),
                  },
                  {
                    description:
                      'This can be used to specify the rates at which the device performs certain tasks.',
                  },
                ),
              ),
              sensorLoggingConfigurations: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      samplingFrequency: Type.Optional(
                        Type.Number({
                          minimum: 1,
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        }),
                      ),
                      type: Type.Union(
                        [
                          Type.Literal('acceleration'),
                          Type.Literal('pressure'),
                          Type.Literal('temperature'),
                          Type.Literal('humidity'),
                          Type.Literal('gnss'),
                        ],
                        { description: 'Type of single sensor logging configuration' },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  {
                    minItems: 0,
                    maxItems: 5,
                    description: 'An array of objects that holds sensor logging configurations',
                  },
                ),
              ),
              sensorLoggingEnabled: Type.Optional(
                Type.Boolean({ description: 'Flag that sets sensor logging on or off' }),
              ),
              syncGeofences: Type.Optional(
                Type.Boolean({
                  description: 'A boolean value that sets efficient geofencing on or off',
                }),
              ),
              wlanConfigurations: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      password: Type.Optional(
                        Type.String({
                          minLength: 8,
                          maxLength: 63,
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        }),
                      ),
                      securityMode: Type.Union([Type.Literal('none'), Type.Literal('wpa2psk')], {
                        description: 'Selected security mode',
                      }),
                      ssid: Type.String({
                        minLength: 1,
                        maxLength: 32,
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                      ssidIsHidden: Type.Optional(
                        Type.Boolean({ description: 'Flag that informs if SSID is hidden' }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  {
                    minItems: 0,
                    maxItems: 10,
                    description: 'An array of objects that holds wlan configurations',
                  },
                ),
              ),
              wlanConnectivityEnabled: Type.Optional(
                Type.Boolean({
                  description: 'A boolean value that sets wlan connectivity on or off',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
            },
          ),
        ),
      },
      { additionalProperties: false, description: 'The desired shadow of the device.\n' },
    ),
  },
  { ref: 'shadowsUpdateBody', additionalProperties: false },
)

export type ShadowsUpdateBody = Static<typeof ShadowsUpdateBodySchema>

export const ShipmentSchema = Type.Object(
  {
    shipmentId: Type.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
  },
  { ref: 'shipment', description: 'Response body contains a single shipment object.\n' },
)

export type Shipment = Static<typeof ShipmentSchema>

export const ShipmentDescriptionSchema = Type.String({
  ref: 'shipmentDescription',
  maxLength: 1000,
  description: 'Description of the shipment',
})

export type ShipmentDescription = Static<typeof ShipmentDescriptionSchema>

export const ShipmentFromBodySchema = Type.Object(
  {
    autoStart: Type.Optional(
      Type.Boolean({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        default: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
    providedEta: Type.Optional(
      Type.String({ format: 'date-time', description: 'ETA for the shipment' }),
    ),
    providedEtd: Type.Optional(
      Type.String({ format: 'date-time', description: 'ETD for the shipment' }),
    ),
    ruleIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    segments: Type.Array(
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Description of the segment' }),
          ),
          destination: Type.String({
            pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Destination location of this segment',
          }),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
          origin: Type.String({
            pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Origin location of this segment',
          }),
          providedEta: Type.Optional(
            Type.String({ format: 'date-time', description: 'ETA for the segment' }),
          ),
          providedEtd: Type.Optional(
            Type.String({ format: 'date-time', description: 'ETD for the segment' }),
          ),
          trackingId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'ID of the tracking device that produces data for this segment',
            }),
          ),
          transportMode: Type.Union(
            [
              Type.Literal('car'),
              Type.Literal('truck'),
              Type.Literal('sea'),
              Type.Literal('air'),
              Type.Literal('undefined'),
            ],
            { description: 'Transport mode of the segment' },
          ),
        },
        {
          additionalProperties: false,
          description: 'A segment of a shipment.',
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
        },
      ),
      {
        minItems: 1,
        maxItems: 20,
        description: 'Array of objects each defining the origin and destination of the segment',
      },
    ),
    subShipment: Type.Optional(
      Type.Boolean({ description: 'Flag telling if shipment is a subShipment.', default: false }),
    ),
  },
  {
    ref: 'shipmentFromBody',
    additionalProperties: false,
    description: 'Body for creating a shipment',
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
  },
)

export type ShipmentFromBody = Static<typeof ShipmentFromBodySchema>

export const ShipmentFromPlanSchema = Type.Object(
  {
    shipmentDeparture: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
      }),
    ),
    shipmentPlanId: Type.String({
      pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment plan ID',
    }),
  },
  {
    ref: 'shipmentFromPlan',
    additionalProperties: false,
    description: 'Create shipment from an existing shipment plan',
    examples: [
      {
        shipmentDeparture: '2020-10-23T11:40:01Z',
        shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
      },
    ],
  },
)

export type ShipmentFromPlan = Static<typeof ShipmentFromPlanSchema>

export const ShipmentIdSchema = Type.String({
  ref: 'shipmentId',
  pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Shipment ID',
})

export type ShipmentId = Static<typeof ShipmentIdSchema>

export const ShipmentIdsSchema = Type.Array(
  Type.String({
    pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
    description: 'Shipment ID',
  }),
  { ref: 'shipmentIds', description: 'Array of shipment IDs' },
)

export type ShipmentIds = Static<typeof ShipmentIdsSchema>

export const ShipmentNameSchema = Type.String({
  ref: 'shipmentName',
  maxLength: 50,
  description: 'Name of the shipment',
})

export type ShipmentName = Static<typeof ShipmentNameSchema>

export const ShipmentPlanIdsSchema = Type.Array(
  Type.String({
    pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
    description: 'Shipment plan ID',
  }),
  {
    ref: 'shipmentPlanIds',
    minItems: 1,
    maxItems: 100,
    description:
      'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
  },
)

export type ShipmentPlanIds = Static<typeof ShipmentPlanIdsSchema>

export const ShipmentReportErrorSchema = Type.Object(
  {
    code: Type.Integer({ description: 'An HTTP status code' }),
    details: Type.Optional(
      Type.Any({ description: 'An optional object containing more information about the error' }),
    ),
    error: Type.String({ description: 'An HTTP error description' }),
    id: Type.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: Type.Optional(
      Type.String({ description: 'Descriptive text that explains the error' }),
    ),
  },
  { ref: 'shipmentReportError' },
)

export type ShipmentReportError = Static<typeof ShipmentReportErrorSchema>

export const ShipmentReportIdSchema = Type.String({
  ref: 'shipmentReportId',
  pattern: '^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Shipment report ID',
})

export type ShipmentReportId = Static<typeof ShipmentReportIdSchema>

export const ShipmentReportStatusSchema = Type.Union(
  [
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('ongoing'),
    Type.Literal('pending'),
  ],
  { ref: 'shipmentReportStatus' },
)

export type ShipmentReportStatus = Static<typeof ShipmentReportStatusSchema>

export const ShipmentRulesBodySchema = Type.Object(
  {
    geofenceIds: Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
      maxItems: 15,
      description: 'Array of geofence IDs',
    }),
    ruleIds: Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
      maxItems: 15,
      description: 'Array of rule IDs',
    }),
  },
  { ref: 'shipmentRulesBody', additionalProperties: false },
)

export type ShipmentRulesBody = Static<typeof ShipmentRulesBodySchema>

export const ShipmentScheduleCountSchema = Type.Intersect(
  [
    Type.Object({
      SHIPMENT_DELAYED: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      SHIPMENT_EARLY: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      SHIPMENT_ON_TIME: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      eventSource: Type.Literal('shipmentSchedule'),
    }),
    Type.Object({
      ruleId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      ),
      total: Type.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { ref: 'shipmentScheduleCount' },
)

export type ShipmentScheduleCount = Static<typeof ShipmentScheduleCountSchema>

export const ShipmentStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('ongoing'),
    Type.Literal('completed'),
    Type.Literal('cancelled'),
  ],
  { ref: 'shipmentStatus', description: 'Status of the shipment' },
)

export type ShipmentStatus = Static<typeof ShipmentStatusSchema>

export const StartIndexSchema = Type.Optional(
  Type.Integer({
    ref: 'startIndex',
    minimum: 0,
    description: 'Start of returned block from a list. Default 0.',
    default: 0,
  }),
)

export type StartIndex = Static<typeof StartIndexSchema>

export const StartedAfterSchema = Type.String({
  ref: 'startedAfter',
  format: 'date-time',
  description:
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
})

export type StartedAfter = Static<typeof StartedAfterSchema>

export const StartedBeforeSchema = Type.String({
  ref: 'startedBefore',
  format: 'date-time',
  description:
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
})

export type StartedBefore = Static<typeof StartedBeforeSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('ongoing'),
    Type.Literal('completed'),
    Type.Literal('cancelled'),
  ],
  { ref: 'status' },
)

export type Status = Static<typeof StatusSchema>

export const StatusResponseJsonSchema = Type.Intersect(
  [
    Type.Object({
      count: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 1000,
          description: 'The number of items in the response.',
          default: 1000,
        }),
      ),
      pageToken: Type.Optional(
        Type.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Intersect([
              Type.Object({
                ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              Type.Object({
                eventSource: Type.Union(
                  [Type.Literal('attach'), Type.Literal('tamper'), Type.Literal('online')],
                  { description: 'The event source rule type.\n' },
                ),
                eventType: Type.Union([
                  Type.Literal('FALSE_TO_TRUE'),
                  Type.Literal('TRUE_TO_FALSE'),
                ]),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              Type.Object({
                eventSource: Type.Union(
                  [
                    Type.Literal('battery'),
                    Type.Literal('humidity'),
                    Type.Literal('pressure'),
                    Type.Literal('temperature'),
                  ],
                  { description: 'The event source rule type.\n' },
                ),
                eventType: Type.Union([
                  Type.Literal('BELOW_RANGE'),
                  Type.Literal('IN_RANGE'),
                  Type.Literal('ABOVE_RANGE'),
                ]),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              Type.Object({
                eventSource: Type.Literal('acceleration', {
                  description: 'The event source: acceleration rule\n',
                }),
                eventType: Type.Literal('EVENT'),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              Type.Object({
                eventSource: Type.Literal('geofence', {
                  description: 'The event source: geofence rule\n',
                }),
                eventType: Type.Union([
                  Type.Literal('INSIDE_GEOFENCE'),
                  Type.Literal('OUTSIDE_GEOFENCE'),
                ]),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              Type.Object({
                eventSource: Type.Literal('dwelling', {
                  description: 'The event source: dwelling rule\n',
                }),
                eventType: Type.Union([
                  Type.Literal('DWELLING_STARTED'),
                  Type.Literal('DWELLING_ENDED'),
                ]),
                geofenceId: Type.String({
                  format: 'uuid',
                  description: 'An ID of a geofence that triggered the dwelling event\n',
                }),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              Type.Object({
                eventSource: Type.Literal('detention', {
                  description: 'The event source: detention rule\n',
                }),
                eventType: Type.Union([
                  Type.Literal('DETENTION_STARTED'),
                  Type.Literal('DETENTION_ENDED'),
                ]),
              }),
            ]),
            Type.Intersect([
              Type.Object({
                ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              Type.Object({
                eventSource: Type.Literal('utilization', {
                  description: 'The event source: utilization rule\n',
                }),
                eventType: Type.Union([Type.Literal('UTILIZED'), Type.Literal('UNUTILIZED')]),
              }),
            ]),
            Type.Object({
              eventSource: Type.Optional(
                Type.Literal('stock', { description: 'The event source: stock rule\n' }),
              ),
              eventType: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('OVERSTOCK'),
                    Type.Literal('NORMAL_VOLUME'),
                    Type.Literal('UNDERSTOCK'),
                  ],
                  {
                    description:
                      'The "OVERSTOCK" type - Events are triggered when the number of assets\nis over a maximum stock volume.\n\nThe "UNDERSTOCK" type - Events are triggered when the number of assets\nis under a minimum stock volume.\n\nThe "NORMAL_VOLUME" type - Events are triggered when the number of assets\nis between the minimum stock volume and the maximum stock volume.\n',
                  },
                ),
              ),
              ruleId: Type.Optional(
                Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
              ),
              timestamp: Type.Optional(
                Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
              ),
            }),
            Type.Intersect([
              Type.Object({
                ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: Type.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: Type.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              Type.Object({
                eventSource: Type.Literal('shipmentSchedule'),
                eventType: Type.Union([
                  Type.Literal('SHIPMENT_EARLY'),
                  Type.Literal('SHIPMENT_ON_TIME'),
                  Type.Literal('SHIPMENT_DELAYED'),
                ]),
                segmentId: Type.String({
                  pattern:
                    '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                  description: 'An ID of the segment where the schedule deviation was detected\n',
                }),
                segmentStatus: Type.Union(
                  [
                    Type.Literal('pending'),
                    Type.Literal('ongoing'),
                    Type.Literal('completed'),
                    Type.Literal('cancelled'),
                  ],
                  { description: 'Status of the segment.' },
                ),
              }),
            ]),
          ]),
        ),
      ),
    }),
  ],
  { ref: 'statusResponseJson' },
)

export type StatusResponseJson = Static<typeof StatusResponseJsonSchema>

export const StorageSchema = Type.Union(
  [Type.Literal('aliases'), Type.Literal('labels'), Type.Literal('metadata')],
  { ref: 'storage', description: 'Which data storage API has the given key and value.' },
)

export type Storage = Static<typeof StorageSchema>

export const SubShipmentSchema = Type.Boolean({
  ref: 'subShipment',
  description: 'Flag telling if shipment is a subShipment.',
})

export type SubShipment = Static<typeof SubShipmentSchema>

export const SucceededSchema = Type.Integer({
  ref: 'succeeded',
  description: 'The number of devices for which all planned upload operations succeeded.',
})

export type Succeeded = Static<typeof SucceededSchema>

export const TagLabelsSchema = Type.Array(
  Type.String({ description: 'Arbitrary tag to be assigned to the device' }),
  { ref: 'tagLabels', maxItems: 10, description: 'Arbitrary tags to be assigned to the device' },
)

export type TagLabels = Static<typeof TagLabelsSchema>

export const TelemetrySchema = Type.Object(
  {
    payload: Type.Optional(
      Type.Object({}, { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' }),
    ),
    position: Type.Optional(
      Type.Object(
        {
          accuracy: Type.Number({
            minimum: 0,
            description:
              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
          }),
          alt: Type.Optional(
            Type.Number({
              description:
                'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
            }),
          ),
          altaccuracy: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
            }),
          ),
          confidence: Type.Optional(
            Type.Integer({
              minimum: 50,
              maximum: 95,
              description:
                'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
            }),
          ),
          floor: Type.Optional(
            Type.Object(
              {
                id: Type.String({ description: 'The building id' }),
                level: Type.Number({
                  minimum: -999,
                  maximum: 999,
                  description: 'The floor in the building in integer format',
                }),
                name: Type.String({ description: 'The building name' }),
              },
              { description: 'The building where the measurements were taken' },
            ),
          ),
          heading: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 359,
              description:
                'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
            }),
          ),
          lat: Type.Number({
            minimum: -90,
            maximum: 90,
            description:
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          }),
          lng: Type.Number({
            minimum: -180,
            maximum: 180,
            description:
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          }),
          satellitecount: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 50,
              description:
                "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
            }),
          ),
          speed: Type.Optional(
            Type.Integer({
              minimum: 0,
              description:
                'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
            }),
          ),
          timestamp: Type.Optional(
            Type.Integer({
              minimum: 2,
              maximum: 4102448400000,
              description: 'Timestamp of the position',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description:
                "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
            }),
          ),
          wlancount: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 254,
              description:
                "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
            }),
          ),
        },
        { description: 'The device location' },
      ),
    ),
    scan: Type.Optional(
      Type.Object(
        {
          bt: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  eddystoneId: Type.Optional(
                    Type.String({
                      minLength: 24,
                      maxLength: 24,
                      description:
                        'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                    }),
                  ),
                  iBeaconId: Type.Optional(
                    Type.String({
                      minLength: 28,
                      maxLength: 28,
                      description:
                        'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                    }),
                  ),
                  mac: Type.Optional(
                    Type.String({
                      pattern:
                        '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                      description:
                        'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                    }),
                  ),
                  rss: Type.Integer({
                    minimum: -128,
                    maximum: 0,
                    description: 'Received signal strength (dBm) at the terminal',
                  }),
                  timestamp: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Time of the measurement (UTC)',
                    }),
                  ),
                },
                {
                  description:
                    'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
                },
              ),
              { maxItems: 128, description: 'Bluetooth access points' },
            ),
          ),
          cdma: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  baselat: Type.Optional(
                    Type.Number({
                      minimum: -90,
                      maximum: 90,
                      description: 'Base station latitude (Optional)',
                    }),
                  ),
                  baselng: Type.Optional(
                    Type.Number({
                      minimum: -180,
                      maximum: 180,
                      description: 'Base station longitude (Optional)',
                    }),
                  ),
                  bsid: Type.Integer({
                    minimum: 0,
                    maximum: 65535,
                    description: 'Base Station ID, BID',
                  }),
                  channel: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 2047,
                      description:
                        'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                    }),
                  ),
                  nid: Type.Integer({ minimum: 0, maximum: 65535, description: 'Network Id, NID' }),
                  nmr: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          bsid: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 65535,
                              description: 'Base Station ID (Optional)',
                            }),
                          ),
                          channel: Type.Integer({
                            minimum: 0,
                            maximum: 2047,
                            description: 'CDMA channel frequency',
                          }),
                          frequency: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 2047,
                              description: "Deprecated. Use 'channel' instead.",
                            }),
                          ),
                          pilotpower: Type.Optional(
                            Type.Integer({
                              minimum: -142,
                              maximum: -49,
                              description:
                                'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                            }),
                          ),
                          pnoffset: Type.Integer({
                            minimum: 0,
                            maximum: 511,
                            description: 'Pseudonoise offset',
                          }),
                        },
                        { description: 'CDMA Network measurement' },
                      ),
                      { maxItems: 32, description: 'CDMA Network measurements (Optional)' },
                    ),
                  ),
                  pilotpower: Type.Optional(
                    Type.Integer({
                      minimum: -142,
                      maximum: -49,
                      description:
                        'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                    }),
                  ),
                  pnoffset: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 511,
                      description:
                        'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                    }),
                  ),
                  rz: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 4095,
                      description: 'Registration zone (Optional)',
                    }),
                  ),
                  sid: Type.Integer({ minimum: 1, maximum: 32767, description: 'System Id, SID' }),
                  timestamp: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Time of the cell measurement (UTC) (Optional)',
                    }),
                  ),
                },
                { description: 'CDMA measurement' },
              ),
              { maxItems: 16, description: 'CDMA cells' },
            ),
          ),
          country: Type.Optional(
            Type.Object(
              {
                mcc: Type.Integer({
                  minimum: 200,
                  maximum: 999,
                  description: 'Mobile Country Code',
                }),
              },
              {
                description:
                  'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
              },
            ),
          ),
          gps: Type.Optional(
            Type.Object(
              {
                accuracy: Type.Number({
                  minimum: 0,
                  description:
                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                }),
                alt: Type.Optional(
                  Type.Number({
                    description:
                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                  }),
                ),
                altaccuracy: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                  }),
                ),
                heading: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 359,
                    description:
                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                  }),
                ),
                lat: Type.Number({
                  minimum: -90,
                  maximum: 90,
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: Type.Number({
                  minimum: -180,
                  maximum: 180,
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
                satellitecount: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 50,
                    description:
                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                  }),
                ),
                speed: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    description:
                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                  }),
                ),
                timestamp: Type.Optional(
                  Type.Integer({
                    minimum: 2,
                    maximum: 4102448400000,
                    description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                  }),
                ),
              },
              {
                description:
                  "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
              },
            ),
          ),
          gsm: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  bcch: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 1023,
                      description:
                        'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                    }),
                  ),
                  bsic: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 63,
                      description:
                        'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                    }),
                  ),
                  cid: Type.Integer({
                    minimum: 0,
                    maximum: 65535,
                    description:
                      'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                  }),
                  lac: Type.Integer({
                    minimum: 1,
                    maximum: 65535,
                    description: 'Location Area Code',
                  }),
                  mcc: Type.Integer({
                    minimum: 200,
                    maximum: 999,
                    description: 'Mobile Country Code',
                  }),
                  mnc: Type.Integer({
                    minimum: 0,
                    maximum: 999,
                    description: 'Mobile Network Code',
                  }),
                  nmr: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          bcch: Type.Integer({
                            minimum: 0,
                            maximum: 1023,
                            description:
                              'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                          }),
                          bsic: Type.Integer({
                            minimum: 0,
                            maximum: 63,
                            description: 'Base Station Identity Code (for instance, color code)',
                          }),
                          cid: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 65535,
                              description: 'Cell Identifier (Optional)',
                            }),
                          ),
                          lac: Type.Optional(
                            Type.Integer({
                              minimum: 1,
                              maximum: 65535,
                              description: 'Location Area Code (Optional)',
                            }),
                          ),
                          rxlevel: Type.Optional(
                            Type.Integer({
                              minimum: -110,
                              maximum: -25,
                              description:
                                'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                            }),
                          ),
                        },
                        { description: 'GSM Network measurement' },
                      ),
                      { maxItems: 16, description: 'Network measurements (Optional)' },
                    ),
                  ),
                  rxlevel: Type.Optional(
                    Type.Integer({
                      minimum: -110,
                      maximum: -25,
                      description:
                        'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                    }),
                  ),
                  ta: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 63,
                      description:
                        'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                    }),
                  ),
                  timestamp: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Time of the cell measurement (UTC) (Optional)',
                    }),
                  ),
                },
                { description: 'GSM measurement' },
              ),
              { maxItems: 16, description: 'GSM cells (GERAN)' },
            ),
          ),
          lte: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  cid: Type.Integer({
                    minimum: 0,
                    maximum: 268435455,
                    description:
                      'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                  }),
                  earfcn: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 65535,
                      description:
                        'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                    }),
                  ),
                  mcc: Type.Integer({
                    minimum: 200,
                    maximum: 999,
                    description: 'Mobile Country Code',
                  }),
                  mnc: Type.Integer({
                    minimum: 0,
                    maximum: 999,
                    description: 'Mobile Network Code',
                  }),
                  nmr: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          cid: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 268435455,
                              description: 'E-UTRA Cell Identifier (Optional)',
                            }),
                          ),
                          earfcn: Type.Integer({
                            minimum: 0,
                            maximum: 65535,
                            description: 'Evolved Absolute Radio Frequency Channel',
                          }),
                          pci: Type.Integer({
                            minimum: 0,
                            maximum: 503,
                            description: 'Physical Cell Identity',
                          }),
                          rsrp: Type.Optional(
                            Type.Integer({
                              minimum: -140,
                              maximum: -44,
                              description:
                                'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                            }),
                          ),
                          rsrq: Type.Optional(
                            Type.Number({
                              minimum: -19.5,
                              maximum: -3,
                              description:
                                'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                            }),
                          ),
                        },
                        { description: 'LTE Network measurement' },
                      ),
                      { maxItems: 16, description: 'Network measurements (Optional)' },
                    ),
                  ),
                  pci: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 503,
                      description:
                        'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                    }),
                  ),
                  rsrp: Type.Optional(
                    Type.Integer({
                      minimum: -140,
                      maximum: -44,
                      description:
                        'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                    }),
                  ),
                  rsrq: Type.Optional(
                    Type.Number({
                      minimum: -19.5,
                      maximum: -3,
                      description:
                        'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                    }),
                  ),
                  ta: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 1282,
                      description:
                        'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                    }),
                  ),
                  tac: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 65535,
                      description: 'Tracking Area Code (Optional)',
                    }),
                  ),
                  timestamp: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Time of the cell measurement (UTC) (Optional)',
                    }),
                  ),
                },
                { description: 'LTE measurement' },
              ),
              { maxItems: 16, description: 'LTE cells (E-UTRA, 4G)' },
            ),
          ),
          tdscdma: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  cellparams: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 127,
                      description:
                        'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                    }),
                  ),
                  cid: Type.Integer({
                    minimum: 0,
                    maximum: 268435455,
                    description:
                      'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                  }),
                  lac: Type.Optional(
                    Type.Integer({
                      minimum: 1,
                      maximum: 65535,
                      description: 'Location Area Code (Optional)',
                    }),
                  ),
                  mcc: Type.Integer({
                    minimum: 200,
                    maximum: 999,
                    description: 'Mobile Country Code',
                  }),
                  mnc: Type.Integer({
                    minimum: 0,
                    maximum: 999,
                    description: 'Mobile Network Code',
                  }),
                  nmr: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          cellparams: Type.Integer({
                            minimum: 0,
                            maximum: 127,
                            description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                          }),
                          cid: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 268435455,
                              description: 'Cell Identifier (uc-id) (Optional)',
                            }),
                          ),
                          pathloss: Type.Optional(
                            Type.Integer({
                              minimum: 46,
                              maximum: 158,
                              description:
                                'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                            }),
                          ),
                          rscp: Type.Optional(
                            Type.Integer({
                              minimum: -120,
                              maximum: -25,
                              description:
                                'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                            }),
                          ),
                          uarfcn: Type.Integer({
                            minimum: 0,
                            maximum: 16383,
                            description: 'Carrier frequency of a UTRA-TDD Serving Cell',
                          }),
                        },
                        { description: 'TD-SCDMA Network measurement' },
                      ),
                      {
                        maxItems: 256,
                        description:
                          'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                      },
                    ),
                  ),
                  pathloss: Type.Optional(
                    Type.Integer({
                      minimum: 46,
                      maximum: 158,
                      description:
                        'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                    }),
                  ),
                  rscp: Type.Optional(
                    Type.Integer({
                      minimum: -120,
                      maximum: -25,
                      description:
                        'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                    }),
                  ),
                  ta: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 1530,
                      description:
                        'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                    }),
                  ),
                  timestamp: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Time of the cell measurement (UTC) (Optional)',
                    }),
                  ),
                  uarfcn: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 16383,
                      description:
                        'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                    }),
                  ),
                },
                { description: 'TD-SCDMA measurement' },
              ),
              { maxItems: 16, description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' },
            ),
          ),
          wcdma: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  cid: Type.Integer({
                    minimum: 0,
                    maximum: 268435455,
                    description:
                      'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                  }),
                  lac: Type.Optional(
                    Type.Integer({
                      minimum: 1,
                      maximum: 65535,
                      description: 'Location Area Code (Optional)',
                    }),
                  ),
                  mcc: Type.Integer({
                    minimum: 200,
                    maximum: 999,
                    description: 'Mobile Country Code',
                  }),
                  mnc: Type.Integer({
                    minimum: 0,
                    maximum: 999,
                    description: 'Mobile Network Code',
                  }),
                  nmr: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          cid: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 268435455,
                              description: 'UTRAN Cell Identifier (uc-id) (Optional)',
                            }),
                          ),
                          pathloss: Type.Optional(
                            Type.Integer({
                              minimum: 46,
                              maximum: 158,
                              description: 'UTRAN path loss (dB) (Optional).',
                            }),
                          ),
                          psc: Type.Integer({
                            minimum: 0,
                            maximum: 511,
                            description:
                              'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                          }),
                          rscp: Type.Optional(
                            Type.Integer({
                              minimum: -120,
                              maximum: -25,
                              description:
                                'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                            }),
                          ),
                          uarfcndl: Type.Integer({
                            minimum: 0,
                            maximum: 16383,
                            description: 'Downlink frequency of a UTRA-FDD Serving Cell',
                          }),
                        },
                        { description: 'WCDMA Network measurement' },
                      ),
                      {
                        maxItems: 256,
                        description:
                          'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                      },
                    ),
                  ),
                  pathloss: Type.Optional(
                    Type.Integer({
                      minimum: 46,
                      maximum: 158,
                      description: 'UTRAN path loss (dB) (Optional).',
                    }),
                  ),
                  psc: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 511,
                      description:
                        'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                    }),
                  ),
                  rscp: Type.Optional(
                    Type.Integer({
                      minimum: -120,
                      maximum: -25,
                      description:
                        'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                    }),
                  ),
                  timestamp: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Time of the cell measurement (UTC) (Optional)',
                    }),
                  ),
                  uarfcndl: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 16383,
                      description:
                        'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                    }),
                  ),
                },
                { description: 'WCDMA measurement' },
              ),
              { maxItems: 16, description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' },
            ),
          ),
          wlan: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  band: Type.Optional(
                    Type.Union([Type.Literal(2.4), Type.Literal(3.65), Type.Literal(5)], {
                      description:
                        'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                    }),
                  ),
                  mac: Type.String({
                    pattern:
                      '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                    description:
                      "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                  }),
                  powrx: Type.Optional(
                    Type.Integer({
                      minimum: -128,
                      maximum: 0,
                      description: 'Received signal level (dBm) at the terminal (Optional)',
                    }),
                  ),
                  timestamp: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Time of the wlan measurement (UTC) (Optional)',
                    }),
                  ),
                },
                { description: 'WLAN measurement' },
              ),
              { maxItems: 128, description: 'WLAN access points' },
            ),
          ),
        },
        { description: 'Radio measurements used for positioning or radio map contribution.\n' },
      ),
    ),
    system: Type.Optional(
      Type.Object(
        {
          client: Type.Optional(
            Type.Object(
              {
                accelerometerSensorRange: Type.Optional(
                  Type.Array(Type.Integer({ minimum: -1000, maximum: 1000 }), {
                    maxItems: 5,
                    description:
                      'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                  }),
                ),
                diagnosticscode: Type.Optional(
                  Type.Number({ description: 'Device diagnostics code.' }),
                ),
                diskquota: Type.Optional(
                  Type.Number({ minimum: 0, description: 'Available disk quota in kilobytes.' }),
                ),
                firmware: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 150,
                    description: 'Device firmware version information',
                  }),
                ),
                hasAccelerometerSensor: Type.Optional(
                  Type.Boolean({
                    description: 'True if a device has a sensor to measure acceleration.',
                  }),
                ),
                hasAttachSensor: Type.Optional(
                  Type.Boolean({
                    description:
                      'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                  }),
                ),
                hasHumiditySensor: Type.Optional(
                  Type.Boolean({
                    description: 'True if a device has a sensor to measure humidity.',
                  }),
                ),
                hasNoBattery: Type.Optional(
                  Type.Boolean({ description: 'False if a device has a battery.' }),
                ),
                hasPressureSensor: Type.Optional(
                  Type.Boolean({
                    description: 'True if a device has a sensor to measure pressure.',
                  }),
                ),
                hasTamperSensor: Type.Optional(
                  Type.Boolean({
                    description:
                      'True if a device has a sensor to detect if device is disassembled.',
                  }),
                ),
                hasTemperatureSensor: Type.Optional(
                  Type.Boolean({
                    description: 'True if a device has a sensor to measure temperature.',
                  }),
                ),
                homenetwork: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        mcc: Type.Optional(
                          Type.Integer({
                            minimum: 200,
                            maximum: 999,
                            description: 'Mobile Country Code',
                          }),
                        ),
                        mnc: Type.Optional(
                          Type.Integer({
                            minimum: 0,
                            maximum: 999,
                            description: 'Mobile Network Code',
                          }),
                        ),
                        nid: Type.Optional(
                          Type.Integer({
                            minimum: 0,
                            maximum: 65535,
                            description: 'Network Id, NID',
                          }),
                        ),
                        sid: Type.Optional(
                          Type.Integer({
                            minimum: 1,
                            maximum: 32767,
                            description: 'System Id, SID',
                          }),
                        ),
                      },
                      {
                        description:
                          'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                      },
                    ),
                    {
                      maxItems: 2,
                      description:
                        'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                    },
                  ),
                ),
                manufacturer: Type.Optional(
                  Type.String({
                    minLength: 2,
                    maxLength: 50,
                    description: 'Manufacturer of the device (hardware)',
                  }),
                ),
                model: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'Model of the device (hardware)',
                  }),
                ),
                modules: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        firmwareVersion: Type.Optional(
                          Type.String({
                            minLength: 3,
                            maxLength: 60,
                            description: 'Installed firmware version',
                          }),
                        ),
                        manufacturer: Type.Optional(
                          Type.String({
                            minLength: 2,
                            maxLength: 50,
                            description: 'Manufacturer name',
                          }),
                        ),
                        model: Type.Optional(
                          Type.String({
                            minLength: 1,
                            maxLength: 50,
                            description: 'Model or chip name',
                          }),
                        ),
                      },
                      { description: 'Software information of an updateable chip.' },
                    ),
                    { maxItems: 10, description: 'Software information of all updateable chips.' },
                  ),
                ),
                name: Type.Optional(
                  Type.String({
                    minLength: 3,
                    maxLength: 50,
                    description: 'Name of the client software accessing the HERE API',
                  }),
                ),
                platform: Type.Optional(
                  Type.String({
                    minLength: 3,
                    maxLength: 50,
                    description:
                      'Software platform information of the device, for example operating system name and version.',
                  }),
                ),
                version: Type.Optional(
                  Type.String({
                    minLength: 3,
                    maxLength: 60,
                    description:
                      'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                  }),
                ),
              },
              {
                description: 'Information about the client device.\n',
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
              },
            ),
          ),
          iccid: Type.Optional(
            Type.String({
              minLength: 18,
              maxLength: 22,
              description: 'SIM card integrated circuit card identifier (ICCID)',
            }),
          ),
          imsi: Type.Optional(
            Type.String({
              pattern: '^[0-9]{1,15}$',
              description: "The IMSI of the device's SIM card.\n",
              examples: ['123456789012345'],
            }),
          ),
          mode: Type.Optional(
            Type.Union(
              [
                Type.Literal('unknown'),
                Type.Literal('normal'),
                Type.Literal('flight'),
                Type.Literal('transport'),
                Type.Literal('sleep'),
              ],
              {
                description:
                  "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
              },
            ),
          ),
          phoneNumber: Type.Optional(
            Type.String({
              pattern: '^\\+[1-9]\\d{1,14}$',
              description:
                'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
              examples: ['+491234567890'],
            }),
          ),
          reportedSensorData: Type.Optional(
            Type.Object(
              {
                accelerationG: Type.Optional(
                  Type.Number({
                    minimum: -100,
                    maximum: 100,
                    description: 'A g-force value of acceleration.',
                  }),
                ),
                batteryIsCharging: Type.Optional(
                  Type.Boolean({ description: 'True if device battery is charging.' }),
                ),
                batteryLevel: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 100,
                    description: 'A value of percentage battery level.',
                  }),
                ),
                deviceIsAttached: Type.Optional(
                  Type.Boolean({ description: 'True if device is attached to an object.' }),
                ),
                deviceIsStationary: Type.Optional(
                  Type.Boolean({ description: "True if device hasn't detected movement." }),
                ),
                deviceIsTampered: Type.Optional(
                  Type.Boolean({ description: 'True if device is tampered.' }),
                ),
                pressureHpa: Type.Optional(
                  Type.Number({
                    minimum: 300,
                    maximum: 1500,
                    description: 'A value of pressure in hectopascal.',
                  }),
                ),
                relativeHumidity: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    maximum: 100,
                    description: 'A value of relative humidity in percent.',
                  }),
                ),
                temperatureC: Type.Optional(
                  Type.Number({
                    minimum: -70,
                    maximum: 100,
                    description: 'A value of temperature in celcius.',
                  }),
                ),
                tiltDegree: Type.Optional(
                  Type.Number({ description: 'A value of tilt in degrees.' }),
                ),
              },
              { description: 'The last known device sensor data reported by the device.\n' },
            ),
          ),
          stateVersion: Type.Optional(
            Type.Integer({
              minimum: 0,
              description:
                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
            }),
          ),
        },
        {
          description:
            'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
        },
      ),
    ),
    timestamp: Type.Integer({
      minimum: 2,
      maximum: 4102448400000,
      description:
        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
    }),
  },
  { ref: 'telemetry' },
)

export type Telemetry = Static<typeof TelemetrySchema>

export const TimestampValueSchema = Type.Object(
  {
    timestamp: Type.String({
      format: 'date-time',
      description: 'Timestamp of the beginning of the interval\n',
    }),
    value: Type.Number({
      description:
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
    }),
  },
  { ref: 'timestampValue' },
)

export type TimestampValue = Static<typeof TimestampValueSchema>

export const TotalSchema = Type.Optional(
  Type.Integer({
    ref: 'total',
    minimum: 0,
    description: 'Total number of elements that can be received with current query.',
    default: 0,
  }),
)

export type Total = Static<typeof TotalSchema>

export const TotalAddedDevicesSchema = Type.Object(
  {
    totalAddedDevices: Type.Integer({
      minimum: 0,
      description: 'Number of external devices added to the connector.',
    }),
  },
  { ref: 'totalAddedDevices' },
)

export type TotalAddedDevices = Static<typeof TotalAddedDevicesSchema>

export const TotalDevicesSchema = Type.Integer({
  ref: 'totalDevices',
  description: 'The total number of devices to be uploaded in this job.',
})

export type TotalDevices = Static<typeof TotalDevicesSchema>

export const TrackingIdSchema = Type.String({
  ref: 'trackingId',
  minLength: 1,
  maxLength: 50,
  description:
    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
})

export type TrackingId = Static<typeof TrackingIdSchema>

export const TrackingIdOrShipmentIdSchema = Type.String({
  ref: 'trackingIdOrShipmentId',
  minLength: 1,
  maxLength: 50,
  description:
    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
})

export type TrackingIdOrShipmentId = Static<typeof TrackingIdOrShipmentIdSchema>

export const TrackingIdValueSchema = Type.Object(
  {
    trackingId: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'Tracking ID on which the `value` is calculated\n',
    }),
    value: Type.Number({
      description:
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
    }),
  },
  { ref: 'trackingIdValue' },
)

export type TrackingIdValue = Static<typeof TrackingIdValueSchema>

export const TrackingIdsSchema = Type.Array(
  Type.String({
    minLength: 1,
    maxLength: 50,
    description:
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
  }),
  {
    ref: 'trackingIds',
    minItems: 1,
    maxItems: 50,
    description: 'Array of tracking IDs (external IDs are also permitted here)',
  },
)

export type TrackingIds = Static<typeof TrackingIdsSchema>

export const TrainingResponseSchema = Type.Object(
  {
    trainingStatus: Type.Object({
      metadata: Type.Optional(
        Type.Object({
          coordinate: Type.Optional(
            Type.Object(
              {
                lat: Type.Number({
                  minimum: -90,
                  maximum: 90,
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: Type.Number({
                  minimum: -180,
                  maximum: 180,
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
              },
              { description: 'Training data position' },
            ),
          ),
          timestamp: Type.Optional(
            Type.Integer({
              minimum: 2,
              maximum: 4102448400000,
              description: 'Training data timestamp',
            }),
          ),
          trackingId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
          ),
          usedWlanApCount: Type.Number({
            description: 'The number of WLAN access point used in training',
          }),
        }),
      ),
      trained: Type.Boolean({ description: 'True if the POI geofence is trained' }),
    }),
  },
  { ref: 'trainingResponse' },
)

export type TrainingResponse = Static<typeof TrainingResponseSchema>

export const TrainingTestResponseSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object({
        coordinate: Type.Optional(
          Type.Object(
            {
              lat: Type.Number({
                minimum: -90,
                maximum: 90,
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
              lng: Type.Number({
                minimum: -180,
                maximum: 180,
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
            },
            { description: 'Training data position' },
          ),
        ),
        timestamp: Type.Optional(
          Type.Integer({
            minimum: 2,
            maximum: 4102448400000,
            description: 'Training data timestamp',
          }),
        ),
        trackingId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        ),
        usedWlanApCount: Type.Number({
          description: 'The number of WLAN access point used in training',
        }),
      }),
    ),
    reason: Type.Optional(Type.String()),
    success: Type.Boolean(),
  },
  { ref: 'trainingTestResponse' },
)

export type TrainingTestResponse = Static<typeof TrainingTestResponseSchema>

export const TransitionSchema = Type.Object(
  {
    geofence: Type.Optional(
      Type.Union([
        Type.Object({
          definition: Type.Object(
            {
              center: Type.Object(
                {
                  lat: Type.Number({
                    minimum: -90,
                    maximum: 90,
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Type.Number({
                    minimum: -180,
                    maximum: 180,
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                },
                { description: 'The coordinates of the center point of the circle.' },
              ),
              floor: Type.Optional(
                Type.Object(
                  {
                    id: Type.String({
                      minLength: 1,
                      maxLength: 100,
                      description: 'The building ID',
                    }),
                    level: Type.Optional(
                      Type.Number({
                        minimum: -999,
                        maximum: 999,
                        description: 'The floor of the geofence in integer format',
                      }),
                    ),
                    name: Type.String({
                      minLength: 1,
                      maxLength: 255,
                      description: 'The building name',
                    }),
                  },
                  { description: 'The building associated with the geofence' },
                ),
              ),
              radius: Type.Number({
                minimum: 0,
                description: 'The radius of the circle in meters.',
              }),
            },
            { description: 'An object that defines the area of a circular geofence' },
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 1000,
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            }),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
          ),
          type: Type.Literal('circle', { description: 'The geofence type.' }),
        }),
        Type.Object({
          definition: Type.Object(
            {
              floor: Type.Optional(
                Type.Object(
                  {
                    id: Type.String({
                      minLength: 1,
                      maxLength: 100,
                      description: 'The building ID',
                    }),
                    level: Type.Optional(
                      Type.Number({
                        minimum: -999,
                        maximum: 999,
                        description: 'The floor of the geofence in integer format',
                      }),
                    ),
                    name: Type.String({
                      minLength: 1,
                      maxLength: 255,
                      description: 'The building name',
                    }),
                  },
                  { description: 'The building associated with the geofence' },
                ),
              ),
              points: Type.Array(
                Type.Object({
                  lat: Type.Number({
                    minimum: -90,
                    maximum: 90,
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Type.Number({
                    minimum: -180,
                    maximum: 180,
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                }),
                {
                  minItems: 3,
                  maxItems: 10,
                  description:
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                },
              ),
            },
            { description: 'An object that defines the area of a polygonal geofence.' },
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 1000,
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            }),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
          ),
          type: Type.Literal('polygon', { description: 'The geofence type.' }),
        }),
        Type.Object({
          definition: Type.Optional(
            Type.Object(
              {
                floor: Type.Optional(
                  Type.Object(
                    {
                      id: Type.String({
                        minLength: 1,
                        maxLength: 100,
                        description: 'The building ID',
                      }),
                      level: Type.Optional(
                        Type.Number({
                          minimum: -999,
                          maximum: 999,
                          description: 'The floor of the geofence in integer format',
                        }),
                      ),
                      name: Type.String({
                        minLength: 1,
                        maxLength: 255,
                        description: 'The building name',
                      }),
                    },
                    { description: 'The building associated with the geofence' },
                  ),
                ),
                location: Type.Optional(
                  Type.Object(
                    {
                      address: Type.Optional(
                        Type.String({ minLength: 1, maxLength: 255, description: 'Address' }),
                      ),
                      country: Type.Optional(
                        Type.String({ minLength: 1, maxLength: 255, description: 'Country' }),
                      ),
                      position: Type.Optional(
                        Type.Object(
                          {
                            lat: Type.Number({
                              minimum: -90,
                              maximum: 90,
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                            lng: Type.Number({
                              minimum: -180,
                              maximum: 180,
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                          },
                          { description: 'Coordinates for visualization purposes' },
                        ),
                      ),
                      room: Type.Optional(
                        Type.String({ minLength: 1, maxLength: 100, description: 'The room ID' }),
                      ),
                    },
                    { description: 'Details of the geofence location' },
                  ),
                ),
              },
              { description: 'An object that defines the area of a POI geofence.' },
            ),
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 1000,
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            }),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
          ),
          type: Type.Literal('poi', { description: 'The geofence type.' }),
        }),
      ]),
    ),
    geofenceId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    inOut: Type.Union([Type.Literal('PING_OUTSIDE_FENCE'), Type.Literal('PING_IN_FENCE')]),
    notificationStatus: Type.Union([Type.Literal('SENT'), Type.Literal('NOT_SENT')]),
    timestamp: Type.Integer({
      minimum: 2,
      maximum: 4102448400000,
      description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
    }),
    trackingId: Type.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  },
  {
    ref: 'transition',
    additionalProperties: false,
    description:
      '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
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
  },
)

export type Transition = Static<typeof TransitionSchema>

export const TransportModeSchema = Type.Union(
  [
    Type.Literal('car'),
    Type.Literal('truck'),
    Type.Literal('sea'),
    Type.Literal('air'),
    Type.Literal('undefined'),
  ],
  { ref: 'transportMode', description: 'Transport mode of the segment' },
)

export type TransportMode = Static<typeof TransportModeSchema>

export const TypeSchema = Type.Union([Type.Literal('create'), Type.Literal('delete')], {
  ref: 'type',
  description: 'Type of bulk job (either `create` or `delete`)',
})

export type TypeType = Static<typeof TypeSchema>

export const TypeLabelSchema = Type.String({
  ref: 'typeLabel',
  minLength: 1,
  maxLength: 50,
  description:
    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
})

export type TypeLabel = Static<typeof TypeLabelSchema>

export const UnclaimOnlySchema = Type.Optional(
  Type.Boolean({
    ref: 'unclaimOnly',
    description:
      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
    default: false,
  }),
)

export type UnclaimOnly = Static<typeof UnclaimOnlySchema>

export const UpdateResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('ongoing'),
          Type.Literal('completed'),
          Type.Literal('failed'),
          Type.Literal('cancelled'),
          Type.Literal('acknowledged'),
        ],
        { description: 'Status of the bulk upload.' },
      ),
    ),
  },
  { ref: 'updateResponse', additionalProperties: false },
)

export type UpdateResponse = Static<typeof UpdateResponseSchema>

export const UpdateSegmentBodySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
    providedEta: Type.Optional(
      Type.String({ format: 'date-time', description: 'ETA for the segment' }),
    ),
    providedEtd: Type.Optional(
      Type.String({ format: 'date-time', description: 'ETD for the segment' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('ongoing'),
          Type.Literal('completed'),
          Type.Literal('cancelled'),
        ],
        { description: 'Status of the segment' },
      ),
    ),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'ID of the tracking device that produces data for the segment',
      }),
    ),
    transportMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('car'),
          Type.Literal('truck'),
          Type.Literal('sea'),
          Type.Literal('air'),
          Type.Literal('undefined'),
        ],
        { description: 'Transport mode of the segment' },
      ),
    ),
  },
  {
    ref: 'updateSegmentBody',
    additionalProperties: false,
    description: 'A segment of a shipment.',
    examples: [
      {
        description: 'From factory to port',
        name: 'Truck transport',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
    ],
  },
)

export type UpdateSegmentBody = Static<typeof UpdateSegmentBodySchema>

export const UpdateSegmentPlanBodySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    durationS: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
    trackingId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: 'ID of the tracking device that produces data for this segment',
      }),
    ),
    transportMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('car'),
          Type.Literal('truck'),
          Type.Literal('sea'),
          Type.Literal('air'),
          Type.Literal('undefined'),
        ],
        { description: 'Transport mode of the segment' },
      ),
    ),
  },
  {
    ref: 'updateSegmentPlanBody',
    additionalProperties: false,
    description: 'A segment of a shipment plan.',
    examples: [
      {
        description: 'From factory to port',
        durationS: 3600,
        name: 'Truck transport',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
    ],
  },
)

export type UpdateSegmentPlanBody = Static<typeof UpdateSegmentPlanBodySchema>

export const UpdateShipmentBodySchema = Type.Object(
  {
    autoStart: Type.Optional(
      Type.Boolean({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
    providedEta: Type.Optional(
      Type.String({ format: 'date-time', description: 'ETA for the shipment' }),
    ),
    providedEtd: Type.Optional(
      Type.String({ format: 'date-time', description: 'ETD for the shipment' }),
    ),
    ruleIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    segments: Type.Optional(
      Type.Array(
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            destination: Type.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Destination location of this segment',
            }),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
            origin: Type.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Origin location of this segment',
            }),
            providedEta: Type.Optional(
              Type.String({ format: 'date-time', description: 'ETA for the segment' }),
            ),
            providedEtd: Type.Optional(
              Type.String({ format: 'date-time', description: 'ETD for the segment' }),
            ),
            trackingId: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: Type.Union(
              [
                Type.Literal('car'),
                Type.Literal('truck'),
                Type.Literal('sea'),
                Type.Literal('air'),
                Type.Literal('undefined'),
              ],
              { description: 'Transport mode of the segment' },
            ),
          },
          {
            additionalProperties: false,
            description: 'A segment of a shipment.',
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
          },
        ),
        {
          minItems: 1,
          maxItems: 20,
          description: 'Array of objects each defining the origin and destination of the segment',
        },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('ongoing'),
          Type.Literal('completed'),
          Type.Literal('cancelled'),
        ],
        { description: 'Status of the shipment' },
      ),
    ),
    subShipment: Type.Optional(
      Type.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
    ),
  },
  {
    ref: 'updateShipmentBody',
    additionalProperties: false,
    description: 'Body for updating a shipment',
  },
)

export type UpdateShipmentBody = Static<typeof UpdateShipmentBodySchema>

export const UpdateShipmentPlanBodySchema = Type.Object(
  {
    autoStart: Type.Optional(
      Type.Boolean({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
    ruleIds: Type.Optional(
      Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    subShipment: Type.Optional(
      Type.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
    ),
  },
  {
    ref: 'updateShipmentPlanBody',
    additionalProperties: false,
    description: 'Body for updating a shipment plan',
  },
)

export type UpdateShipmentPlanBody = Static<typeof UpdateShipmentPlanBodySchema>

export const UpdateStatusRequestBodySchema = Type.Object(
  { action: Type.Union([Type.Literal('cancel'), Type.Literal('acknowledge')]) },
  { ref: 'updateStatusRequestBody', additionalProperties: false },
)

export type UpdateStatusRequestBody = Static<typeof UpdateStatusRequestBodySchema>

export const UtilizationCountSchema = Type.Intersect(
  [
    Type.Object({
      UNUTILIZED: Type.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      UTILIZED: Type.Number({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: Type.Literal('utilization'),
    }),
    Type.Object({
      ruleId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      ),
      total: Type.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { ref: 'utilizationCount' },
)

export type UtilizationCount = Static<typeof UtilizationCountSchema>

export const ValueSchema = Type.Number({
  ref: 'value',
  description:
    'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
})

export type Value = Static<typeof ValueSchema>

export const ValueCountSchema = Type.Intersect(
  [
    Type.Object({
      EVENT: Type.Number({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: Type.Literal('acceleration'),
    }),
    Type.Object({
      ruleId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      ),
      total: Type.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { ref: 'valueCount' },
)

export type ValueCount = Static<typeof ValueCountSchema>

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
