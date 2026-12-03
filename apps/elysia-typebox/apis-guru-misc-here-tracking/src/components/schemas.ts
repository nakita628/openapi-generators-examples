import { t } from 'elysia'

export const AbortFlagSchema = t.Boolean({
  description: 'Flag telling if the data upload should be aborted',
  default: false,
})

export const AddConnectorExternalDevicesSchema = t.Array(
  t.Object(
    {
      enabled: t.Optional(
        t.Boolean({
          description:
            'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
        }),
      ),
      externalDeviceId: t.String({ minLength: 1, maxLength: 50 }),
      externalDeviceInfo: t.Optional(
        t.Object(
          {},
          { description: 'Other extra information related to the external device or shipment ID.' },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  { minItems: 1, maxItems: 100 },
)

export const AddDevicesRequestBodySchema = t.Array(
  t.Union([
    t.Object(
      {
        areaBased: t.Optional(
          t.Boolean({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
            default: false,
          }),
        ),
        distanceM: t.Optional(
          t.Number({
            minimum: 0,
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          }),
        ),
        geofences: t.Optional(
          t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
            maxItems: 10,
            description: 'Geofence IDs to be associated with the device',
          }),
        ),
        name: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'The name of the device. Must be unique within a project.',
        }),
        rules: t.Optional(
          t.Array(t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
            maxItems: 10,
            description: 'Rule or sensor rule IDs to be associated with the device',
          }),
        ),
        sampleMs: t.Optional(
          t.Number({
            minimum: 0,
            description: 'The rate at which to sample signals in milliseconds',
          }),
        ),
        sendMs: t.Optional(
          t.Number({
            minimum: 0,
            description: 'The rate at which to send sample results in milliseconds',
          }),
        ),
        tags: t.Optional(
          t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
            maxItems: 10,
            description: 'Arbitrary tags to be assigned to the device',
          }),
        ),
        type: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 50,
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          }),
        ),
      },
      { additionalProperties: false, title: 'Unprovisioned device' },
    ),
    t.Object(
      {
        areaBased: t.Optional(
          t.Boolean({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
            default: false,
          }),
        ),
        deviceId: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'Device ID of a provisioned device',
        }),
        distanceM: t.Optional(
          t.Number({
            minimum: 0,
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          }),
        ),
        geofences: t.Optional(
          t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
            maxItems: 10,
            description: 'Geofence IDs to be associated with the device',
          }),
        ),
        name: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'The name of the device. Must be unique within a project.',
        }),
        rules: t.Optional(
          t.Array(t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
            maxItems: 10,
            description: 'Rule or sensor rule IDs to be associated with the device',
          }),
        ),
        sampleMs: t.Optional(
          t.Number({
            minimum: 0,
            description: 'The rate at which to sample signals in milliseconds',
          }),
        ),
        sendMs: t.Optional(
          t.Number({
            minimum: 0,
            description: 'The rate at which to send sample results in milliseconds',
          }),
        ),
        tags: t.Optional(
          t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
            maxItems: 10,
            description: 'Arbitrary tags to be assigned to the device',
          }),
        ),
        type: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 50,
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          }),
        ),
      },
      { additionalProperties: false, title: 'Provisioned device' },
    ),
    t.Object(
      {
        areaBased: t.Optional(
          t.Boolean({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
            default: false,
          }),
        ),
        distanceM: t.Optional(
          t.Number({
            minimum: 0,
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          }),
        ),
        externalId: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'Virtual device external ID, only present when the device is virtual',
        }),
        geofences: t.Optional(
          t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
            maxItems: 10,
            description: 'Geofence IDs to be associated with the device',
          }),
        ),
        name: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'The name of the device. Must be unique within a project.',
        }),
        rules: t.Optional(
          t.Array(t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
            maxItems: 10,
            description: 'Rule or sensor rule IDs to be associated with the device',
          }),
        ),
        sampleMs: t.Optional(
          t.Number({
            minimum: 0,
            description: 'The rate at which to sample signals in milliseconds',
          }),
        ),
        sendMs: t.Optional(
          t.Number({
            minimum: 0,
            description: 'The rate at which to send sample results in milliseconds',
          }),
        ),
        tags: t.Optional(
          t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
            maxItems: 10,
            description: 'Arbitrary tags to be assigned to the device',
          }),
        ),
        type: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 50,
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          }),
        ),
      },
      { additionalProperties: false, title: 'Virtual device' },
    ),
    t.Object(
      {
        areaBased: t.Optional(
          t.Boolean({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
            default: false,
          }),
        ),
        connectorId: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the connector.',
        }),
        distanceM: t.Optional(
          t.Number({
            minimum: 0,
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          }),
        ),
        externalDeviceId: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the device on the external cloud.',
        }),
        geofences: t.Optional(
          t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
            maxItems: 10,
            description: 'Geofence IDs to be associated with the device',
          }),
        ),
        name: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'The name of the device. Must be unique within a project.',
        }),
        rules: t.Optional(
          t.Array(t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
            maxItems: 10,
            description: 'Rule or sensor rule IDs to be associated with the device',
          }),
        ),
        sampleMs: t.Optional(
          t.Number({
            minimum: 0,
            description: 'The rate at which to sample signals in milliseconds',
          }),
        ),
        sendMs: t.Optional(
          t.Number({
            minimum: 0,
            description: 'The rate at which to send sample results in milliseconds',
          }),
        ),
        tags: t.Optional(
          t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
            maxItems: 10,
            description: 'Arbitrary tags to be assigned to the device',
          }),
        ),
        type: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 50,
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          }),
        ),
      },
      { additionalProperties: false, title: 'External cloud device' },
    ),
  ]),
  { title: 'Add devices' },
)

export const AddDevicesRequestBodyExternalCloudVariantSchema = t.Object(
  {
    areaBased: t.Optional(
      t.Boolean({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
        default: false,
      }),
    ),
    connectorId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the connector.',
    }),
    distanceM: t.Optional(
      t.Number({
        minimum: 0,
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      }),
    ),
    externalDeviceId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the device on the external cloud.',
    }),
    geofences: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
        maxItems: 10,
        description: 'Geofence IDs to be associated with the device',
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'The name of the device. Must be unique within a project.',
    }),
    rules: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
        maxItems: 10,
        description: 'Rule or sensor rule IDs to be associated with the device',
      }),
    ),
    sampleMs: t.Optional(
      t.Number({ minimum: 0, description: 'The rate at which to sample signals in milliseconds' }),
    ),
    sendMs: t.Optional(
      t.Number({
        minimum: 0,
        description: 'The rate at which to send sample results in milliseconds',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
        maxItems: 10,
        description: 'Arbitrary tags to be assigned to the device',
      }),
    ),
    type: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      }),
    ),
  },
  { additionalProperties: false, title: 'External cloud device' },
)

export const AddDevicesRequestBodyExternalDeviceVariantSchema = t.Object(
  {
    areaBased: t.Optional(
      t.Boolean({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
        default: false,
      }),
    ),
    distanceM: t.Optional(
      t.Number({
        minimum: 0,
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      }),
    ),
    externalId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Virtual device external ID, only present when the device is virtual',
    }),
    geofences: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
        maxItems: 10,
        description: 'Geofence IDs to be associated with the device',
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'The name of the device. Must be unique within a project.',
    }),
    rules: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
        maxItems: 10,
        description: 'Rule or sensor rule IDs to be associated with the device',
      }),
    ),
    sampleMs: t.Optional(
      t.Number({ minimum: 0, description: 'The rate at which to sample signals in milliseconds' }),
    ),
    sendMs: t.Optional(
      t.Number({
        minimum: 0,
        description: 'The rate at which to send sample results in milliseconds',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
        maxItems: 10,
        description: 'Arbitrary tags to be assigned to the device',
      }),
    ),
    type: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      }),
    ),
  },
  { additionalProperties: false, title: 'Virtual device' },
)

export const AddDevicesRequestBodyProvisionedVariantSchema = t.Object(
  {
    areaBased: t.Optional(
      t.Boolean({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
        default: false,
      }),
    ),
    deviceId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Device ID of a provisioned device',
    }),
    distanceM: t.Optional(
      t.Number({
        minimum: 0,
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      }),
    ),
    geofences: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
        maxItems: 10,
        description: 'Geofence IDs to be associated with the device',
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'The name of the device. Must be unique within a project.',
    }),
    rules: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
        maxItems: 10,
        description: 'Rule or sensor rule IDs to be associated with the device',
      }),
    ),
    sampleMs: t.Optional(
      t.Number({ minimum: 0, description: 'The rate at which to sample signals in milliseconds' }),
    ),
    sendMs: t.Optional(
      t.Number({
        minimum: 0,
        description: 'The rate at which to send sample results in milliseconds',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
        maxItems: 10,
        description: 'Arbitrary tags to be assigned to the device',
      }),
    ),
    type: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      }),
    ),
  },
  { additionalProperties: false, title: 'Provisioned device' },
)

export const AddDevicesRequestBodyUnprovisionedVariantSchema = t.Object(
  {
    areaBased: t.Optional(
      t.Boolean({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
        default: false,
      }),
    ),
    distanceM: t.Optional(
      t.Number({
        minimum: 0,
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      }),
    ),
    geofences: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
        maxItems: 10,
        description: 'Geofence IDs to be associated with the device',
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'The name of the device. Must be unique within a project.',
    }),
    rules: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }), {
        maxItems: 10,
        description: 'Rule or sensor rule IDs to be associated with the device',
      }),
    ),
    sampleMs: t.Optional(
      t.Number({ minimum: 0, description: 'The rate at which to sample signals in milliseconds' }),
    ),
    sendMs: t.Optional(
      t.Number({
        minimum: 0,
        description: 'The rate at which to send sample results in milliseconds',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
        maxItems: 10,
        description: 'Arbitrary tags to be assigned to the device',
      }),
    ),
    type: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      }),
    ),
  },
  { additionalProperties: false, title: 'Unprovisioned device' },
)

export const AddressSchema = t.Object(
  {
    city: t.Optional(t.String({ maxLength: 100, description: 'City' })),
    country: t.Optional(t.String({ maxLength: 100, description: 'Country' })),
    postalCode: t.Optional(t.String({ maxLength: 10, description: 'Postal code' })),
    state: t.Optional(t.String({ maxLength: 100, description: 'State' })),
    street: t.Optional(t.String({ maxLength: 100, description: 'Street address' })),
  },
  { description: 'Location address.' },
)

export const AreaBasedSchema = t.Boolean({
  description:
    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
  default: false,
})

export const AssociationConfigSchema = t.Object(
  {
    geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
      maxItems: 15,
      description: 'Array of geofence IDs',
    }),
    ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
      maxItems: 15,
      description: 'Array of rule IDs',
    }),
  },
  { additionalProperties: false },
)

export const AutoStartSchema = t.Boolean({
  description:
    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
})

export const AvailableDriversInfoSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object(
        {
          autoProvisionCallbackDevices: t.Optional(
            t.Boolean({
              description:
                'If true, it indicates that this one is a self-provisioning callback driver.',
            }),
          ),
          driverId: t.String({
            minLength: 1,
            maxLength: 50,
            description: 'Identifier of the driver.',
          }),
          driverSyncMethod: t.UnionEnum(['push', 'pull', 'none'], {
            description: 'Driver synchronization method',
            default: undefined,
          }),
          driverType: t.UnionEnum(['tracker-device', 'transporter', 'internal'], {
            description: 'Driver type.',
            default: undefined,
          }),
          externalCloudInfoSchema: t.Array(
            t.Object({
              hidden: t.Optional(
                t.Boolean({ description: 'Indicates whether cloud info parameter is hidden.' }),
              ),
              key: t.String({
                maxLength: 100,
                description: 'Key of external cloud info parameter.',
              }),
              label: t.String({ description: 'Label of external cloud info parameter.' }),
            }),
          ),
          provider: t.String({
            description: 'Name/description of the external cloud that the driver represents.\n',
          }),
          strategy: t.Object({
            managerId: t.Optional(
              t.String({ minLength: 1, maxLength: 50, description: 'Identifier of the manager.' }),
            ),
            name: t.Optional(t.String({ description: 'A strategy name' })),
          }),
          version: t.Integer({
            maximum: 9007199254740991,
            description: 'Version number of the driver.',
          }),
        },
        {
          additionalProperties: false,
          example: {
            autoProvisionCallbackDevices: true,
            driverId: 'my-driver-1-id',
            driverSyncMethod: 'pull',
            driverType: 'internal',
            externalCloudInfoSchema: [{}],
            provider: 'External Cloud 1',
            strategy: { managerId: 'my-manager-1-id', name: 'my-manager-1' },
            version: 0,
          },
          title: 'driverInfo',
        },
      ),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { additionalProperties: false },
)

export const BatchCreateBodySchema = t.Object(
  {
    geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
      maxItems: 15,
      description: 'Array of geofence IDs',
    }),
    ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
      maxItems: 15,
      description: 'Array of rule IDs',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Body containing arrays of ruleIds and geofenceIds to associate with the shipment or device.',
  },
)

export const BatchDeleteBodySchema = t.Object(
  {
    geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
      maxItems: 15,
      description: 'Array of geofence IDs',
    }),
    ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
      maxItems: 15,
      description: 'Array of rule IDs',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate from the shipment or device.',
  },
)

export const BatchProvisionedAndClaimedDeviceSchema = t.Object(
  {
    deviceId: t.String({
      description:
        'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
    }),
    deviceSecret: t.Optional(
      t.String({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      }),
    ),
    externalId: t.Optional(
      t.String({
        description: 'Virtual device external ID, only present when provisioning virtual devices.',
      }),
    ),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
      deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
      trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
    },
    description: 'A JSON object containing the newly created device credentials',
  },
)

export const BatchUpdateDeviceAssociationsBodySchema = t.Object(
  {
    newRules: t.Object(
      {
        geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
          maxItems: 15,
          description: 'Array of geofence IDs',
        }),
        ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
          maxItems: 15,
          description: 'Array of rule IDs',
        }),
      },
      { additionalProperties: false, description: 'Rules to be associated to the devices' },
    ),
    oldRules: t.Object(
      {
        geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
          maxItems: 15,
          description: 'Array of geofence IDs',
        }),
        ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
          maxItems: 15,
          description: 'Array of rule IDs',
        }),
      },
      { additionalProperties: false, description: 'Rules to be disassociated from the devices' },
    ),
    trackingIds: t.Array(
      t.String({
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
    additionalProperties: false,
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the devices identified\nin trackingIds array.\n',
  },
)

export const BatchUpdateShipmentAssociationsBodySchema = t.Object(
  {
    newRules: t.Object(
      {
        geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
          maxItems: 15,
          description: 'Array of geofence IDs',
        }),
        ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
          maxItems: 15,
          description: 'Array of rule IDs',
        }),
      },
      { additionalProperties: false, description: 'Rules to be associated to the shipments' },
    ),
    oldRules: t.Object(
      {
        geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
          maxItems: 15,
          description: 'Array of geofence IDs',
        }),
        ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
          maxItems: 15,
          description: 'Array of rule IDs',
        }),
      },
      { additionalProperties: false, description: 'Rules to be disassociated from the shipments' },
    ),
    shipmentIds: t.Array(
      t.String({
        pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment ID',
      }),
      { description: 'Array of shipment IDs' },
    ),
  },
  {
    additionalProperties: false,
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the shipments identified\nin shipmentIds array.\n',
  },
)

export const BooleanCountSchema = t.Intersect(
  [
    t.Object({
      FALSE_TO_TRUE: t.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      TRUE_TO_FALSE: t.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      eventSource: t.UnionEnum(['attach', 'tamper', 'online'], { default: undefined }),
    }),
    t.Object({
      ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
      total: t.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { title: 'attach, tamper, online' },
)

export const ChannelTypeSchema = t.UnionEnum(['webhook', 'email', 'browserPull'], {
  description: 'The type of notification channel.',
  default: undefined,
})

export const CircleSchema = t.Object(
  {
    center: t.Object(
      {
        lat: t.Number({
          minimum: -90,
          maximum: 90,
          description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        }),
        lng: t.Number({
          minimum: -180,
          maximum: 180,
          description:
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        }),
      },
      { description: 'The coordinates of the center point of the circle.' },
    ),
    floor: t.Optional(
      t.Object(
        {
          id: t.String({ minLength: 1, maxLength: 100, description: 'The building ID' }),
          level: t.Optional(
            t.Number({
              minimum: -999,
              maximum: 999,
              description: 'The floor of the geofence in integer format',
            }),
          ),
          name: t.String({ minLength: 1, maxLength: 255, description: 'The building name' }),
        },
        { description: 'The building associated with the geofence' },
      ),
    ),
    radius: t.Number({ minimum: 0, description: 'The radius of the circle in meters.' }),
  },
  { description: 'An object that defines the area of a circular geofence' },
)

export const ClaimedDeviceSchema = t.Object(
  {
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  },
  {
    additionalProperties: false,
    example: { trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' },
  },
)

export const CommonDeviceCountsSchema = t.Object({
  ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
  total: t.Number({ description: 'Number of devices associated to the respective rule or rules.' }),
})

export const CompleteConnectorInfoSchema = t.Intersect([
  t.Object({
    connectorId: t.Optional(
      t.String({ minLength: 1, maxLength: 50, description: 'Identifier of the connector.' }),
    ),
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 200, description: 'Brief description of the connector.' }),
      ),
      driverId: t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Identifier of the driver to be used with this connector.',
      }),
      enabled: t.Boolean({
        description:
          'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
      }),
      externalCloudInfo: t.Object(
        {},
        {
          description:
            "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        },
      ),
      name: t.String({ minLength: 1, maxLength: 100, description: 'Name of the connector.' }),
      refreshIntervalS: t.Optional(
        t.Integer({
          minimum: 60,
          maximum: 9007199254740991,
          description:
            "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
        }),
      ),
    },
    {
      example: {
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
      title: 'connectorInfo',
    },
  ),
  t.Object({
    lastExecTs: t.Optional(
      t.String({ maxLength: 50, description: 'Timestamp of the last connection execution.' }),
    ),
  }),
  t.Object({
    totalAddedDevices: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of external devices added to the connector.',
    }),
  }),
  t.Object({ createdAt: t.Date({ description: 'Timestamp of the connector creation.' }) }),
])

export const ConnectorExecStatsSchema = t.Object({
  isRunning: t.Boolean({
    description: 'The result of checking if connector is currently running.',
  }),
  lastExecTs: t.Optional(
    t.Date({ description: 'Timestamp of the last connector execution time.' }),
  ),
})

export const ConnectorExternalDevicesSchema = t.Array(
  t.Object(
    {
      enabled: t.Boolean({
        description:
          'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
      }),
      externalDeviceId: t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Identifier of the device on the external cloud.',
      }),
      externalDeviceInfo: t.Optional(
        t.Object(
          {},
          { description: 'Other extra information related to the external device or shipment ID.' },
        ),
      ),
      info: t.Optional(
        t.Object(
          {},
          {
            description:
              "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
          },
        ),
      ),
      localDeviceId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 50,
          description: 'Device id in TC. Either trackingId or shipmentId.',
        }),
      ),
      provisioning: t.UnionEnum(['provisioning', 'provisioned', 'failed'], {
        description:
          'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
        default: undefined,
      }),
    },
    { additionalProperties: false },
  ),
)

export const ConnectorIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'Identifier of the connector.',
})

export const ConnectorInfoSchema = t.Object(
  {
    description: t.Optional(
      t.String({ maxLength: 200, description: 'Brief description of the connector.' }),
    ),
    driverId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the driver to be used with this connector.',
    }),
    enabled: t.Boolean({
      description:
        'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
    }),
    externalCloudInfo: t.Object(
      {},
      {
        description:
          "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
      },
    ),
    name: t.String({ minLength: 1, maxLength: 100, description: 'Name of the connector.' }),
    refreshIntervalS: t.Optional(
      t.Integer({
        minimum: 60,
        maximum: 9007199254740991,
        description:
          "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
      }),
    ),
  },
  {
    example: {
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
    title: 'connectorInfo',
  },
)

export const ConnectorLastExecTsSchema = t.Object({
  lastExecTs: t.Optional(
    t.String({ maxLength: 50, description: 'Timestamp of the last connection execution.' }),
  ),
})

export const CountrySchema = t.Object(
  { mcc: t.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }) },
  {
    description:
      'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
  },
)

export const CreateLocationBodySchema = t.Union([t.Unknown(), t.Unknown()], {
  example: {
    description: 'Rostock Port Hafenbecken C',
    geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
    location: { lat: 54.155147, lng: 12.12204 },
    name: 'Rostock Port',
  },
  description: 'Body for creating a location.',
})

export const CreateResponseSchema = t.Object(
  {
    jobId: t.String({
      pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Bulk upload job ID',
    }),
  },
  { additionalProperties: false },
)

export const CreateSegmentBodySchema = t.Object(
  {
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: t.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Destination location of this segment',
    }),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
    origin: t.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Origin location of this segment',
    }),
    providedEta: t.Optional(t.Date({ description: 'ETA for the segment' })),
    providedEtd: t.Optional(t.Date({ description: 'ETD for the segment' })),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'ID of the tracking device that produces data for this segment',
      }),
    ),
    transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
      description: 'Transport mode of the segment',
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    example: {
      description: 'From factory to port',
      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
      name: 'Truck transport',
      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
      transportMode: 'truck',
    },
    description: 'A segment of a shipment.',
  },
)

export const CreateSegmentPlanBodySchema = t.Object(
  {
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: t.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Destination location of this segment',
    }),
    durationS: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Segment duration in seconds.',
      }),
    ),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
    origin: t.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Origin location of this segment',
    }),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'ID of the tracking device that produces data for this segment',
      }),
    ),
    transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
      description: 'Transport mode of the segment',
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    example: {
      description: 'From factory to port',
      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
      durationS: 28800,
      name: 'Truck transport',
      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
      transportMode: 'truck',
    },
    description: 'A segment of a shipment.',
  },
)

export const CreateShipmentBodySchema = t.Union([
  t.Object(
    {
      autoStart: t.Optional(
        t.Boolean({
          description:
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          default: true,
        }),
      ),
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the shipment' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
      providedEta: t.Optional(t.Date({ description: 'ETA for the shipment' })),
      providedEtd: t.Optional(t.Date({ description: 'ETD for the shipment' })),
      ruleIds: t.Optional(
        t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
          maxItems: 10,
          description: 'Array of `ruleId`s to associate with the shipment',
        }),
      ),
      segments: t.Array(
        t.Object(
          {
            description: t.Optional(
              t.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            destination: t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Destination location of this segment',
            }),
            name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
            origin: t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Origin location of this segment',
            }),
            providedEta: t.Optional(t.Date({ description: 'ETA for the segment' })),
            providedEtd: t.Optional(t.Date({ description: 'ETD for the segment' })),
            trackingId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
              description: 'Transport mode of the segment',
              default: undefined,
            }),
          },
          {
            additionalProperties: false,
            example: {
              description: 'From factory to port',
              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              name: 'Truck transport',
              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
            description: 'A segment of a shipment.',
          },
        ),
        {
          minItems: 1,
          maxItems: 20,
          description: 'Array of objects each defining the origin and destination of the segment',
        },
      ),
      subShipment: t.Optional(
        t.Boolean({ description: 'Flag telling if shipment is a subShipment.', default: false }),
      ),
    },
    {
      additionalProperties: false,
      example: {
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
      title: 'From new',
      description: 'Body for creating a shipment',
    },
  ),
  t.Object(
    {
      shipmentDeparture: t.Optional(
        t.Date({
          description:
            'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
        }),
      ),
      shipmentPlanId: t.String({
        pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment plan ID',
      }),
    },
    {
      additionalProperties: false,
      example: {
        shipmentDeparture: '2020-10-23T11:40:01Z',
        shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
      },
      title: 'From existing',
      description: 'Create shipment from an existing shipment plan',
    },
  ),
])

export const CreateShipmentPlanBodySchema = t.Union([
  t.Object(
    {
      autoStart: t.Optional(
        t.Boolean({
          description:
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          default: true,
        }),
      ),
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the shipment' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
      ruleIds: t.Optional(
        t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
          maxItems: 10,
          description: 'Array of `ruleId`s to associate with the shipment',
        }),
      ),
      segments: t.Array(
        t.Object(
          {
            description: t.Optional(
              t.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            destination: t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Destination location of this segment',
            }),
            durationS: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description: 'Segment duration in seconds.',
              }),
            ),
            name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
            origin: t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Origin location of this segment',
            }),
            trackingId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
              description: 'Transport mode of the segment',
              default: undefined,
            }),
          },
          {
            additionalProperties: false,
            example: {
              description: 'From factory to port',
              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              durationS: 28800,
              name: 'Truck transport',
              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
            description: 'A segment of a shipment.',
          },
        ),
        {
          minItems: 1,
          maxItems: 20,
          description: 'Array of objects each defining the origin and destination of the segment',
        },
      ),
      subShipment: t.Optional(
        t.Boolean({ description: 'Flag telling if shipment is a subShipment.', default: false }),
      ),
    },
    {
      additionalProperties: false,
      example: {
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
      title: 'From new',
    },
  ),
  t.Object(
    {
      options: t.Optional(
        t.Object(
          {
            calculateDurationsFrom: t.Optional(
              t.UnionEnum(['actuals', 'providedEstimate', 'calculatedEstimate'], {
                description:
                  'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                default: undefined,
              }),
            ),
            copyTrackingIds: t.Optional(
              t.Boolean({
                description:
                  'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
                default: false,
              }),
            ),
          },
          { description: 'Optional parameters for plan creation' },
        ),
      ),
      shipmentId: t.String({
        pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment ID',
      }),
    },
    {
      additionalProperties: false,
      example: {
        options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
        shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
      },
      title: 'From existing',
    },
  ),
])

export const CreateShipmentReportBodySchema = t.Object(
  {
    endedAfter: t.Optional(
      t.Date({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
      }),
    ),
    endedBefore: t.Optional(
      t.Date({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
      }),
    ),
    shipmentPlanIds: t.Optional(
      t.Array(
        t.String({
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
    startedAfter: t.Optional(
      t.Date({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
      }),
    ),
    startedBefore: t.Optional(
      t.Date({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateShipmentReportResponseSchema = t.Object(
  {
    shipmentReportId: t.String({
      pattern: '^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment report ID',
    }),
  },
  { additionalProperties: false },
)

export const CreateUploadRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({ minLength: 1, maxLength: 1000, description: 'Large data object description' }),
    ),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 50, description: 'Large data object name' }),
    ),
  },
  {
    example: { description: 'Description for my large data', name: 'My large data' },
    description: 'Data upload creation request',
  },
)

export const CreateUploadResponseSchema = t.Object(
  {
    dataId: t.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
  },
  {
    example: { dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991' },
    description: 'Response to data upload creation request',
  },
)

export const DataSchema = t.Object(
  {},
  { example: { priority: 'high' }, description: 'Metadata JSON object\n' },
)

export const DataCountSchema = t.Integer({
  minimum: 1,
  maximum: 10485760,
  description: 'Number of bytes of the data to download',
})

export const DataDescriptionSchema = t.String({
  minLength: 1,
  maxLength: 1000,
  description: 'Large data object description',
})

export const DataIdSchema = t.String({
  pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Large data object identifier',
})

export const DataNameSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'Large data object name',
})

export const DataOffsetSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'Byte offset to the data to be downloaded (inclusive, starts at zero)',
})

export const DataSizeSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'Total size of the data in bytes',
})

export const DataUploadStatusSchema = t.UnionEnum(
  ['preparing', 'pending', 'ongoing', 'completed', 'failed'],
  { description: 'State of the data upload', default: undefined },
)

export const DateV4Schema = t.Date()

export const DeleteDevicesRequestBodySchema = t.Array(
  t.Union([
    t.Object(
      {
        trackingId: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'This is a unique ID associated with the device data in HERE Tracking.',
        }),
        unclaimOnly: t.Optional(
          t.Boolean({
            description:
              'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
            default: false,
          }),
        ),
      },
      { additionalProperties: false, title: 'Physical devices' },
    ),
    t.Object(
      {
        externalId: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'Virtual device external ID, only present when the device is virtual',
        }),
        unclaimOnly: t.Optional(
          t.Boolean({
            description:
              'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
            default: false,
          }),
        ),
      },
      { additionalProperties: false, title: 'Virtual devices' },
    ),
    t.Object(
      {
        connectorId: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the connector.',
        }),
        externalDeviceId: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the device on the external cloud.',
        }),
        removeFromConnectorOnly: t.Optional(
          t.Boolean({
            description:
              'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
            default: false,
          }),
        ),
        unclaimOnly: t.Optional(
          t.Boolean({
            description:
              'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
            default: false,
          }),
        ),
      },
      { additionalProperties: false, title: 'C2C devices' },
    ),
  ]),
  { title: 'Delete devices' },
)

export const DeleteDevicesRequestBodyConnectorIdVariantSchema = t.Object(
  {
    connectorId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the connector.',
    }),
    externalDeviceId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the device on the external cloud.',
    }),
    removeFromConnectorOnly: t.Optional(
      t.Boolean({
        description:
          'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
        default: false,
      }),
    ),
    unclaimOnly: t.Optional(
      t.Boolean({
        description:
          'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
        default: false,
      }),
    ),
  },
  { additionalProperties: false, title: 'C2C devices' },
)

export const DeleteDevicesRequestBodyExternalIdVariantSchema = t.Object(
  {
    externalId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Virtual device external ID, only present when the device is virtual',
    }),
    unclaimOnly: t.Optional(
      t.Boolean({
        description:
          'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
        default: false,
      }),
    ),
  },
  { additionalProperties: false, title: 'Virtual devices' },
)

export const DeleteDevicesRequestBodyTrackingIdVariantSchema = t.Object(
  {
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'This is a unique ID associated with the device data in HERE Tracking.',
    }),
    unclaimOnly: t.Optional(
      t.Boolean({
        description:
          'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
        default: false,
      }),
    ),
  },
  { additionalProperties: false, title: 'Physical devices' },
)

export const DescriptionSchema = t.String({ maxLength: 1000 })

export const DestinationSchema = t.String({
  pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Destination location of this segment',
})

export const DetentionCountSchema = t.Intersect(
  [
    t.Object({
      DETENTION_ENDED: t.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      DETENTION_STARTED: t.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      eventSource: t.Literal('detention'),
    }),
    t.Object({
      ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
      total: t.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { title: 'detention' },
)

export const DeviceSchema = t.Object(
  {
    appId: t.Optional(
      t.String({
        minLength: 8,
        description: 'Virtual device application ID, only present when the device is virtual',
      }),
    ),
    externalId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  },
  { description: 'Response body contains a single device object.\n' },
)

export const DeviceCountsResponseJsonSchema = t.Intersect([
  t.Object({
    count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1000,
        description: 'The number of items in the response.',
        default: 1000,
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }),
  t.Object({
    data: t.Optional(
      t.Array(
        t.Union([
          t.Intersect(
            [
              t.Object({
                FALSE_TO_TRUE: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                TRUE_TO_FALSE: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: t.UnionEnum(['attach', 'tamper', 'online'], { default: undefined }),
              }),
              t.Object({
                ruleId: t.Optional(
                  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: t.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ],
            { title: 'attach, tamper, online' },
          ),
          t.Intersect(
            [
              t.Object({
                ABOVE_RANGE: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                BELOW_RANGE: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                IN_RANGE: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: t.UnionEnum(['battery', 'humidity', 'pressure', 'temperature'], {
                  default: undefined,
                }),
              }),
              t.Object({
                ruleId: t.Optional(
                  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: t.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ],
            { title: 'battery, humidity, pressure, temperature' },
          ),
          t.Intersect(
            [
              t.Object({
                EVENT: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: t.Literal('acceleration'),
              }),
              t.Object({
                ruleId: t.Optional(
                  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: t.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ],
            { title: 'acceleration' },
          ),
          t.Intersect(
            [
              t.Object({
                INSIDE_GEOFENCE: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                OUTSIDE_GEOFENCE: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: t.Literal('geofence'),
              }),
              t.Object({
                ruleId: t.Optional(
                  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: t.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ],
            { title: 'geofence' },
          ),
          t.Intersect(
            [
              t.Object({
                DWELLING_ENDED: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                DWELLING_STARTED: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: t.Literal('dwelling'),
              }),
              t.Object({
                ruleId: t.Optional(
                  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: t.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ],
            { title: 'dwelling' },
          ),
          t.Intersect(
            [
              t.Object({
                DETENTION_ENDED: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                DETENTION_STARTED: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: t.Literal('detention'),
              }),
              t.Object({
                ruleId: t.Optional(
                  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: t.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ],
            { title: 'detention' },
          ),
          t.Intersect(
            [
              t.Object({
                UNUTILIZED: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                UTILIZED: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: t.Literal('utilization'),
              }),
              t.Object({
                ruleId: t.Optional(
                  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: t.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ],
            { title: 'utilization' },
          ),
          t.Intersect(
            [
              t.Object({
                SHIPMENT_DELAYED: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                SHIPMENT_EARLY: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                SHIPMENT_ON_TIME: t.Number({
                  description: 'Number of devices currently in this event state.\n',
                }),
                eventSource: t.Literal('shipmentSchedule'),
              }),
              t.Object({
                ruleId: t.Optional(
                  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                total: t.Number({
                  description: 'Number of devices associated to the respective rule or rules.',
                }),
              }),
            ],
            { title: 'shipmentSchedule' },
          ),
        ]),
      ),
    ),
  }),
])

export const DeviceEnabledSchema = t.Boolean({
  description:
    'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
})

export const DeviceIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'Device ID of a provisioned device',
})

export const DeviceNameSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'The name of the device. Must be unique within a project.',
})

export const DeviceSecretSchema = t.String({
  description:
    'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
})

export const DistanceMSchema = t.Number({
  minimum: 0,
  description:
    'Send an update if the device has moved farther than the specified distance in meters',
})

export const DriverIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'Identifier of the driver.',
})

export const DriverInfoSchema = t.Object(
  {
    autoProvisionCallbackDevices: t.Optional(
      t.Boolean({
        description: 'If true, it indicates that this one is a self-provisioning callback driver.',
      }),
    ),
    driverId: t.String({ minLength: 1, maxLength: 50, description: 'Identifier of the driver.' }),
    driverSyncMethod: t.UnionEnum(['push', 'pull', 'none'], {
      description: 'Driver synchronization method',
      default: undefined,
    }),
    driverType: t.UnionEnum(['tracker-device', 'transporter', 'internal'], {
      description: 'Driver type.',
      default: undefined,
    }),
    externalCloudInfoSchema: t.Array(
      t.Object({
        hidden: t.Optional(
          t.Boolean({ description: 'Indicates whether cloud info parameter is hidden.' }),
        ),
        key: t.String({ maxLength: 100, description: 'Key of external cloud info parameter.' }),
        label: t.String({ description: 'Label of external cloud info parameter.' }),
      }),
    ),
    provider: t.String({
      description: 'Name/description of the external cloud that the driver represents.\n',
    }),
    strategy: t.Object({
      managerId: t.Optional(
        t.String({ minLength: 1, maxLength: 50, description: 'Identifier of the manager.' }),
      ),
      name: t.Optional(t.String({ description: 'A strategy name' })),
    }),
    version: t.Integer({ maximum: 9007199254740991, description: 'Version number of the driver.' }),
  },
  {
    additionalProperties: false,
    example: {
      autoProvisionCallbackDevices: true,
      driverId: 'my-driver-1-id',
      driverSyncMethod: 'pull',
      driverType: 'internal',
      externalCloudInfoSchema: [{}],
      provider: 'External Cloud 1',
      strategy: { managerId: 'my-manager-1-id', name: 'my-manager-1' },
      version: 0,
    },
    title: 'driverInfo',
  },
)

export const DurationSSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'Segment duration in seconds.',
})

export const DwellingCountSchema = t.Intersect(
  [
    t.Object({
      DWELLING_ENDED: t.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      DWELLING_STARTED: t.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      eventSource: t.Literal('dwelling'),
    }),
    t.Object({
      ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
      total: t.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { title: 'dwelling' },
)

export const EmailBounceSchema = t.Boolean({
  description:
    "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
})

export const EndIndexSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'End of returned block from a list. Default 100.',
  default: 100,
})

export const EndedAfterSchema = t.Date({
  description:
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
})

export const EndedBeforeSchema = t.Date({
  description:
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
})

export const EpoSliceSchema = t.Integer({
  minimum: 1,
  maximum: 10,
  description:
    'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
})

export const EpoTypeEpoSchema = t.Literal('epo', {
  description: '3-30 days prediction orbit (ephemeris)',
})

export const EpoTypeQepoSchema = t.Literal('qepo', {
  description: '6-hour prediction orbit (ephemeris)',
})

export const EventSourceWithoutStockSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Source of the event.\n', default: undefined },
)

export const EventTypeDeviceCountSchema = t.Number({
  description: 'Number of devices currently in this event state.\n',
})

export const ExternalCloudInfoSchema = t.Object(
  {},
  {
    description:
      "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
  },
)

export const ExternalCloudInfoSchemaSchema = t.Array(
  t.Object({
    hidden: t.Optional(
      t.Boolean({ description: 'Indicates whether cloud info parameter is hidden.' }),
    ),
    key: t.String({ maxLength: 100, description: 'Key of external cloud info parameter.' }),
    label: t.String({ description: 'Label of external cloud info parameter.' }),
  }),
)

export const ExternalCloudInfoSchemaItemSchema = t.Object({
  hidden: t.Optional(
    t.Boolean({ description: 'Indicates whether cloud info parameter is hidden.' }),
  ),
  key: t.String({ maxLength: 100, description: 'Key of external cloud info parameter.' }),
  label: t.String({ description: 'Label of external cloud info parameter.' }),
})

export const ExternalDeviceSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
      }),
    ),
    externalDeviceId: t.String({ minLength: 1, maxLength: 50 }),
    externalDeviceInfo: t.Optional(
      t.Object(
        {},
        { description: 'Other extra information related to the external device or shipment ID.' },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ExternalDeviceDetailsSchema = t.Object(
  {
    enabled: t.Boolean({
      description:
        'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
    }),
    externalDeviceId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Identifier of the device on the external cloud.',
    }),
    externalDeviceInfo: t.Optional(
      t.Object(
        {},
        { description: 'Other extra information related to the external device or shipment ID.' },
      ),
    ),
    info: t.Optional(
      t.Object(
        {},
        {
          description:
            "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
        },
      ),
    ),
    localDeviceId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Device id in TC. Either trackingId or shipmentId.',
      }),
    ),
    provisioning: t.UnionEnum(['provisioning', 'provisioned', 'failed'], {
      description:
        'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ExternalDeviceIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'Identifier of the device on the external cloud.',
})

export const ExternalDeviceInfoSchema = t.Object(
  {},
  { description: 'Other extra information related to the external device or shipment ID.' },
)

export const ExternalIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'Virtual device external ID, only present when the device is virtual',
})

export const ExternalLocationIdSchema = t.String({
  minLength: 1,
  maxLength: 100,
  description: 'External location id in external cloud',
})

export const FailedSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The number of devices for which all planned upload operations failed.',
})

export const FileNameSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'The name of the upload file.',
})

export const GeofenceCountSchema = t.Intersect(
  [
    t.Object({
      INSIDE_GEOFENCE: t.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      OUTSIDE_GEOFENCE: t.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      eventSource: t.Literal('geofence'),
    }),
    t.Object({
      ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
      total: t.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { title: 'geofence' },
)

export const GeofenceIdSchema = t.String({ format: 'uuid', description: 'Geofence ID' })

export const GeofenceIdValueSchema = t.Object(
  {
    geofenceId: t.String({
      format: 'uuid',
      description: 'Geofence ID on which the `value` is calculated\n',
    }),
    value: t.Number({
      description:
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
    }),
  },
  { title: 'geofenceId-value' },
)

export const GeofencesSchema = t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
  maxItems: 10,
  description: 'Geofence IDs to be associated with the device',
})

export const GetConnectorExternalDevicesResponseSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object(
        {
          enabled: t.Boolean({
            description:
              'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
          }),
          externalDeviceId: t.String({
            minLength: 1,
            maxLength: 50,
            description: 'Identifier of the device on the external cloud.',
          }),
          externalDeviceInfo: t.Optional(
            t.Object(
              {},
              {
                description:
                  'Other extra information related to the external device or shipment ID.',
              },
            ),
          ),
          info: t.Optional(
            t.Object(
              {},
              {
                description:
                  "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
              },
            ),
          ),
          localDeviceId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Device id in TC. Either trackingId or shipmentId.',
            }),
          ),
          provisioning: t.UnionEnum(['provisioning', 'provisioned', 'failed'], {
            description:
              'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
            default: undefined,
          }),
        },
        { additionalProperties: false },
      ),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { additionalProperties: false },
)

export const GetConnectorForExternalDeviceResponseSchema = t.Object(
  {
    items: t.Array(
      t.Object(
        {
          connectorId: t.String({
            minLength: 1,
            maxLength: 50,
            description: 'Identifier of the connector.',
          }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const GetMetadataResponseSchema = t.Object(
  {
    completedAt: t.Optional(t.Date({ description: 'Time when data upload was completed' })),
    createdAt: t.Date({ description: 'Time when data upload was created' }),
    dataId: t.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
    description: t.Optional(
      t.String({ minLength: 1, maxLength: 1000, description: 'Large data object description' }),
    ),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 50, description: 'Large data object name' }),
    ),
    numberOfParts: t.Integer({ maximum: 9007199254740991, description: 'Number of parts' }),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Total size of the data in bytes',
      }),
    ),
    status: t.UnionEnum(['preparing', 'pending', 'ongoing', 'completed', 'failed'], {
      description: 'State of the data upload',
      default: undefined,
    }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'ID of the device that produced this data',
    }),
  },
  {
    example: {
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
    description: 'Metadata for a large data object',
  },
)

export const GetResultsResponseSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object(
        {
          connectorId: t.Optional(
            t.String({ minLength: 1, maxLength: 50, description: 'Identifier of the connector.' }),
          ),
          deviceId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Device ID of a provisioned device',
            }),
          ),
          deviceSecret: t.Optional(
            t.String({
              description:
                'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
            }),
          ),
          errors: t.Optional(
            t.Array(
              t.Object(
                {
                  code: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Error code' }),
                  ),
                  details: t.Optional(t.String({ description: 'Error details' })),
                  message: t.Optional(t.String({ description: 'Error description' })),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          externalDeviceId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the device on the external cloud.',
            }),
          ),
          externalId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Virtual device external ID, only present when the device is virtual',
            }),
          ),
          name: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description: 'The name of the device. Must be unique within a project.',
            }),
          ),
          trackingId: t.Optional(
            t.String({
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
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    status: t.UnionEnum(
      ['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'],
      { description: 'Status of the bulk upload.', default: undefined },
    ),
    type: t.Optional(
      t.UnionEnum(['create', 'delete'], {
        description: 'Type of bulk job (either `create` or `delete`)',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetShipmentReportResultForMetricResponseSchema = t.Object({
  count: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
  ),
  items: t.Optional(
    t.Array(
      t.Object({
        ids: t.Optional(
          t.Object(
            {
              locationId: t.Optional(
                t.String({
                  pattern:
                    '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                  description: 'Location ID',
                }),
              ),
              segmentId: t.Optional(
                t.String({
                  pattern:
                    '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                  description: 'Segment ID',
                }),
              ),
              segmentPlanId: t.Optional(
                t.String({
                  pattern:
                    '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                  description: 'Segment plan ID',
                }),
              ),
              shipmentId: t.Optional(
                t.String({
                  pattern:
                    '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                  description: 'Shipment ID',
                }),
              ),
              shipmentPlanId: t.Optional(
                t.String({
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
        statistics: t.Optional(
          t.Object(
            {
              avg: t.Optional(
                t.Number({ description: 'Average value taken over metric values.\n' }),
              ),
              val: t.Optional(t.Number({ description: 'Value of a metric.\n' })),
            },
            {
              additionalProperties: false,
              description: 'Calculated statistics of the given metric.\n',
            },
          ),
        ),
        statisticsCount: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'How many inputs were used to calculate the given metric.\n',
          }),
        ),
      }),
    ),
  ),
  limit: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
  ),
  nextPageToken: t.Optional(t.String({ description: 'Token to fetch the next page (if exists)' })),
  total: t.Optional(
    t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Total number of items' }),
  ),
})

export const GetShipmentReportStatusResponseSchema = t.Object(
  {
    error: t.Optional(
      t.Object({
        code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
        details: t.Optional(t.Unknown()),
        error: t.String({ description: 'An HTTP error description' }),
        id: t.String({
          format: 'uuid',
          description: 'An error ID that allows you to trace the error details',
        }),
        message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
      }),
    ),
    status: t.UnionEnum(['completed', 'failed', 'ongoing', 'pending'], { default: undefined }),
  },
  { additionalProperties: false },
)

export const GetShipmentReportSummaryResponseSchema = t.Object(
  {
    completedAt: t.Date({ description: 'When generation of the shipment report was completed.\n' }),
    createdAt: t.Date({ description: 'When generation of the shipment report was started.\n' }),
    totalLocationCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Count of locations over all segment plans in the shipment report.\n',
    }),
    totalSegmentPlanCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Count of segment plans in the shipments report.\n',
    }),
    totalSegmentsCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Count of segments over all segment plans in the shipment report.\n',
    }),
    totalShipmentPlanCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Count of shipment plans in the shipments report.\n',
    }),
    totalShipmentsCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Count of shipments over all shipment plans in the shipment report.\n',
    }),
  },
  { additionalProperties: false },
)

export const GetStatusResponseSchema = t.Object(
  {
    failed: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of devices for which all planned upload operations failed.',
    }),
    fileName: t.Optional(
      t.String({ minLength: 1, maxLength: 50, description: 'The name of the upload file.' }),
    ),
    partiallySucceeded: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of devices for which some upload operations succeeded.',
    }),
    pending: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of devices that are still waiting upload operations to be done.',
    }),
    progress: t.Number({
      minimum: 0,
      maximum: 100,
      description: 'The percentage of the job that was completed at the time of the request.',
    }),
    status: t.UnionEnum(
      ['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'],
      { description: 'Status of the bulk upload.', default: undefined },
    ),
    succeeded: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of devices for which all planned upload operations succeeded.',
    }),
    total: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of devices to be uploaded in this job.',
    }),
    type: t.Optional(
      t.UnionEnum(['create', 'delete'], {
        description: 'Type of bulk job (either `create` or `delete`)',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const GnssTypeSchema = t.UnionEnum(['gps', 'gpsAndGlonass'], {
  description:
    'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
  default: undefined,
})

export const IdsSchema = t.Object(
  {
    locationId: t.Optional(
      t.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Location ID',
      }),
    ),
    segmentId: t.Optional(
      t.String({
        pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Segment ID',
      }),
    ),
    segmentPlanId: t.Optional(
      t.String({
        pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Segment plan ID',
      }),
    ),
    shipmentId: t.Optional(
      t.String({
        pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment ID',
      }),
    ),
    shipmentPlanId: t.Optional(
      t.String({
        pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment plan ID',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IngestSegmentBodySchema = t.Object(
  {
    calculatedEta: t.Optional(t.Date({ description: 'Estimated time of arrival for the segment' })),
    calculatedEtd: t.Optional(
      t.Date({ description: 'Estimated time of departure for the segment' }),
    ),
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: t.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Destination location of this segment',
    }),
    endedAt: t.Optional(t.Date({ description: 'Timestamp indicating when the segment ended' })),
    name: t.String({ maxLength: 50, description: 'Name of the segment' }),
    origin: t.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Origin location of this segment',
    }),
    providedEta: t.Optional(t.Date({ description: 'User provided ETA for the segment' })),
    providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the segment' })),
    startedAt: t.Optional(t.Date({ description: 'Timestamp indicating when the segment started' })),
    status: t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
      description: 'Status of the segment',
      default: undefined,
    }),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'ID of the tracking device that produces data for this segment',
      }),
    ),
    transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
      description: 'Transport mode of the segment',
      default: undefined,
    }),
  },
  { additionalProperties: false, description: 'Last known segments for a shipment' },
)

export const IngestShipmentBodySchema = t.Object(
  {
    segments: t.Optional(
      t.Array(
        t.Object(
          {
            calculatedEta: t.Optional(
              t.Date({ description: 'Estimated time of arrival for the segment' }),
            ),
            calculatedEtd: t.Optional(
              t.Date({ description: 'Estimated time of departure for the segment' }),
            ),
            description: t.Optional(
              t.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            destination: t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Destination location of this segment',
            }),
            endedAt: t.Optional(
              t.Date({ description: 'Timestamp indicating when the segment ended' }),
            ),
            name: t.String({ maxLength: 50, description: 'Name of the segment' }),
            origin: t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Origin location of this segment',
            }),
            providedEta: t.Optional(t.Date({ description: 'User provided ETA for the segment' })),
            providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the segment' })),
            startedAt: t.Optional(
              t.Date({ description: 'Timestamp indicating when the segment started' }),
            ),
            status: t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
              description: 'Status of the segment',
              default: undefined,
            }),
            trackingId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
              description: 'Transport mode of the segment',
              default: undefined,
            }),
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
  { additionalProperties: false, description: 'Last known shipment data' },
)

export const JobIdSchema = t.String({
  pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Bulk upload job ID',
})

export const LicenseInfoResultSchema = t.Object({
  end: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'End of returned block from a list. Default 100.',
    default: 100,
  }),
  licenses: t.Array(
    t.Object({
      appId: t.Optional(t.String({ minLength: 8, description: 'A project application id.' })),
      expired: t.Optional(t.Boolean({ description: 'True if a license has expired.' })),
      expiryDate: t.Optional(t.String({ description: 'A license expiration date.' })),
      features: t.Optional(
        t.Array(t.String(), { description: 'Features supported by the license plan.' }),
      ),
      projectDescription: t.Optional(
        t.String({ minLength: 1, maxLength: 250, description: 'Project description' }),
      ),
      projectHrn: t.Optional(t.String({ pattern: '^hrn:here.*$', description: 'Project HRN' })),
      projectId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        }),
      ),
      projectName: t.Optional(
        t.String({ minLength: 1, maxLength: 50, description: 'Project name' }),
      ),
      quota: t.Optional(
        t.Object({
          provisioning: t.Optional(
            t.Number({ description: 'The number of devices that can still be provisioned.' }),
          ),
        }),
      ),
      realm: t.Optional(t.String({ description: 'Platform application realm.' })),
      type: t.Optional(
        t.UnionEnum(['evaluation', 'commercial', 'platformApp', 'platform'], {
          description: 'A license type.',
          default: undefined,
        }),
      ),
    }),
    { description: 'Developer plan licenses for HERE Tracking' },
  ),
  start: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Start of returned block from a list. Default 0.',
    default: 0,
  }),
  total: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Total number of elements that can be received with current query.',
    default: 0,
  }),
})

export const ListMetadatasResponseSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object(
        {
          completedAt: t.Optional(t.Date({ description: 'Time when data upload was completed' })),
          createdAt: t.Date({ description: 'Time when data upload was created' }),
          dataId: t.String({
            pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Large data object identifier',
          }),
          description: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 1000,
              description: 'Large data object description',
            }),
          ),
          name: t.Optional(
            t.String({ minLength: 1, maxLength: 50, description: 'Large data object name' }),
          ),
          numberOfParts: t.Integer({ maximum: 9007199254740991, description: 'Number of parts' }),
          size: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description: 'Total size of the data in bytes',
            }),
          ),
          status: t.UnionEnum(['preparing', 'pending', 'ongoing', 'completed', 'failed'], {
            description: 'State of the data upload',
            default: undefined,
          }),
          trackingId: t.String({
            minLength: 1,
            maxLength: 50,
            description: 'ID of the device that produced this data',
          }),
        },
        {
          example: {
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
          description: 'Metadata for a large data object',
        },
      ),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { additionalProperties: false },
)

export const ListOfPeriodsSchema = t.Object(
  {
    timestamp: t.Date({ description: 'Timestamp of the beginning of the event\n' }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
    value: t.Number({ description: 'Duration of the event in seconds' }),
  },
  { title: 'event periods' },
)

export const ListPartsResponseSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object(
        {
          md5: t.Optional(
            t.String({
              minLength: 32,
              maxLength: 32,
              description: 'MD5 digest of the data (hexadecimal representation)',
            }),
          ),
          partNumber: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 10000,
              description: 'Part number for a large data object',
            }),
          ),
          size: t.Optional(
            t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Part size in bytes' }),
          ),
          status: t.Optional(
            t.UnionEnum(['pending', 'ongoing', 'completed', 'failed'], {
              description: 'State of the data part upload',
              default: undefined,
            }),
          ),
        },
        {
          example: {
            md5: 'b026324c6904b2a9cb4b88d6d61c81d1',
            partNumber: 1,
            size: 1,
            status: 'completed',
          },
          description: 'Information about uploaded part',
        },
      ),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { additionalProperties: false },
)

export const ListProjectsJobsResponseSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object(
        {
          jobId: t.String({
            pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Bulk upload job ID',
          }),
          status: t.UnionEnum(
            ['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'],
            { description: 'Status of the bulk upload.', default: undefined },
          ),
          type: t.Optional(
            t.UnionEnum(['create', 'delete'], {
              description: 'Type of bulk job (either `create` or `delete`)',
              default: undefined,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { additionalProperties: false },
)

export const LocalDeviceIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'Device id in TC. Either trackingId or shipmentId.',
})

export const ManagerIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'Identifier of the manager.',
})

export const Md5DigestSchema = t.String({
  minLength: 32,
  maxLength: 32,
  description: 'MD5 digest of the data (hexadecimal representation)',
})

export const MediatekEpoConfigSchema = t.Object(
  {
    epoSlice: t.Integer({
      minimum: 1,
      maximum: 10,
      description:
        'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
    }),
    epoType: t.Literal('epo', { description: '3-30 days prediction orbit (ephemeris)' }),
    gnssType: t.UnionEnum(['gps', 'gpsAndGlonass'], {
      description:
        'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
      default: undefined,
    }),
    provider: t.Literal('mediatek', { description: 'Assistance data provider MediaTek' }),
  },
  { title: 'MediaTek 3-30 days prediction orbit' },
)

export const MediatekQepoConfigSchema = t.Object(
  {
    epoType: t.Literal('qepo', { description: '6-hour prediction orbit (ephemeris)' }),
    gnssType: t.UnionEnum(['gps', 'gpsAndGlonass'], {
      description:
        'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
      default: undefined,
    }),
    provider: t.Literal('mediatek', { description: 'Assistance data provider MediaTek' }),
  },
  { title: 'MediaTek 6-hour prediction orbit' },
)

export const MetadataItemSchema = t.Object(
  {
    completedAt: t.Optional(t.Date({ description: 'Time when data upload was completed' })),
    createdAt: t.Date({ description: 'Time when data upload was created' }),
    dataId: t.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
    description: t.Optional(
      t.String({ minLength: 1, maxLength: 1000, description: 'Large data object description' }),
    ),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 50, description: 'Large data object name' }),
    ),
    numberOfParts: t.Integer({ maximum: 9007199254740991, description: 'Number of parts' }),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Total size of the data in bytes',
      }),
    ),
    status: t.UnionEnum(['preparing', 'pending', 'ongoing', 'completed', 'failed'], {
      description: 'State of the data upload',
      default: undefined,
    }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'ID of the device that produced this data',
    }),
  },
  {
    example: {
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
    description: 'Metadata for a large data object',
  },
)

export const MetricSchema = t.UnionEnum(
  [
    'shipmentPlanPunctualityAtOrigin',
    'shipmentPlanPunctualityAtDestination',
    'segmentPlanPunctualityAtOrigin',
    'segmentPlanPunctualityAtDestination',
    'shipmentPunctualityAtOrigin',
    'shipmentPunctualityAtDestination',
    'segmentPunctualityAtOrigin',
    'segmentPunctualityAtDestination',
    'locationDwelling',
  ],
  { default: undefined },
)

export const MetricStatisticsSchema = t.Object(
  {
    avg: t.Optional(t.Number({ description: 'Average value taken over metric values.\n' })),
    val: t.Optional(t.Number({ description: 'Value of a metric.\n' })),
  },
  { additionalProperties: false },
)

export const NameSchema = t.String({ maxLength: 50 })

export const NumberOfPartsSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'Number of parts',
})

export const OriginSchema = t.String({
  pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Origin location of this segment',
})

export const Paginated1000ResponseCountSchema = t.Integer({
  minimum: 0,
  maximum: 1000,
  description: 'Number of items returned in the response',
})

export const Paginated1000ResponseLimitSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
  description: 'Maximum number of items as specified in request',
})

export const PaginatedResponseTotalSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'Total number of items',
})

export const PartItemSchema = t.Object(
  {
    md5: t.Optional(
      t.String({
        minLength: 32,
        maxLength: 32,
        description: 'MD5 digest of the data (hexadecimal representation)',
      }),
    ),
    partNumber: t.Optional(
      t.Integer({ minimum: 1, maximum: 10000, description: 'Part number for a large data object' }),
    ),
    size: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Part size in bytes' }),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'ongoing', 'completed', 'failed'], {
        description: 'State of the data part upload',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      md5: 'b026324c6904b2a9cb4b88d6d61c81d1',
      partNumber: 1,
      size: 1,
      status: 'completed',
    },
    description: 'Information about uploaded part',
  },
)

export const PartNumberSchema = t.Integer({
  minimum: 1,
  maximum: 10000,
  description: 'Part number for a large data object',
})

export const PartSizeSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'Part size in bytes',
})

export const PartStatusSchema = t.UnionEnum(['pending', 'ongoing', 'completed', 'failed'], {
  description: 'State of the data part upload',
  default: undefined,
})

export const PartiallySucceededSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The number of devices for which some upload operations succeeded.',
})

export const PendingSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The number of devices that are still waiting upload operations to be done.',
})

export const PlanFromBodySchema = t.Object(
  {
    autoStart: t.Optional(
      t.Boolean({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        default: true,
      }),
    ),
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
    ruleIds: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    segments: t.Array(
      t.Object(
        {
          description: t.Optional(
            t.String({ maxLength: 1000, description: 'Description of the segment' }),
          ),
          destination: t.String({
            pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Destination location of this segment',
          }),
          durationS: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description: 'Segment duration in seconds.',
            }),
          ),
          name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
          origin: t.String({
            pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Origin location of this segment',
          }),
          trackingId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description: 'ID of the tracking device that produces data for this segment',
            }),
          ),
          transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
            description: 'Transport mode of the segment',
            default: undefined,
          }),
        },
        {
          additionalProperties: false,
          example: {
            description: 'From factory to port',
            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            durationS: 28800,
            name: 'Truck transport',
            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
          description: 'A segment of a shipment.',
        },
      ),
      {
        minItems: 1,
        maxItems: 20,
        description: 'Array of objects each defining the origin and destination of the segment',
      },
    ),
    subShipment: t.Optional(
      t.Boolean({ description: 'Flag telling if shipment is a subShipment.', default: false }),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'From new',
  },
)

export const PlanFromShipmentIdSchema = t.Object(
  {
    options: t.Optional(
      t.Object(
        {
          calculateDurationsFrom: t.Optional(
            t.UnionEnum(['actuals', 'providedEstimate', 'calculatedEstimate'], {
              description:
                'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
              default: undefined,
            }),
          ),
          copyTrackingIds: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
              default: false,
            }),
          ),
        },
        { description: 'Optional parameters for plan creation' },
      ),
    ),
    shipmentId: t.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
  },
  {
    additionalProperties: false,
    example: {
      options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
      shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
    },
    title: 'From existing',
  },
)

export const PolygonSchema = t.Object(
  {
    floor: t.Optional(
      t.Object(
        {
          id: t.String({ minLength: 1, maxLength: 100, description: 'The building ID' }),
          level: t.Optional(
            t.Number({
              minimum: -999,
              maximum: 999,
              description: 'The floor of the geofence in integer format',
            }),
          ),
          name: t.String({ minLength: 1, maxLength: 255, description: 'The building name' }),
        },
        { description: 'The building associated with the geofence' },
      ),
    ),
    points: t.Array(
      t.Object({
        lat: t.Number({
          minimum: -90,
          maximum: 90,
          description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        }),
        lng: t.Number({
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
)

export const PostRequestBodySchema = t.Object({
  end: t.Date({
    description:
      'End date of the report period. The end date should be greater than the start date.',
  }),
  ruleId: t.String({ format: 'uuid', description: 'Rule ID of a dwelling or detention rule.' }),
  start: t.Date({
    description:
      'Start date and time of the report period. When getting reports per interval, this timestamp\ndefines the start of the interval day, week or month.\n\nFor example, to make the report week start on Monday midnight 1st March 2021 in timezone UTC+1:00,\nset the `start` parameter to be `2021-02-28T23:00:00.000Z` (GMT). Now when getting interval reports,\nthe first week would contain data between `2021-02-28T23:00:00.000Z` and `2021-03-07T23:00:00.000Z` (GMT).\n',
  }),
})

export const PostResponseBodySchema = t.Object({
  reportId: t.String({
    pattern: '^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
    minLength: 1,
    maxLength: 50,
    description: 'Report ID',
  }),
})

export const ProgressSchema = t.Number({
  minimum: 0,
  maximum: 100,
  description: 'The percentage of the job that was completed at the time of the request.',
})

export const ProjectIdsSchema = t.Array(
  t.String({
    minLength: 1,
    maxLength: 50,
    description:
      'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
  }),
  { minItems: 1, maxItems: 20, uniqueItems: true, description: 'Project id list' },
)

export const ProjectTypeSchema = t.UnionEnum(['indoor', 'tracking', 'trackingAzure', 'lastmile'], {
  description: 'Project type',
  default: undefined,
})

export const ProjectTypesSchema = t.Array(
  t.UnionEnum(['indoor', 'tracking', 'trackingAzure', 'lastmile'], {
    description: 'Project type',
    default: undefined,
  }),
  { minItems: 1, maxItems: 4, uniqueItems: true, description: 'Project types array' },
)

export const ProviderMediatekSchema = t.Literal('mediatek', {
  description: 'Assistance data provider MediaTek',
})

export const ProvisionedAndClaimedDeviceSchema = t.Object(
  {
    deviceId: t.String({ description: 'A newly created device ID.' }),
    deviceSecret: t.Optional(
      t.String({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      }),
    ),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
      deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
      trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
    },
    description: 'A JSON object containing the newly created device credentials',
  },
)

export const ProvisionedDeviceSchema = t.Object(
  {
    deviceId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'A newly created device ID. A physical device license is a pair of `deviceId` and `deviceSecret` credentials.',
    }),
    deviceSecret: t.String({
      description:
        'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
    }),
  },
  {
    additionalProperties: false,
    example: {
      deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
      deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
    },
    description: 'A JSON object containing the newly created device credentials',
  },
)

export const ProvisionedDevicesResultsSchema = t.Intersect(
  [
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Array(
        t.Object(
          {
            appId: t.Optional(
              t.String({
                description:
                  'Virtual device application ID, only present when the device is virtual',
              }),
            ),
            deviceId: t.String({ description: 'The provisioned device ID' }),
            externalId: t.Optional(
              t.String({
                description: 'Virtual device external ID, only present when the device is virtual',
              }),
            ),
            timestamp: t.Integer({
              maximum: 9007199254740991,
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
    example: {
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
  },
)

export const RangeCountSchema = t.Intersect(
  [
    t.Object({
      ABOVE_RANGE: t.Number({ description: 'Number of devices currently in this event state.\n' }),
      BELOW_RANGE: t.Number({ description: 'Number of devices currently in this event state.\n' }),
      IN_RANGE: t.Number({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: t.UnionEnum(['battery', 'humidity', 'pressure', 'temperature'], {
        default: undefined,
      }),
    }),
    t.Object({
      ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
      total: t.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { title: 'battery, humidity, pressure, temperature' },
)

export const RegisterRequestBodyV3Schema = t.Object({
  channelType: t.UnionEnum(['webhook', 'email', 'browserPull'], {
    description: 'The type of notification channel.',
    default: undefined,
  }),
  eventSource: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'The event source rule type.\n', default: undefined },
    ),
  ),
  eventType: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description:
          'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
        default: undefined,
      },
    ),
  ),
  initialState: t.Optional(
    t.Boolean({
      description:
        'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
    }),
  ),
  ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
  url: t.Optional(
    t.String({ description: 'A webhook URL that will receive notifications POST requests.\n' }),
  ),
})

export const RegisterResponseBodyV3Schema = t.Object({
  registration: t.Optional(
    t.Union([
      t.Object(
        {
          channelId: t.String({ format: 'uuid', description: 'channel ID\n' }),
          channelType: t.Literal('webhook'),
          eventSource: t.Optional(
            t.UnionEnum(
              [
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
              ],
              { description: 'The event source rule type.\n', default: undefined },
            ),
          ),
          eventType: t.Optional(
            t.UnionEnum(
              [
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
              ],
              {
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                default: undefined,
              },
            ),
          ),
          initialState: t.Optional(
            t.Boolean({
              description:
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            }),
          ),
          ruleId: t.Optional(
            t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          ),
          url: t.String({
            description: 'A URL for webhook notifications capable of receiving POST requests.\n',
          }),
        },
        { title: 'webhook' },
      ),
      t.Object(
        {
          channelId: t.String({ format: 'uuid', description: 'channel ID\n' }),
          channelType: t.Literal('email'),
          emailBounce: t.Optional(
            t.Boolean({
              description:
                "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
            }),
          ),
          eventSource: t.Optional(
            t.UnionEnum(
              [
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
              ],
              { description: 'The event source rule type.\n', default: undefined },
            ),
          ),
          eventType: t.Optional(
            t.UnionEnum(
              [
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
              ],
              {
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                default: undefined,
              },
            ),
          ),
          initialState: t.Optional(
            t.Boolean({
              description:
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            }),
          ),
          ruleId: t.Optional(
            t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          ),
          userId: t.String({
            pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'User Id.\n',
          }),
        },
        { title: 'email' },
      ),
      t.Object(
        {
          channelId: t.String({ format: 'uuid', description: 'channel ID\n' }),
          channelType: t.Literal('browserPull'),
          eventSource: t.Optional(
            t.UnionEnum(
              [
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
              ],
              { description: 'The event source rule type.\n', default: undefined },
            ),
          ),
          eventType: t.Optional(
            t.UnionEnum(
              [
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
              ],
              {
                description:
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                default: undefined,
              },
            ),
          ),
          initialState: t.Optional(
            t.Boolean({
              description:
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            }),
          ),
          ruleId: t.Optional(
            t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
          ),
          userId: t.String({
            pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'User Id.\n',
          }),
        },
        { title: 'browser pull' },
      ),
    ]),
  ),
})

export const RegistrationInfoSchema = t.Union([
  t.Object(
    {
      channelId: t.String({ format: 'uuid', description: 'channel ID\n' }),
      channelType: t.Literal('webhook'),
      eventSource: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'The event source rule type.\n', default: undefined },
        ),
      ),
      eventType: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
            default: undefined,
          },
        ),
      ),
      initialState: t.Optional(
        t.Boolean({
          description:
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        }),
      ),
      ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
      url: t.String({
        description: 'A URL for webhook notifications capable of receiving POST requests.\n',
      }),
    },
    { title: 'webhook' },
  ),
  t.Object(
    {
      channelId: t.String({ format: 'uuid', description: 'channel ID\n' }),
      channelType: t.Literal('email'),
      emailBounce: t.Optional(
        t.Boolean({
          description:
            "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
        }),
      ),
      eventSource: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'The event source rule type.\n', default: undefined },
        ),
      ),
      eventType: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
            default: undefined,
          },
        ),
      ),
      initialState: t.Optional(
        t.Boolean({
          description:
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        }),
      ),
      ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
      userId: t.String({
        pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'User Id.\n',
      }),
    },
    { title: 'email' },
  ),
  t.Object(
    {
      channelId: t.String({ format: 'uuid', description: 'channel ID\n' }),
      channelType: t.Literal('browserPull'),
      eventSource: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'The event source rule type.\n', default: undefined },
        ),
      ),
      eventType: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
            default: undefined,
          },
        ),
      ),
      initialState: t.Optional(
        t.Boolean({
          description:
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        }),
      ),
      ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
      userId: t.String({
        pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'User Id.\n',
      }),
    },
    { title: 'browser pull' },
  ),
])

export const RemoveExternalDeviceBatchSchema = t.Object({
  externalDeviceIds: t.Optional(
    t.Array(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Identifier of the device on the external cloud.',
      }),
      { minItems: 1, maxItems: 100 },
    ),
  ),
})

export const RemoveFromConnectorOnlySchema = t.Boolean({
  description:
    'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
  default: false,
})

export const ReportIdSchema = t.String({
  pattern: '^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  minLength: 1,
  maxLength: 50,
  description: 'Report ID',
})

export const ReportItemsSchema = t.Union([
  t.Object(
    {
      timestamp: t.Date({ description: 'Timestamp of the beginning of the interval\n' }),
      value: t.Number({
        description:
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      }),
    },
    { title: 'timestamp-value' },
  ),
  t.Object(
    {
      trackingId: t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Tracking ID on which the `value` is calculated\n',
      }),
      value: t.Number({
        description:
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      }),
    },
    { title: 'trackingId-value' },
  ),
  t.Object(
    {
      geofenceId: t.String({
        format: 'uuid',
        description: 'Geofence ID on which the `value` is calculated\n',
      }),
      value: t.Number({
        description:
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      }),
    },
    { title: 'geofenceId-value' },
  ),
  t.Object(
    {
      timestamp: t.Date({ description: 'Timestamp of the beginning of the event\n' }),
      trackingId: t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
      value: t.Number({ description: 'Duration of the event in seconds' }),
    },
    { title: 'event periods' },
  ),
])

export const RequestBodyProjectFeaturesSchema = t.Union([
  t.Object({
    data: t.Optional(t.Object({}, { description: 'Object describing project features' })),
  }),
  t.Object({
    indoorPositioning: t.Optional(
      t.Boolean({
        description:
          'Flag telling if indoor positioning is enabled. Can be updated only by a HITA user.',
      }),
    ),
  }),
])

export const RequestBodyResourcesSchema = t.Object(
  {
    filters: t.Array(
      t.Union([
        t.Object(
          { key: t.UnionEnum(['onlyShipments', 'onlyShipmentPlans'], { default: undefined }) },
          { additionalProperties: false },
        ),
        t.Object(
          {
            key: t.String({ minLength: 1, description: 'aliasType|labelKey' }),
            storage: t.UnionEnum(['aliases', 'labels'], { default: undefined }),
            value: t.String({ minLength: 1, description: 'value with wildcards' }),
          },
          { additionalProperties: false },
        ),
      ]),
      { minItems: 1, maxItems: 10 },
    ),
  },
  { additionalProperties: false },
)

export const RequestLoginSchema = t.Object(
  {
    email: t.String({ minLength: 1, description: 'The email address of the user' }),
    password: t.String({ minLength: 1, description: 'The password of the user' }),
    realm: t.Optional(
      t.String({ minLength: 1, description: 'A case-insensitive requested realm ID' }),
    ),
  },
  {
    description:
      "An object containing user's email address, password and (optionally) requested realm ID.",
  },
)

export const RequestRefreshSchema = t.Object(
  {
    accessToken: t.String({
      minLength: 1,
      description: 'The access token obtained in a previous login',
    }),
    refreshToken: t.String({
      minLength: 1,
      description: 'The refresh token obtained in a previous login',
    }),
  },
  { description: 'An object containing an accessToken and a refreshToken' },
)

export const RequestRetrieveBatchSchema = t.Array(
  t.String({
    minLength: 1,
    maxLength: 50,
    description:
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
  }),
  {
    minItems: 1,
    maxItems: 100,
    example: [
      'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
      'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85',
    ],
    description: 'An array of trackingIds of devices',
  },
)

export const RequestTokenExchangeSchema = t.Object(
  {
    accessToken: t.String({
      minLength: 1,
      description: 'HERE Account user access token, obtained from login endpoint.',
    }),
    scope: t.String({
      minLength: 1,
      description:
        'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
    }),
  },
  {
    example: {
      accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
      scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
    },
    description: 'An object containing user access token and requested scope of the access token.',
  },
)

export const ResourceIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
})

export const ResourceTypeSchema = t.UnionEnum(
  ['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'],
  { description: 'The resource type, for example "device", "geofence".', default: undefined },
)

export const ResponseAliasesSchema = t.Intersect(
  [
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Optional(
        t.Object(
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
    example: {
      data: {
        cargoId: ['123-456'],
        engines: ['de7a0e9a-2e86-11e8-b20f-6c400892e894', 'dfee3968-2e86-11e8-b4e0-6c400892e894'],
      },
    },
  },
)

export const ResponseAllAliasesSchema = t.Intersect(
  [
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            aliases: t.Object(
              {},
              {
                description:
                  'A map of key-value pairs where the key is the type of the alias\nand the value is an array of externalIds.\n',
              },
            ),
            trackingId: t.String(),
          }),
        ),
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const ResponseAllLocationsSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object(
        {
          address: t.Optional(
            t.Object(
              {
                city: t.Optional(t.String({ maxLength: 100, description: 'City' })),
                country: t.Optional(t.String({ maxLength: 100, description: 'Country' })),
                postalCode: t.Optional(t.String({ maxLength: 10, description: 'Postal code' })),
                state: t.Optional(t.String({ maxLength: 100, description: 'State' })),
                street: t.Optional(t.String({ maxLength: 100, description: 'Street address' })),
              },
              { description: 'Location address.' },
            ),
          ),
          description: t.Optional(
            t.String({ maxLength: 1000, description: 'Description of the location.' }),
          ),
          externalLocationId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 100,
              description: 'External location id in external cloud',
            }),
          ),
          geofenceId: t.Optional(
            t.String({
              format: 'uuid',
              description:
                'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
            }),
          ),
          location: t.Optional(
            t.Object(
              {
                lat: t.Number({
                  minimum: -90,
                  maximum: 90,
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: t.Number({
                  minimum: -180,
                  maximum: 180,
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
              },
              { description: 'Location coordinates.' },
            ),
          ),
          locationId: t.String({
            pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Location ID',
          }),
          name: t.Optional(t.String({ maxLength: 50, description: 'Name of the location.' })),
        },
        {
          additionalProperties: false,
          example: {
            description: 'Rostock Port Hafenbecken C',
            geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
            location: { lat: 54.155147, lng: 12.12204 },
            locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
            name: 'Rostock Port',
          },
          description: 'Location object body.',
        },
      ),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    total: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total number of locations for query' }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAllShadowsV4Schema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 1000,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object({
        appId: t.Optional(
          t.String({
            minLength: 8,
            description: 'Virtual device application ID, only present when the device is virtual',
          }),
        ),
        externalId: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 50,
            description: 'Virtual device external ID, only present when the device is virtual',
          }),
        ),
        shadow: t.Object({
          desired: t.Object(
            {
              payload: t.Optional(
                t.Object(
                  {},
                  { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                ),
              ),
              system: t.Optional(
                t.Object(
                  {
                    detectOutliers: t.Optional(
                      t.Boolean({
                        description: 'A boolean value that sets outlier detection on or off',
                      }),
                    ),
                    disableTracking: t.Optional(
                      t.Object(
                        {
                          periods: t.Optional(
                            t.Array(
                              t.Object({
                                begin: t.Optional(
                                  t.Date({
                                    description:
                                      'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                  }),
                                ),
                                end: t.Optional(
                                  t.Date({
                                    description:
                                      'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                  }),
                                ),
                              }),
                              {
                                minItems: 0,
                                maxItems: 1,
                                title: 'Array of periods',
                                description:
                                  'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                              },
                            ),
                          ),
                          position: t.Optional(
                            t.Union(
                              [
                                t.Literal('all', {
                                  title: 'all positioning',
                                  description:
                                    'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                }),
                                t.Array(
                                  t.UnionEnum(
                                    [
                                      'bt',
                                      'country',
                                      'gsm',
                                      'wcdma',
                                      'tdscdma',
                                      'lte',
                                      'cdma',
                                      'wlan',
                                      'gps',
                                    ],
                                    {
                                      description:
                                        'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                      default: undefined,
                                    },
                                  ),
                                  { minItems: 1, title: 'specified positioning methods' },
                                ),
                                t.Literal('', {
                                  title: 're-enable',
                                  description:
                                    'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                }),
                              ],
                              { description: 'Define position methods to be disabled' },
                            ),
                          ),
                          sensors: t.Optional(
                            t.Union(
                              [
                                t.Literal('all', {
                                  title: 'all sensors',
                                  description:
                                    'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                }),
                                t.Array(
                                  t.UnionEnum(
                                    [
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
                                    ],
                                    {
                                      description:
                                        'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                      default: undefined,
                                    },
                                  ),
                                  { minItems: 1, title: 'specified sensors' },
                                ),
                                t.Literal('', {
                                  title: 're-enable',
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
                    lastModifiedGeofenceTimestamp: t.Date({
                      description:
                        "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                    }),
                    rate: t.Optional(
                      t.Object(
                        {
                          distanceM: t.Optional(
                            t.Number({
                              minimum: 0,
                              description:
                                'Send an update if the device has moved farther than the specified distance in meters',
                            }),
                          ),
                          sampleMs: t.Optional(
                            t.Number({
                              minimum: 0,
                              description: 'The rate at which to sample signals in milliseconds',
                            }),
                          ),
                          sendMs: t.Optional(
                            t.Number({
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
                    sensorAlarmConfig: t.Optional(
                      t.Object(
                        {
                          alertAccelerationGMax: t.Optional(
                            t.Number({
                              description: 'An upper threshold value for acceleration in g-forces.',
                            }),
                          ),
                          alertAccelerationGMin: t.Optional(
                            t.Number({
                              description: 'A lower threshold value for acceleration in g-forces.',
                            }),
                          ),
                          alertBatteryLevelPMax: t.Optional(
                            t.Number({
                              description: 'An upper threshold value for battery level percentage.',
                            }),
                          ),
                          alertBatteryLevelPMin: t.Optional(
                            t.Number({
                              description: 'A lower threshold value for battery level percentage.',
                            }),
                          ),
                          alertPressureHpaMax: t.Optional(
                            t.Number({
                              description: 'An upper threshold value for pressure in hectopascals.',
                            }),
                          ),
                          alertPressureHpaMin: t.Optional(
                            t.Number({
                              description: 'A lower threshold value for pressure in hectopascals.',
                            }),
                          ),
                          alertRelativeHumidityMax: t.Optional(
                            t.Number({
                              description:
                                'An upper threshold value for relative humidity percentage.',
                            }),
                          ),
                          alertRelativeHumidityMin: t.Optional(
                            t.Number({
                              description:
                                'A lower threshold value for relative humidity percentage.',
                            }),
                          ),
                          alertTemperatureCMax: t.Optional(
                            t.Number({
                              description:
                                'An upper threshold value for temperature in degrees Celsius.',
                            }),
                          ),
                          alertTemperatureCMin: t.Optional(
                            t.Number({
                              description:
                                'A lower threshold value for temperature in degrees Celsius.',
                            }),
                          ),
                          alertTiltDegreeMax: t.Optional(
                            t.Number({
                              description: 'An upper threshold value for tilt in degrees.',
                            }),
                          ),
                          alertTiltDegreeMin: t.Optional(
                            t.Number({
                              description: 'A lower threshold value for tilt in degrees.',
                            }),
                          ),
                          isAttachAlertEnabled: t.Optional(
                            t.Boolean({
                              description: 'True if attach sensor alert in device is enabled.',
                              default: false,
                            }),
                          ),
                          isTamperAlertEnabled: t.Optional(
                            t.Boolean({
                              description: 'True if tamper sensor alert in device is enabled.',
                              default: false,
                            }),
                          ),
                        },
                        { description: 'The device sensors alarm configuration.\n' },
                      ),
                    ),
                    sensorLoggingConfigurations: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            samplingFrequency: t.Optional(
                              t.Number({
                                minimum: 1,
                                description:
                                  'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                              }),
                            ),
                            type: t.UnionEnum(
                              ['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'],
                              {
                                description: 'Type of single sensor logging configuration',
                                default: undefined,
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
                    sensorLoggingEnabled: t.Optional(
                      t.Boolean({ description: 'Flag that sets sensor logging on or off' }),
                    ),
                    stateVersion: t.Integer({
                      minimum: 0,
                      maximum: 9007199254740991,
                      description:
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    }),
                    syncGeofences: t.Optional(
                      t.Boolean({
                        description: 'A boolean value that sets efficient geofencing on or off',
                      }),
                    ),
                    wlanConfigurations: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            password: t.Optional(
                              t.String({
                                minLength: 8,
                                maxLength: 63,
                                description:
                                  "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                              }),
                            ),
                            securityMode: t.UnionEnum(['none', 'wpa2psk'], {
                              description: 'Selected security mode',
                              default: undefined,
                            }),
                            ssid: t.String({
                              minLength: 1,
                              maxLength: 32,
                              description:
                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                            }),
                            ssidIsHidden: t.Optional(
                              t.Boolean({ description: 'Flag that informs if SSID is hidden' }),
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
                    wlanConnectivityEnabled: t.Optional(
                      t.Boolean({
                        description: 'A boolean value that sets wlan connectivity on or off',
                      }),
                    ),
                  },
                  { description: 'Contains device configuration settings.\n' },
                ),
              ),
              timestamp: t.Optional(
                t.Date({ description: 'The time of the last update to the desired shadow.\n' }),
              ),
            },
            { description: 'The desired shadow of the device.\n' },
          ),
          reported: t.Object(
            {
              payload: t.Optional(
                t.Object(
                  {},
                  { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                ),
              ),
              position: t.Optional(
                t.Object(
                  {
                    accuracy: t.Number({
                      minimum: 0,
                      description:
                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                    alt: t.Optional(
                      t.Number({
                        description:
                          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                      }),
                    ),
                    altaccuracy: t.Optional(
                      t.Number({
                        minimum: 0,
                        description:
                          "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                    ),
                    confidence: t.Optional(
                      t.Integer({
                        minimum: 50,
                        maximum: 95,
                        description:
                          'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                      }),
                    ),
                    floor: t.Optional(
                      t.Object(
                        {
                          id: t.String({ description: 'The building id' }),
                          level: t.Number({
                            minimum: -999,
                            maximum: 999,
                            description: 'The floor in the building in integer format',
                          }),
                          name: t.String({ description: 'The building name' }),
                        },
                        { description: 'The building where the measurements were taken' },
                      ),
                    ),
                    heading: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 359,
                        description:
                          'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                      }),
                    ),
                    lat: t.Number({
                      minimum: -90,
                      maximum: 90,
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                    lng: t.Number({
                      minimum: -180,
                      maximum: 180,
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                    satellitecount: t.Optional(
                      t.Integer({
                        minimum: 1,
                        maximum: 50,
                        description:
                          "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                      }),
                    ),
                    speed: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 9007199254740991,
                        description:
                          'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                      }),
                    ),
                    timestamp: t.Optional(t.Date({ description: 'Timestamp of the position' })),
                    type: t.Optional(
                      t.String({
                        description:
                          "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                      }),
                    ),
                    wlancount: t.Optional(
                      t.Integer({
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
              system: t.Optional(
                t.Object(
                  {
                    client: t.Optional(
                      t.Object(
                        {
                          accelerometerSensorRange: t.Optional(
                            t.Array(t.Integer({ minimum: -1000, maximum: 1000 }), {
                              maxItems: 5,
                              description:
                                'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                            }),
                          ),
                          diagnosticscode: t.Optional(
                            t.Number({ description: 'Device diagnostics code.' }),
                          ),
                          diskquota: t.Optional(
                            t.Number({
                              minimum: 0,
                              description: 'Available disk quota in kilobytes.',
                            }),
                          ),
                          firmware: t.Optional(
                            t.String({
                              minLength: 1,
                              maxLength: 150,
                              description: 'Device firmware version information',
                            }),
                          ),
                          hasAccelerometerSensor: t.Optional(
                            t.Boolean({
                              description: 'True if a device has a sensor to measure acceleration.',
                            }),
                          ),
                          hasAttachSensor: t.Optional(
                            t.Boolean({
                              description:
                                'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                            }),
                          ),
                          hasHumiditySensor: t.Optional(
                            t.Boolean({
                              description: 'True if a device has a sensor to measure humidity.',
                            }),
                          ),
                          hasNoBattery: t.Optional(
                            t.Boolean({ description: 'False if a device has a battery.' }),
                          ),
                          hasPressureSensor: t.Optional(
                            t.Boolean({
                              description: 'True if a device has a sensor to measure pressure.',
                            }),
                          ),
                          hasTamperSensor: t.Optional(
                            t.Boolean({
                              description:
                                'True if a device has a sensor to detect if device is disassembled.',
                            }),
                          ),
                          hasTemperatureSensor: t.Optional(
                            t.Boolean({
                              description: 'True if a device has a sensor to measure temperature.',
                            }),
                          ),
                          homenetwork: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  mcc: t.Optional(
                                    t.Integer({
                                      minimum: 200,
                                      maximum: 999,
                                      description: 'Mobile Country Code',
                                    }),
                                  ),
                                  mnc: t.Optional(
                                    t.Integer({
                                      minimum: 0,
                                      maximum: 999,
                                      description: 'Mobile Network Code',
                                    }),
                                  ),
                                  nid: t.Optional(
                                    t.Integer({
                                      minimum: 0,
                                      maximum: 65535,
                                      description: 'Network Id, NID',
                                    }),
                                  ),
                                  sid: t.Optional(
                                    t.Integer({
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
                          manufacturer: t.Optional(
                            t.String({
                              minLength: 2,
                              maxLength: 50,
                              description: 'Manufacturer of the device (hardware)',
                            }),
                          ),
                          model: t.Optional(
                            t.String({
                              minLength: 1,
                              maxLength: 50,
                              description: 'Model of the device (hardware)',
                            }),
                          ),
                          modules: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  firmwareVersion: t.Optional(
                                    t.String({
                                      minLength: 3,
                                      maxLength: 60,
                                      description: 'Installed firmware version',
                                    }),
                                  ),
                                  manufacturer: t.Optional(
                                    t.String({
                                      minLength: 2,
                                      maxLength: 50,
                                      description: 'Manufacturer name',
                                    }),
                                  ),
                                  model: t.Optional(
                                    t.String({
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
                          name: t.Optional(
                            t.String({
                              minLength: 3,
                              maxLength: 50,
                              description: 'Name of the client software accessing the HERE API',
                            }),
                          ),
                          platform: t.Optional(
                            t.String({
                              minLength: 3,
                              maxLength: 50,
                              description:
                                'Software platform information of the device, for example operating system name and version.',
                            }),
                          ),
                          version: t.Optional(
                            t.String({
                              minLength: 3,
                              maxLength: 60,
                              description:
                                'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                            }),
                          ),
                        },
                        {
                          example: {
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
                          description: 'Information about the client device.\n',
                        },
                      ),
                    ),
                    computed: t.Optional(
                      t.Object(
                        {
                          lastMovedTimestamp: t.Optional(
                            t.Date({
                              description:
                                'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            }),
                          ),
                          moving: t.Optional(
                            t.Boolean({
                              description:
                                'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            }),
                          ),
                          online: t.Optional(
                            t.Boolean({
                              description:
                                "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                            }),
                          ),
                          outlier: t.Optional(
                            t.Object(
                              {
                                correctedPosition: t.Optional(
                                  t.Object(
                                    {
                                      accuracy: t.Number({
                                        minimum: 0,
                                        description:
                                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                      }),
                                      lat: t.Number({
                                        minimum: -90,
                                        maximum: 90,
                                        description:
                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                      }),
                                      lng: t.Number({
                                        minimum: -180,
                                        maximum: 180,
                                        description:
                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                      }),
                                      timestamp: t.Optional(
                                        t.Date({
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
                                reason: t.String({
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
                    iccid: t.Optional(
                      t.String({
                        minLength: 18,
                        maxLength: 22,
                        description: 'SIM card integrated circuit card identifier (ICCID)',
                      }),
                    ),
                    imsi: t.Optional(
                      t.String({
                        pattern: '^[0-9]{1,15}$',
                        example: '123456789012345',
                        description: "The IMSI of the device's SIM card.\n",
                      }),
                    ),
                    mode: t.Optional(
                      t.UnionEnum(['unknown', 'normal', 'flight', 'transport', 'sleep'], {
                        description:
                          "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                        default: undefined,
                      }),
                    ),
                    phoneNumber: t.Optional(
                      t.String({
                        pattern: '^\\+[1-9]\\d{1,14}$',
                        example: '+491234567890',
                        description:
                          'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                      }),
                    ),
                    reportedSensorData: t.Optional(
                      t.Object(
                        {
                          accelerationG: t.Optional(
                            t.Number({
                              minimum: -100,
                              maximum: 100,
                              description: 'A g-force value of acceleration.',
                            }),
                          ),
                          batteryIsCharging: t.Optional(
                            t.Boolean({ description: 'True if device battery is charging.' }),
                          ),
                          batteryLevel: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 100,
                              description: 'A value of percentage battery level.',
                            }),
                          ),
                          deviceIsAttached: t.Optional(
                            t.Boolean({ description: 'True if device is attached to an object.' }),
                          ),
                          deviceIsStationary: t.Optional(
                            t.Boolean({ description: "True if device hasn't detected movement." }),
                          ),
                          deviceIsTampered: t.Optional(
                            t.Boolean({ description: 'True if device is tampered.' }),
                          ),
                          pressureHpa: t.Optional(
                            t.Number({
                              minimum: 300,
                              maximum: 1500,
                              description: 'A value of pressure in hectopascal.',
                            }),
                          ),
                          relativeHumidity: t.Optional(
                            t.Number({
                              minimum: 0,
                              maximum: 100,
                              description: 'A value of relative humidity in percent.',
                            }),
                          ),
                          temperatureC: t.Optional(
                            t.Number({
                              minimum: -70,
                              maximum: 100,
                              description: 'A value of temperature in celcius.',
                            }),
                          ),
                          tiltDegree: t.Optional(
                            t.Number({ description: 'A value of tilt in degrees.' }),
                          ),
                        },
                        {
                          description:
                            'The last known device sensor data reported by the device.\n',
                        },
                      ),
                    ),
                    stateVersion: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 9007199254740991,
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
              timestamp: t.Optional(
                t.Date({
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
        trackingId: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 50,
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        ),
      }),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 1000,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseAllShipmentPlansSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object(
        {
          autoStart: t.Optional(
            t.Boolean({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              default: true,
            }),
          ),
          createdAt: t.Optional(
            t.Date({ description: 'Timestamp indicating when the shipment plan has been created' }),
          ),
          description: t.Optional(
            t.String({ maxLength: 1000, description: 'Description of the shipment' }),
          ),
          name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
          ruleIds: t.Optional(
            t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
              maxItems: 10,
              description: 'Array of `ruleId`s to associate with the shipment',
            }),
          ),
          segments: t.Array(
            t.Object(
              {
                description: t.Optional(
                  t.String({ maxLength: 1000, description: 'Description of the segment' }),
                ),
                destination: t.Optional(
                  t.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Destination location of this segment',
                  }),
                ),
                durationS: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'Segment duration in seconds.',
                  }),
                ),
                name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
                origin: t.Optional(
                  t.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Origin location of this segment',
                  }),
                ),
                segmentPlanId: t.Optional(
                  t.String({
                    pattern:
                      '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Segment plan ID',
                  }),
                ),
                trackingId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                  }),
                ),
                transportMode: t.Optional(
                  t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
                    description: 'Transport mode of the segment',
                    default: undefined,
                  }),
                ),
              },
              {
                additionalProperties: false,
                example: {
                  description: 'From factory to port',
                  destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                  durationS: 28800,
                  name: 'Truck transport',
                  origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                  segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                  transportMode: 'truck',
                },
                description: 'Segment plan details',
              },
            ),
            {
              minItems: 1,
              maxItems: 20,
              description:
                'Array of objects each defining the origin and destination of the segment',
            },
          ),
          shipmentPlanId: t.String({
            pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment plan ID',
          }),
          subShipment: t.Optional(
            t.Boolean({
              description: 'Flag telling if shipment is a subShipment.',
              default: false,
            }),
          ),
        },
        {
          additionalProperties: false,
          example: {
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
        },
      ),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total count of matching results',
    }),
  },
  { additionalProperties: false },
)

export const ResponseAllShipmentsSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object(
        {
          autoStart: t.Boolean({
            description:
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          }),
          calculatedEta: t.Optional(t.Date({ description: 'Calculated  ETA for the shipment' })),
          calculatedEtd: t.Optional(t.Date({ description: 'Calculated ETD for the shipment' })),
          createdAt: t.Optional(
            t.Date({ description: 'Timestamp indicating when the shipment has been created' }),
          ),
          description: t.Optional(
            t.String({ maxLength: 1000, description: 'Description of the shipment' }),
          ),
          endedAt: t.Optional(
            t.Date({ description: 'Timestamp indicating when the shipment ended' }),
          ),
          name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
          providedEta: t.Optional(t.Date({ description: 'User provided ETA for the shipment' })),
          providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the shipment' })),
          ruleIds: t.Optional(
            t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
              maxItems: 10,
              description: 'Array of `ruleId`s to associate with the shipment',
            }),
          ),
          segments: t.Array(
            t.Object(
              {
                calculatedEta: t.Optional(
                  t.Date({ description: 'Calculated  ETA for the segment' }),
                ),
                calculatedEtd: t.Optional(
                  t.Date({ description: 'Calculated ETD for the segment' }),
                ),
                createdAt: t.Optional(
                  t.Date({ description: 'Timestamp indicating when this segment created' }),
                ),
                description: t.Optional(
                  t.String({ maxLength: 1000, description: 'Description of the segment' }),
                ),
                destination: t.Optional(
                  t.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Destination location of this segment',
                  }),
                ),
                endedAt: t.Optional(
                  t.Date({ description: 'Timestamp indicating when this segment ended' }),
                ),
                name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
                origin: t.Optional(
                  t.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Origin location of this segment',
                  }),
                ),
                providedEta: t.Optional(
                  t.Date({ description: 'User provided ETA for the segment' }),
                ),
                providedEtd: t.Optional(
                  t.Date({ description: 'User provided ETD for the segment' }),
                ),
                segmentId: t.Optional(
                  t.String({
                    pattern:
                      '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Segment ID',
                  }),
                ),
                startedAt: t.Optional(
                  t.Date({ description: 'Timestamp indicating when this segment started' }),
                ),
                status: t.Optional(
                  t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
                    description: 'Status of the segment',
                    default: undefined,
                  }),
                ),
                trackingId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
                ),
                transportMode: t.Optional(
                  t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
                    description: 'Transport mode of the segment',
                    default: undefined,
                  }),
                ),
              },
              {
                additionalProperties: false,
                example: {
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
                description: 'Segment details',
              },
            ),
            { description: 'Array containing the segment details' },
          ),
          shipmentId: t.String({
            pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment ID',
          }),
          shipmentPlanId: t.Optional(
            t.String({
              pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: "A shipment plan's id that the shipment was generated from.",
            }),
          ),
          startedAt: t.Optional(
            t.Date({ description: 'Timestamp indicating when the shipment started' }),
          ),
          status: t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
            description: 'Status of the shipment',
            default: undefined,
          }),
          subShipment: t.Optional(
            t.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
          ),
        },
        {
          additionalProperties: false,
          example: {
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
          description: 'Shipment details',
        },
      ),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    total: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total number of shipments for query' }),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const ResponseAssociationRuleSchema = t.Object({
  rule: t.Union([
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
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
        type: t.Literal('detention', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Detention' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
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
        type: t.Literal('dwelling', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Dwelling' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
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
        type: t.Literal('utilization', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Utilization' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        type: t.Literal('online', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Online' },
    ),
  ]),
  ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
})

export const ResponseCountSchema = t.Object(
  {
    count: t.Number({
      minimum: 0,
      description: 'The number of created device licenses for given `appId`',
    }),
    updatedAt: t.String({ description: 'Timestamp of the last `count` update' }),
  },
  { additionalProperties: false, example: { count: 1337, updatedAt: '2018-04-03T12:08:56.501Z' } },
)

export const ResponseCreateDeviceLicensesSchema = t.Object(
  {
    jobId: t.String({
      format: 'uuid',
      description: 'The batch job ID, needed for subsequent requests. Valid for 24 hours.',
    }),
  },
  { additionalProperties: false, example: { jobId: '344a17a4-1b19-4420-bb6f-8400b87071fd' } },
)

export const ResponseCreateGeofenceSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Geofence ID' }),
  message: t.Optional(t.String()),
})

export const ResponseCreateLocationSchema = t.Object({
  locationId: t.String({
    pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
    description: 'Location ID',
  }),
})

export const ResponseCreateRuleSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  message: t.Optional(
    t.String({ description: 'Set to `created` if the sensor rule creation was successful.' }),
  ),
})

export const ResponseCreateShipmentSchema = t.Object(
  {
    shipmentId: t.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
  },
  {
    additionalProperties: false,
    example: { shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001' },
  },
)

export const ResponseCreateShipmentPlanSchema = t.Object(
  {
    shipmentPlanId: t.String({
      pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment plan ID',
    }),
  },
  {
    additionalProperties: false,
    example: { shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a' },
  },
)

export const ResponseDevicesAssociatedWithRuleSchema = t.Intersect(
  [
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object(
            {
              appId: t.Optional(
                t.String({
                  minLength: 8,
                  description:
                    'Virtual device application ID, only present when the device is virtual',
                }),
              ),
              externalId: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'Virtual device external ID, only present when the device is virtual',
                }),
              ),
              trackingId: t.String({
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
    description:
      'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
  },
)

export const ResponseGetMetadataBatchDevicesSchema = t.Intersect([
  t.Object({
    count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'The number of items in the response.',
        default: 100,
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }),
  t.Object({
    data: t.Array(
      t.Object(
        {
          data: t.Object(
            {},
            { example: { priority: 'high' }, description: 'Metadata JSON object\n' },
          ),
          id: t.String({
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
])

export const ResponseGetMetadataBatchGeofencesSchema = t.Intersect([
  t.Object({
    count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'The number of items in the response.',
        default: 100,
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }),
  t.Object({
    data: t.Array(
      t.Object(
        {
          data: t.Object(
            {},
            { example: { priority: 'high' }, description: 'Metadata JSON object\n' },
          ),
          id: t.String({ format: 'uuid', description: 'Geofence ID' }),
        },
        { additionalProperties: false },
      ),
    ),
  }),
])

export const ResponseGetMetadataBatchSensorRulesSchema = t.Intersect(
  [
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Array(
        t.Object(
          {
            data: t.Object(
              {},
              { example: { priority: 'high' }, description: 'Metadata JSON object\n' },
            ),
            id: t.String({ format: 'uuid', description: 'Sensor rule ID' }),
          },
          { additionalProperties: false },
        ),
      ),
    }),
  ],
  {
    example: {
      count: 2,
      data: [
        { data: { blob: 'SEVSRSBUcmFja2luZw==' }, id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3' },
        { data: { externalId: 'EXT-1234' }, id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3' },
      ],
      pageToken: '018ffffea253d64ba',
    },
  },
)

export const ResponseGetMetadataDevicesSchema = t.Object(
  {
    data: t.Object({}, { example: { priority: 'high' }, description: 'Metadata JSON object\n' }),
    id: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  },
  { additionalProperties: false },
)

export const ResponseGetMetadataGeofencesSchema = t.Object(
  {
    data: t.Object({}, { example: { priority: 'high' }, description: 'Metadata JSON object\n' }),
    id: t.String({ format: 'uuid', description: 'Geofence ID' }),
  },
  { additionalProperties: false },
)

export const ResponseGetMetadataSensorRulesSchema = t.Object(
  {
    data: t.Object({}, { example: { priority: 'high' }, description: 'Metadata JSON object\n' }),
    id: t.String({ format: 'uuid', description: 'Sensor rule ID' }),
  },
  { additionalProperties: false },
)

export const ResponseGetMetadataUserSchema = t.Object({
  data: t.Object({}, { example: { priority: 'high' }, description: 'Metadata JSON object\n' }),
  id: t.String({
    pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
    description: 'The HERE Account ID of a user.',
  }),
})

export const ResponseGetconnectorsSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Intersect([
        t.Object({
          connectorId: t.Optional(
            t.String({ minLength: 1, maxLength: 50, description: 'Identifier of the connector.' }),
          ),
          projectId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
        t.Object(
          {
            description: t.Optional(
              t.String({ maxLength: 200, description: 'Brief description of the connector.' }),
            ),
            driverId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the driver to be used with this connector.',
            }),
            enabled: t.Boolean({
              description:
                'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
            }),
            externalCloudInfo: t.Object(
              {},
              {
                description:
                  "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
              },
            ),
            name: t.String({ minLength: 1, maxLength: 100, description: 'Name of the connector.' }),
            refreshIntervalS: t.Optional(
              t.Integer({
                minimum: 60,
                maximum: 9007199254740991,
                description:
                  "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
              }),
            ),
          },
          {
            example: {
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
            title: 'connectorInfo',
          },
        ),
        t.Object({
          lastExecTs: t.Optional(
            t.String({ maxLength: 50, description: 'Timestamp of the last connection execution.' }),
          ),
        }),
        t.Object({
          totalAddedDevices: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description: 'Number of external devices added to the connector.',
          }),
        }),
        t.Object({ createdAt: t.Date({ description: 'Timestamp of the connector creation.' }) }),
      ]),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseJobResultsSchema = t.Intersect(
  [
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object(
            {
              deviceId: t.String({
                description:
                  'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
              }),
              deviceSecret: t.Optional(
                t.String({
                  description:
                    'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                }),
              ),
              externalId: t.Optional(
                t.String({
                  description:
                    'Virtual device external ID, only present when provisioning virtual devices.',
                }),
              ),
              trackingId: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                }),
              ),
            },
            {
              additionalProperties: false,
              example: {
                deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
                deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
                trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
              },
              description: 'A JSON object containing the newly created device credentials',
            },
          ),
        ),
      ),
      errors: t.Optional(
        t.Array(
          t.Object({
            error: t.Optional(
              t.Object(
                {
                  code: t.Integer({
                    maximum: 9007199254740991,
                    description: 'An HTTP status code',
                  }),
                  details: t.Optional(t.Unknown()),
                  error: t.String({ description: 'An HTTP error description' }),
                  id: t.String({
                    format: 'uuid',
                    description: 'An error ID that allows you to trace the error details',
                  }),
                  message: t.Optional(
                    t.String({ description: 'Descriptive text that explains the error' }),
                  ),
                },
                {
                  example: [
                    {
                      code: 401,
                      details: { hereErrorCode: 401306 },
                      error: 'Unauthorized',
                      id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                      message:
                        'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
                    },
                  ],
                },
              ),
            ),
            id: t.Optional(t.String({ description: 'ID for the device to which error occurred' })),
          }),
        ),
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const ResponseJobStatusSchema = t.Object(
  {
    percent: t.Number({
      minimum: 0,
      maximum: 100,
      description: 'The percentage of the job that was completed at the time of the request.',
    }),
    status: t.UnionEnum(['started', 'complete'], {
      description:
        'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
      default: undefined,
    }),
  },
  { additionalProperties: false, example: { percent: 10, status: 'started' } },
)

export const ResponseLabelByJsonSchema = t.Object({
  labels: t.Optional(t.Object({}, { description: 'An object containing label key-value pairs.' })),
  resourceId: t.String({
    minLength: 1,
    maxLength: 50,
    description: 'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
  }),
  resourceType: t.Optional(
    t.UnionEnum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'], {
      description: 'The resource type, for example "device", "geofence".',
      default: undefined,
    }),
  ),
})

export const ResponseLabelsByJsonSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object({
        labels: t.Optional(
          t.Object({}, { description: 'An object containing label key-value pairs.' }),
        ),
        resourceId: t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
        }),
        resourceType: t.Optional(
          t.UnionEnum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'], {
            description: 'The resource type, for example "device", "geofence".',
            default: undefined,
          }),
        ),
      }),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseListDevicesSchema = t.Intersect([
  t.Object({
    count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'The number of items in the response.',
        default: 100,
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }),
  t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          appId: t.Optional(
            t.String({
              minLength: 8,
              description: 'Virtual device application ID, only present when the device is virtual',
            }),
          ),
          externalId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Virtual device external ID, only present when the device is virtual',
            }),
          ),
          shadow: t.Optional(
            t.Object(
              {
                desired: t.Optional(
                  t.Object(
                    {
                      payload: t.Optional(
                        t.Object(
                          {},
                          {
                            description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                          },
                        ),
                      ),
                      system: t.Optional(
                        t.Object(
                          {
                            detectOutliers: t.Optional(
                              t.Boolean({
                                description:
                                  'A boolean value that sets outlier detection on or off',
                              }),
                            ),
                            disableTracking: t.Optional(
                              t.Object(
                                {
                                  periods: t.Optional(
                                    t.Array(
                                      t.Object({
                                        begin: t.Optional(
                                          t.Integer({
                                            minimum: 2,
                                            maximum: 4102448400000,
                                            description:
                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                          }),
                                        ),
                                        end: t.Optional(
                                          t.Integer({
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
                                        title: 'Array of periods',
                                        description:
                                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                      },
                                    ),
                                  ),
                                  position: t.Optional(
                                    t.Union(
                                      [
                                        t.Literal('all', {
                                          title: 'all positioning',
                                          description:
                                            'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                        }),
                                        t.Array(
                                          t.UnionEnum(
                                            [
                                              'bt',
                                              'country',
                                              'gsm',
                                              'wcdma',
                                              'tdscdma',
                                              'lte',
                                              'cdma',
                                              'wlan',
                                              'gps',
                                            ],
                                            {
                                              description:
                                                'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                              default: undefined,
                                            },
                                          ),
                                          { minItems: 1, title: 'specified positioning methods' },
                                        ),
                                        t.Literal('', {
                                          title: 're-enable',
                                          description:
                                            'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                        }),
                                      ],
                                      { description: 'Define position methods to be disabled' },
                                    ),
                                  ),
                                  sensors: t.Optional(
                                    t.Union(
                                      [
                                        t.Literal('all', {
                                          title: 'all sensors',
                                          description:
                                            'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                        }),
                                        t.Array(
                                          t.UnionEnum(
                                            [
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
                                            ],
                                            {
                                              description:
                                                'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                              default: undefined,
                                            },
                                          ),
                                          { minItems: 1, title: 'specified sensors' },
                                        ),
                                        t.Literal('', {
                                          title: 're-enable',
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
                            lastModifiedGeofenceTimestamp: t.Integer({
                              minimum: 0,
                              maximum: 4102448400000,
                              description:
                                "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                            }),
                            rate: t.Optional(
                              t.Object(
                                {
                                  distanceM: t.Optional(
                                    t.Number({
                                      minimum: 0,
                                      description:
                                        'Send an update if the device has moved farther than the specified distance in meters',
                                    }),
                                  ),
                                  sampleMs: t.Optional(
                                    t.Number({
                                      minimum: 0,
                                      description:
                                        'The rate at which to sample signals in milliseconds',
                                    }),
                                  ),
                                  sendMs: t.Optional(
                                    t.Number({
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
                            sensorAlarmConfig: t.Optional(
                              t.Object(
                                {
                                  alertAccelerationGMax: t.Optional(
                                    t.Number({
                                      description:
                                        'An upper threshold value for acceleration in g-forces.',
                                    }),
                                  ),
                                  alertAccelerationGMin: t.Optional(
                                    t.Number({
                                      description:
                                        'A lower threshold value for acceleration in g-forces.',
                                    }),
                                  ),
                                  alertBatteryLevelPMax: t.Optional(
                                    t.Number({
                                      description:
                                        'An upper threshold value for battery level percentage.',
                                    }),
                                  ),
                                  alertBatteryLevelPMin: t.Optional(
                                    t.Number({
                                      description:
                                        'A lower threshold value for battery level percentage.',
                                    }),
                                  ),
                                  alertPressureHpaMax: t.Optional(
                                    t.Number({
                                      description:
                                        'An upper threshold value for pressure in hectopascals.',
                                    }),
                                  ),
                                  alertPressureHpaMin: t.Optional(
                                    t.Number({
                                      description:
                                        'A lower threshold value for pressure in hectopascals.',
                                    }),
                                  ),
                                  alertRelativeHumidityMax: t.Optional(
                                    t.Number({
                                      description:
                                        'An upper threshold value for relative humidity percentage.',
                                    }),
                                  ),
                                  alertRelativeHumidityMin: t.Optional(
                                    t.Number({
                                      description:
                                        'A lower threshold value for relative humidity percentage.',
                                    }),
                                  ),
                                  alertTemperatureCMax: t.Optional(
                                    t.Number({
                                      description:
                                        'An upper threshold value for temperature in degrees Celsius.',
                                    }),
                                  ),
                                  alertTemperatureCMin: t.Optional(
                                    t.Number({
                                      description:
                                        'A lower threshold value for temperature in degrees Celsius.',
                                    }),
                                  ),
                                  alertTiltDegreeMax: t.Optional(
                                    t.Number({
                                      description: 'An upper threshold value for tilt in degrees.',
                                    }),
                                  ),
                                  alertTiltDegreeMin: t.Optional(
                                    t.Number({
                                      description: 'A lower threshold value for tilt in degrees.',
                                    }),
                                  ),
                                  isAttachAlertEnabled: t.Optional(
                                    t.Boolean({
                                      description:
                                        'True if attach sensor alert in device is enabled.',
                                      default: false,
                                    }),
                                  ),
                                  isTamperAlertEnabled: t.Optional(
                                    t.Boolean({
                                      description:
                                        'True if tamper sensor alert in device is enabled.',
                                      default: false,
                                    }),
                                  ),
                                },
                                { description: 'The device sensors alarm configuration.\n' },
                              ),
                            ),
                            sensorLoggingConfigurations: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    samplingFrequency: t.Optional(
                                      t.Number({
                                        minimum: 1,
                                        description:
                                          'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                      }),
                                    ),
                                    type: t.UnionEnum(
                                      [
                                        'acceleration',
                                        'pressure',
                                        'temperature',
                                        'humidity',
                                        'gnss',
                                      ],
                                      {
                                        description: 'Type of single sensor logging configuration',
                                        default: undefined,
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
                            sensorLoggingEnabled: t.Optional(
                              t.Boolean({ description: 'Flag that sets sensor logging on or off' }),
                            ),
                            stateVersion: t.Integer({
                              minimum: 0,
                              maximum: 9007199254740991,
                              description:
                                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                            }),
                            syncGeofences: t.Optional(
                              t.Boolean({
                                description:
                                  'A boolean value that sets efficient geofencing on or off',
                              }),
                            ),
                            wlanConfigurations: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    password: t.Optional(
                                      t.String({
                                        minLength: 8,
                                        maxLength: 63,
                                        description:
                                          "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                      }),
                                    ),
                                    securityMode: t.UnionEnum(['none', 'wpa2psk'], {
                                      description: 'Selected security mode',
                                      default: undefined,
                                    }),
                                    ssid: t.String({
                                      minLength: 1,
                                      maxLength: 32,
                                      description:
                                        'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                    }),
                                    ssidIsHidden: t.Optional(
                                      t.Boolean({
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
                            wlanConnectivityEnabled: t.Optional(
                              t.Boolean({
                                description:
                                  'A boolean value that sets wlan connectivity on or off',
                              }),
                            ),
                          },
                          { description: 'Contains device configuration settings.\n' },
                        ),
                      ),
                      timestamp: t.Optional(
                        t.Integer({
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
                reported: t.Optional(
                  t.Object(
                    {
                      payload: t.Optional(
                        t.Object(
                          {},
                          {
                            description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                          },
                        ),
                      ),
                      position: t.Optional(
                        t.Object(
                          {
                            accuracy: t.Number({
                              minimum: 0,
                              description:
                                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                            }),
                            alt: t.Optional(
                              t.Number({
                                description:
                                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                              }),
                            ),
                            altaccuracy: t.Optional(
                              t.Number({
                                minimum: 0,
                                description:
                                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                              }),
                            ),
                            confidence: t.Optional(
                              t.Integer({
                                minimum: 50,
                                maximum: 95,
                                description:
                                  'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                              }),
                            ),
                            floor: t.Optional(
                              t.Object(
                                {
                                  id: t.String({ description: 'The building id' }),
                                  level: t.Number({
                                    minimum: -999,
                                    maximum: 999,
                                    description: 'The floor in the building in integer format',
                                  }),
                                  name: t.String({ description: 'The building name' }),
                                },
                                { description: 'The building where the measurements were taken' },
                              ),
                            ),
                            heading: t.Optional(
                              t.Integer({
                                minimum: 0,
                                maximum: 359,
                                description:
                                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                              }),
                            ),
                            lat: t.Number({
                              minimum: -90,
                              maximum: 90,
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                            lng: t.Number({
                              minimum: -180,
                              maximum: 180,
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                            satellitecount: t.Optional(
                              t.Integer({
                                minimum: 1,
                                maximum: 50,
                                description:
                                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                              }),
                            ),
                            speed: t.Optional(
                              t.Integer({
                                minimum: 0,
                                maximum: 9007199254740991,
                                description:
                                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                              }),
                            ),
                            timestamp: t.Optional(
                              t.Integer({
                                minimum: 2,
                                maximum: 4102448400000,
                                description: 'Timestamp of the position',
                              }),
                            ),
                            type: t.Optional(
                              t.String({
                                description:
                                  "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                              }),
                            ),
                            wlancount: t.Optional(
                              t.Integer({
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
                      system: t.Optional(
                        t.Object(
                          {
                            client: t.Optional(
                              t.Object(
                                {
                                  accelerometerSensorRange: t.Optional(
                                    t.Array(t.Integer({ minimum: -1000, maximum: 1000 }), {
                                      maxItems: 5,
                                      description:
                                        'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                    }),
                                  ),
                                  diagnosticscode: t.Optional(
                                    t.Number({ description: 'Device diagnostics code.' }),
                                  ),
                                  diskquota: t.Optional(
                                    t.Number({
                                      minimum: 0,
                                      description: 'Available disk quota in kilobytes.',
                                    }),
                                  ),
                                  firmware: t.Optional(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 150,
                                      description: 'Device firmware version information',
                                    }),
                                  ),
                                  hasAccelerometerSensor: t.Optional(
                                    t.Boolean({
                                      description:
                                        'True if a device has a sensor to measure acceleration.',
                                    }),
                                  ),
                                  hasAttachSensor: t.Optional(
                                    t.Boolean({
                                      description:
                                        'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                    }),
                                  ),
                                  hasHumiditySensor: t.Optional(
                                    t.Boolean({
                                      description:
                                        'True if a device has a sensor to measure humidity.',
                                    }),
                                  ),
                                  hasNoBattery: t.Optional(
                                    t.Boolean({ description: 'False if a device has a battery.' }),
                                  ),
                                  hasPressureSensor: t.Optional(
                                    t.Boolean({
                                      description:
                                        'True if a device has a sensor to measure pressure.',
                                    }),
                                  ),
                                  hasTamperSensor: t.Optional(
                                    t.Boolean({
                                      description:
                                        'True if a device has a sensor to detect if device is disassembled.',
                                    }),
                                  ),
                                  hasTemperatureSensor: t.Optional(
                                    t.Boolean({
                                      description:
                                        'True if a device has a sensor to measure temperature.',
                                    }),
                                  ),
                                  homenetwork: t.Optional(
                                    t.Array(
                                      t.Object(
                                        {
                                          mcc: t.Optional(
                                            t.Integer({
                                              minimum: 200,
                                              maximum: 999,
                                              description: 'Mobile Country Code',
                                            }),
                                          ),
                                          mnc: t.Optional(
                                            t.Integer({
                                              minimum: 0,
                                              maximum: 999,
                                              description: 'Mobile Network Code',
                                            }),
                                          ),
                                          nid: t.Optional(
                                            t.Integer({
                                              minimum: 0,
                                              maximum: 65535,
                                              description: 'Network Id, NID',
                                            }),
                                          ),
                                          sid: t.Optional(
                                            t.Integer({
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
                                  manufacturer: t.Optional(
                                    t.String({
                                      minLength: 2,
                                      maxLength: 50,
                                      description: 'Manufacturer of the device (hardware)',
                                    }),
                                  ),
                                  model: t.Optional(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 50,
                                      description: 'Model of the device (hardware)',
                                    }),
                                  ),
                                  modules: t.Optional(
                                    t.Array(
                                      t.Object(
                                        {
                                          firmwareVersion: t.Optional(
                                            t.String({
                                              minLength: 3,
                                              maxLength: 60,
                                              description: 'Installed firmware version',
                                            }),
                                          ),
                                          manufacturer: t.Optional(
                                            t.String({
                                              minLength: 2,
                                              maxLength: 50,
                                              description: 'Manufacturer name',
                                            }),
                                          ),
                                          model: t.Optional(
                                            t.String({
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
                                  name: t.Optional(
                                    t.String({
                                      minLength: 3,
                                      maxLength: 50,
                                      description:
                                        'Name of the client software accessing the HERE API',
                                    }),
                                  ),
                                  platform: t.Optional(
                                    t.String({
                                      minLength: 3,
                                      maxLength: 50,
                                      description:
                                        'Software platform information of the device, for example operating system name and version.',
                                    }),
                                  ),
                                  version: t.Optional(
                                    t.String({
                                      minLength: 3,
                                      maxLength: 60,
                                      description:
                                        'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                    }),
                                  ),
                                },
                                {
                                  example: {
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
                                  description: 'Information about the client device.\n',
                                },
                              ),
                            ),
                            computed: t.Optional(
                              t.Object(
                                {
                                  lastMovedTimestamp: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
                                      description:
                                        'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                    }),
                                  ),
                                  moving: t.Optional(
                                    t.Boolean({
                                      description:
                                        'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                    }),
                                  ),
                                  online: t.Optional(
                                    t.Boolean({
                                      description:
                                        "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                                    }),
                                  ),
                                  outlier: t.Optional(
                                    t.Object(
                                      {
                                        correctedPosition: t.Optional(
                                          t.Object(
                                            {
                                              accuracy: t.Number({
                                                minimum: 0,
                                                description:
                                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                              }),
                                              lat: t.Number({
                                                minimum: -90,
                                                maximum: 90,
                                                description:
                                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                              }),
                                              lng: t.Number({
                                                minimum: -180,
                                                maximum: 180,
                                                description:
                                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                              }),
                                              timestamp: t.Optional(
                                                t.Integer({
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
                                        reason: t.String({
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
                            iccid: t.Optional(
                              t.String({
                                minLength: 18,
                                maxLength: 22,
                                description: 'SIM card integrated circuit card identifier (ICCID)',
                              }),
                            ),
                            imsi: t.Optional(
                              t.String({
                                pattern: '^[0-9]{1,15}$',
                                example: '123456789012345',
                                description: "The IMSI of the device's SIM card.\n",
                              }),
                            ),
                            mode: t.Optional(
                              t.UnionEnum(['unknown', 'normal', 'flight', 'transport', 'sleep'], {
                                description:
                                  "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                default: undefined,
                              }),
                            ),
                            phoneNumber: t.Optional(
                              t.String({
                                pattern: '^\\+[1-9]\\d{1,14}$',
                                example: '+491234567890',
                                description:
                                  'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                              }),
                            ),
                            reportedSensorData: t.Optional(
                              t.Object(
                                {
                                  accelerationG: t.Optional(
                                    t.Number({
                                      minimum: -100,
                                      maximum: 100,
                                      description: 'A g-force value of acceleration.',
                                    }),
                                  ),
                                  batteryIsCharging: t.Optional(
                                    t.Boolean({
                                      description: 'True if device battery is charging.',
                                    }),
                                  ),
                                  batteryLevel: t.Optional(
                                    t.Integer({
                                      minimum: 0,
                                      maximum: 100,
                                      description: 'A value of percentage battery level.',
                                    }),
                                  ),
                                  deviceIsAttached: t.Optional(
                                    t.Boolean({
                                      description: 'True if device is attached to an object.',
                                    }),
                                  ),
                                  deviceIsStationary: t.Optional(
                                    t.Boolean({
                                      description: "True if device hasn't detected movement.",
                                    }),
                                  ),
                                  deviceIsTampered: t.Optional(
                                    t.Boolean({ description: 'True if device is tampered.' }),
                                  ),
                                  pressureHpa: t.Optional(
                                    t.Number({
                                      minimum: 300,
                                      maximum: 1500,
                                      description: 'A value of pressure in hectopascal.',
                                    }),
                                  ),
                                  relativeHumidity: t.Optional(
                                    t.Number({
                                      minimum: 0,
                                      maximum: 100,
                                      description: 'A value of relative humidity in percent.',
                                    }),
                                  ),
                                  temperatureC: t.Optional(
                                    t.Number({
                                      minimum: -70,
                                      maximum: 100,
                                      description: 'A value of temperature in celcius.',
                                    }),
                                  ),
                                  tiltDegree: t.Optional(
                                    t.Number({ description: 'A value of tilt in degrees.' }),
                                  ),
                                },
                                {
                                  description:
                                    'The last known device sensor data reported by the device.\n',
                                },
                              ),
                            ),
                            stateVersion: t.Optional(
                              t.Integer({
                                minimum: 0,
                                maximum: 9007199254740991,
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
                      timestamp: t.Optional(
                        t.Integer({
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
          trackingId: t.Optional(
            t.String({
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
])

export const ResponseLocationBodySchema = t.Object(
  {
    address: t.Optional(
      t.Object(
        {
          city: t.Optional(t.String({ maxLength: 100, description: 'City' })),
          country: t.Optional(t.String({ maxLength: 100, description: 'Country' })),
          postalCode: t.Optional(t.String({ maxLength: 10, description: 'Postal code' })),
          state: t.Optional(t.String({ maxLength: 100, description: 'State' })),
          street: t.Optional(t.String({ maxLength: 100, description: 'Street address' })),
        },
        { description: 'Location address.' },
      ),
    ),
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the location.' }),
    ),
    externalLocationId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        description: 'External location id in external cloud',
      }),
    ),
    geofenceId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
      }),
    ),
    location: t.Optional(
      t.Object(
        {
          lat: t.Number({
            minimum: -90,
            maximum: 90,
            description:
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          }),
          lng: t.Number({
            minimum: -180,
            maximum: 180,
            description:
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          }),
        },
        { description: 'Location coordinates.' },
      ),
    ),
    locationId: t.String({
      pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Location ID',
    }),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the location.' })),
  },
  {
    additionalProperties: false,
    example: {
      description: 'Rostock Port Hafenbecken C',
      geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
      location: { lat: 54.155147, lng: 12.12204 },
      locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
      name: 'Rostock Port',
    },
    description: 'Location object body.',
  },
)

export const ResponseLoginSchema = t.Object(
  {
    accessToken: t.Optional(t.String()),
    expiresIn: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
      }),
    ),
    realm: t.Optional(t.String({ description: 'Current realm ID' })),
    refreshToken: t.Optional(t.String()),
    tokenType: t.Optional(t.String({ description: 'The token type is bearer' })),
    userId: t.Optional(
      t.String({
        pattern: '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'The HERE Account ID of a user.',
      }),
    ),
  },
  {
    example: {
      accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
      expiresIn: 86400,
      realm: 'here',
      refreshToken: '5qlkthf8mgl5lsrn8br5vdisco',
      userId: 'HERE-12345678-9abc-4def-0123-456789abcdef',
    },
  },
)

export const ResponseProjectFeaturesSchema = t.Object(
  {
    data: t.Optional(
      t.Object({}, { description: 'Project specific data that can be set by a project admin' }),
    ),
    indoorPositioning: t.Boolean({
      description: 'Flag telling if indoor positioning is enabled for the project.',
    }),
    licenseStatus: t.Object(
      {
        expired: t.Boolean({ description: 'True if a license has expired.' }),
        expiryDate: t.Optional(t.String({ description: 'A license expiration date.' })),
      },
      { description: 'License status of the project' },
    ),
    licenseType: t.String({ description: 'License type of the project' }),
  },
  { additionalProperties: false },
)

export const ResponseRegistrationsSchema = t.Object(
  { count: t.Optional(t.Number()), data: t.Optional(t.Array(t.String())) },
  { example: { count: 1, data: ['webhook'] } },
)

export const ResponseRegistrationsV3Schema = t.Intersect(
  [
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Optional(
        t.Array(
          t.Union([
            t.Object(
              {
                channelId: t.String({ format: 'uuid', description: 'channel ID\n' }),
                channelType: t.Literal('webhook'),
                eventSource: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    { description: 'The event source rule type.\n', default: undefined },
                  ),
                ),
                eventType: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    {
                      description:
                        'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                      default: undefined,
                    },
                  ),
                ),
                initialState: t.Optional(
                  t.Boolean({
                    description:
                      'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                  }),
                ),
                ruleId: t.Optional(
                  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                url: t.String({
                  description:
                    'A URL for webhook notifications capable of receiving POST requests.\n',
                }),
              },
              { title: 'webhook' },
            ),
            t.Object(
              {
                channelId: t.String({ format: 'uuid', description: 'channel ID\n' }),
                channelType: t.Literal('email'),
                emailBounce: t.Optional(
                  t.Boolean({
                    description:
                      "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
                  }),
                ),
                eventSource: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    { description: 'The event source rule type.\n', default: undefined },
                  ),
                ),
                eventType: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    {
                      description:
                        'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                      default: undefined,
                    },
                  ),
                ),
                initialState: t.Optional(
                  t.Boolean({
                    description:
                      'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                  }),
                ),
                ruleId: t.Optional(
                  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                userId: t.String({
                  pattern:
                    '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                  description: 'User Id.\n',
                }),
              },
              { title: 'email' },
            ),
            t.Object(
              {
                channelId: t.String({ format: 'uuid', description: 'channel ID\n' }),
                channelType: t.Literal('browserPull'),
                eventSource: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    { description: 'The event source rule type.\n', default: undefined },
                  ),
                ),
                eventType: t.Optional(
                  t.UnionEnum(
                    [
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
                    ],
                    {
                      description:
                        'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                      default: undefined,
                    },
                  ),
                ),
                initialState: t.Optional(
                  t.Boolean({
                    description:
                      'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                  }),
                ),
                ruleId: t.Optional(
                  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                ),
                userId: t.String({
                  pattern:
                    '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                  description: 'User Id.\n',
                }),
              },
              { title: 'browser pull' },
            ),
          ]),
        ),
      ),
    }),
  ],
  {
    example: {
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
    description:
      'Response body contains an array of notification registration objects, count indicating the number of registrations,\nand pageToken if available. If no registrations are found, an object with empty data array is returned.\n',
  },
)

export const ResponseRelevantShipmentsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            currentSegmentCalculatedEta: t.Optional(t.Date()),
            currentSegmentCalculatedEtd: t.Optional(t.Date()),
            currentSegmentId: t.Optional(
              t.String({
                pattern:
                  '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Segment ID',
              }),
            ),
            currentSegmentProvidedEta: t.Optional(t.Date()),
            currentSegmentProvidedEtd: t.Optional(t.Date()),
            currentSegmentStartedAt: t.Optional(t.Date()),
            currentSegmentStatus: t.Optional(
              t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
                description: 'Status of the segment',
                default: undefined,
              }),
            ),
            shipmentId: t.Optional(
              t.String({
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
  { additionalProperties: false },
)

export const ResponseReportsByJsonSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Union([
        t.Object(
          {
            timestamp: t.Date({ description: 'Timestamp of the beginning of the interval\n' }),
            value: t.Number({
              description:
                'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
            }),
          },
          { title: 'timestamp-value' },
        ),
        t.Object(
          {
            trackingId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Tracking ID on which the `value` is calculated\n',
            }),
            value: t.Number({
              description:
                'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
            }),
          },
          { title: 'trackingId-value' },
        ),
        t.Object(
          {
            geofenceId: t.String({
              format: 'uuid',
              description: 'Geofence ID on which the `value` is calculated\n',
            }),
            value: t.Number({
              description:
                'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
            }),
          },
          { title: 'geofenceId-value' },
        ),
        t.Object(
          {
            timestamp: t.Date({ description: 'Timestamp of the beginning of the event\n' }),
            trackingId: t.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
            value: t.Number({ description: 'Duration of the event in seconds' }),
          },
          { title: 'event periods' },
        ),
      ]),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
    status: t.UnionEnum(['pending', 'started', 'completed', 'failed'], {
      description:
        "Status of the report creation. \nWhen the status is `pending` or `started`, re-check the status later again. \nThe actual reports can be queried only when the report creation status is 'completed'.\n",
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ResponseResourcesSchema = t.Object(
  {
    count: t.Integer({
      maximum: 9007199254740991,
      description: 'number of items returned in the response',
    }),
    items: t.Array(t.Object({ resourceId: t.String() }, { description: 'matching resource id' }), {
      description: 'Array of matching resource ids',
    }),
    limit: t.Integer({
      maximum: 9007199254740991,
      description: 'number of items as specified in request',
    }),
    nextPageToken: t.Optional(t.String({ description: 'token to fetch the next page' })),
    total: t.Integer({
      maximum: 9007199254740991,
      description: 'total number of items at the moment when the first page was requested',
    }),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const ResponseRetrieveBatchSchema = t.Array(
  t.Object({
    appId: t.Optional(
      t.String({
        minLength: 8,
        description: 'Virtual device application ID, only present when the device is virtual',
      }),
    ),
    body: t.Optional(
      t.Object(
        {
          desired: t.Optional(
            t.Object(
              {
                payload: t.Optional(
                  t.Object(
                    {},
                    { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                  ),
                ),
                system: t.Optional(
                  t.Object(
                    {
                      detectOutliers: t.Optional(
                        t.Boolean({
                          description: 'A boolean value that sets outlier detection on or off',
                        }),
                      ),
                      disableTracking: t.Optional(
                        t.Object(
                          {
                            periods: t.Optional(
                              t.Array(
                                t.Object({
                                  begin: t.Optional(
                                    t.Integer({
                                      minimum: 2,
                                      maximum: 4102448400000,
                                      description:
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                    }),
                                  ),
                                  end: t.Optional(
                                    t.Integer({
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
                                  title: 'Array of periods',
                                  description:
                                    'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                },
                              ),
                            ),
                            position: t.Optional(
                              t.Union(
                                [
                                  t.Literal('all', {
                                    title: 'all positioning',
                                    description:
                                      'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                  }),
                                  t.Array(
                                    t.UnionEnum(
                                      [
                                        'bt',
                                        'country',
                                        'gsm',
                                        'wcdma',
                                        'tdscdma',
                                        'lte',
                                        'cdma',
                                        'wlan',
                                        'gps',
                                      ],
                                      {
                                        description:
                                          'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                        default: undefined,
                                      },
                                    ),
                                    { minItems: 1, title: 'specified positioning methods' },
                                  ),
                                  t.Literal('', {
                                    title: 're-enable',
                                    description:
                                      'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                  }),
                                ],
                                { description: 'Define position methods to be disabled' },
                              ),
                            ),
                            sensors: t.Optional(
                              t.Union(
                                [
                                  t.Literal('all', {
                                    title: 'all sensors',
                                    description:
                                      'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                  }),
                                  t.Array(
                                    t.UnionEnum(
                                      [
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
                                      ],
                                      {
                                        description:
                                          'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                        default: undefined,
                                      },
                                    ),
                                    { minItems: 1, title: 'specified sensors' },
                                  ),
                                  t.Literal('', {
                                    title: 're-enable',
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
                      lastModifiedGeofenceTimestamp: t.Integer({
                        minimum: 0,
                        maximum: 4102448400000,
                        description:
                          "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                      }),
                      rate: t.Optional(
                        t.Object(
                          {
                            distanceM: t.Optional(
                              t.Number({
                                minimum: 0,
                                description:
                                  'Send an update if the device has moved farther than the specified distance in meters',
                              }),
                            ),
                            sampleMs: t.Optional(
                              t.Number({
                                minimum: 0,
                                description: 'The rate at which to sample signals in milliseconds',
                              }),
                            ),
                            sendMs: t.Optional(
                              t.Number({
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
                      sensorAlarmConfig: t.Optional(
                        t.Object(
                          {
                            alertAccelerationGMax: t.Optional(
                              t.Number({
                                description:
                                  'An upper threshold value for acceleration in g-forces.',
                              }),
                            ),
                            alertAccelerationGMin: t.Optional(
                              t.Number({
                                description:
                                  'A lower threshold value for acceleration in g-forces.',
                              }),
                            ),
                            alertBatteryLevelPMax: t.Optional(
                              t.Number({
                                description:
                                  'An upper threshold value for battery level percentage.',
                              }),
                            ),
                            alertBatteryLevelPMin: t.Optional(
                              t.Number({
                                description:
                                  'A lower threshold value for battery level percentage.',
                              }),
                            ),
                            alertPressureHpaMax: t.Optional(
                              t.Number({
                                description:
                                  'An upper threshold value for pressure in hectopascals.',
                              }),
                            ),
                            alertPressureHpaMin: t.Optional(
                              t.Number({
                                description:
                                  'A lower threshold value for pressure in hectopascals.',
                              }),
                            ),
                            alertRelativeHumidityMax: t.Optional(
                              t.Number({
                                description:
                                  'An upper threshold value for relative humidity percentage.',
                              }),
                            ),
                            alertRelativeHumidityMin: t.Optional(
                              t.Number({
                                description:
                                  'A lower threshold value for relative humidity percentage.',
                              }),
                            ),
                            alertTemperatureCMax: t.Optional(
                              t.Number({
                                description:
                                  'An upper threshold value for temperature in degrees Celsius.',
                              }),
                            ),
                            alertTemperatureCMin: t.Optional(
                              t.Number({
                                description:
                                  'A lower threshold value for temperature in degrees Celsius.',
                              }),
                            ),
                            alertTiltDegreeMax: t.Optional(
                              t.Number({
                                description: 'An upper threshold value for tilt in degrees.',
                              }),
                            ),
                            alertTiltDegreeMin: t.Optional(
                              t.Number({
                                description: 'A lower threshold value for tilt in degrees.',
                              }),
                            ),
                            isAttachAlertEnabled: t.Optional(
                              t.Boolean({
                                description: 'True if attach sensor alert in device is enabled.',
                                default: false,
                              }),
                            ),
                            isTamperAlertEnabled: t.Optional(
                              t.Boolean({
                                description: 'True if tamper sensor alert in device is enabled.',
                                default: false,
                              }),
                            ),
                          },
                          { description: 'The device sensors alarm configuration.\n' },
                        ),
                      ),
                      sensorLoggingConfigurations: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              samplingFrequency: t.Optional(
                                t.Number({
                                  minimum: 1,
                                  description:
                                    'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                }),
                              ),
                              type: t.UnionEnum(
                                ['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'],
                                {
                                  description: 'Type of single sensor logging configuration',
                                  default: undefined,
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
                      sensorLoggingEnabled: t.Optional(
                        t.Boolean({ description: 'Flag that sets sensor logging on or off' }),
                      ),
                      stateVersion: t.Integer({
                        minimum: 0,
                        maximum: 9007199254740991,
                        description:
                          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                      }),
                      syncGeofences: t.Optional(
                        t.Boolean({
                          description: 'A boolean value that sets efficient geofencing on or off',
                        }),
                      ),
                      wlanConfigurations: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              password: t.Optional(
                                t.String({
                                  minLength: 8,
                                  maxLength: 63,
                                  description:
                                    "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                }),
                              ),
                              securityMode: t.UnionEnum(['none', 'wpa2psk'], {
                                description: 'Selected security mode',
                                default: undefined,
                              }),
                              ssid: t.String({
                                minLength: 1,
                                maxLength: 32,
                                description:
                                  'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                              }),
                              ssidIsHidden: t.Optional(
                                t.Boolean({ description: 'Flag that informs if SSID is hidden' }),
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
                      wlanConnectivityEnabled: t.Optional(
                        t.Boolean({
                          description: 'A boolean value that sets wlan connectivity on or off',
                        }),
                      ),
                    },
                    { description: 'Contains device configuration settings.\n' },
                  ),
                ),
                timestamp: t.Optional(
                  t.Integer({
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
          reported: t.Optional(
            t.Object(
              {
                payload: t.Optional(
                  t.Object(
                    {},
                    { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                  ),
                ),
                position: t.Optional(
                  t.Object(
                    {
                      accuracy: t.Number({
                        minimum: 0,
                        description:
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                      alt: t.Optional(
                        t.Number({
                          description:
                            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                        }),
                      ),
                      altaccuracy: t.Optional(
                        t.Number({
                          minimum: 0,
                          description:
                            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                        }),
                      ),
                      confidence: t.Optional(
                        t.Integer({
                          minimum: 50,
                          maximum: 95,
                          description:
                            'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                        }),
                      ),
                      floor: t.Optional(
                        t.Object(
                          {
                            id: t.String({ description: 'The building id' }),
                            level: t.Number({
                              minimum: -999,
                              maximum: 999,
                              description: 'The floor in the building in integer format',
                            }),
                            name: t.String({ description: 'The building name' }),
                          },
                          { description: 'The building where the measurements were taken' },
                        ),
                      ),
                      heading: t.Optional(
                        t.Integer({
                          minimum: 0,
                          maximum: 359,
                          description:
                            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                        }),
                      ),
                      lat: t.Number({
                        minimum: -90,
                        maximum: 90,
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                      lng: t.Number({
                        minimum: -180,
                        maximum: 180,
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                      satellitecount: t.Optional(
                        t.Integer({
                          minimum: 1,
                          maximum: 50,
                          description:
                            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                        }),
                      ),
                      speed: t.Optional(
                        t.Integer({
                          minimum: 0,
                          maximum: 9007199254740991,
                          description:
                            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                        }),
                      ),
                      timestamp: t.Optional(
                        t.Integer({
                          minimum: 2,
                          maximum: 4102448400000,
                          description: 'Timestamp of the position',
                        }),
                      ),
                      type: t.Optional(
                        t.String({
                          description:
                            "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                        }),
                      ),
                      wlancount: t.Optional(
                        t.Integer({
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
                system: t.Optional(
                  t.Object(
                    {
                      client: t.Optional(
                        t.Object(
                          {
                            accelerometerSensorRange: t.Optional(
                              t.Array(t.Integer({ minimum: -1000, maximum: 1000 }), {
                                maxItems: 5,
                                description:
                                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                              }),
                            ),
                            diagnosticscode: t.Optional(
                              t.Number({ description: 'Device diagnostics code.' }),
                            ),
                            diskquota: t.Optional(
                              t.Number({
                                minimum: 0,
                                description: 'Available disk quota in kilobytes.',
                              }),
                            ),
                            firmware: t.Optional(
                              t.String({
                                minLength: 1,
                                maxLength: 150,
                                description: 'Device firmware version information',
                              }),
                            ),
                            hasAccelerometerSensor: t.Optional(
                              t.Boolean({
                                description:
                                  'True if a device has a sensor to measure acceleration.',
                              }),
                            ),
                            hasAttachSensor: t.Optional(
                              t.Boolean({
                                description:
                                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                              }),
                            ),
                            hasHumiditySensor: t.Optional(
                              t.Boolean({
                                description: 'True if a device has a sensor to measure humidity.',
                              }),
                            ),
                            hasNoBattery: t.Optional(
                              t.Boolean({ description: 'False if a device has a battery.' }),
                            ),
                            hasPressureSensor: t.Optional(
                              t.Boolean({
                                description: 'True if a device has a sensor to measure pressure.',
                              }),
                            ),
                            hasTamperSensor: t.Optional(
                              t.Boolean({
                                description:
                                  'True if a device has a sensor to detect if device is disassembled.',
                              }),
                            ),
                            hasTemperatureSensor: t.Optional(
                              t.Boolean({
                                description:
                                  'True if a device has a sensor to measure temperature.',
                              }),
                            ),
                            homenetwork: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    mcc: t.Optional(
                                      t.Integer({
                                        minimum: 200,
                                        maximum: 999,
                                        description: 'Mobile Country Code',
                                      }),
                                    ),
                                    mnc: t.Optional(
                                      t.Integer({
                                        minimum: 0,
                                        maximum: 999,
                                        description: 'Mobile Network Code',
                                      }),
                                    ),
                                    nid: t.Optional(
                                      t.Integer({
                                        minimum: 0,
                                        maximum: 65535,
                                        description: 'Network Id, NID',
                                      }),
                                    ),
                                    sid: t.Optional(
                                      t.Integer({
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
                            manufacturer: t.Optional(
                              t.String({
                                minLength: 2,
                                maxLength: 50,
                                description: 'Manufacturer of the device (hardware)',
                              }),
                            ),
                            model: t.Optional(
                              t.String({
                                minLength: 1,
                                maxLength: 50,
                                description: 'Model of the device (hardware)',
                              }),
                            ),
                            modules: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    firmwareVersion: t.Optional(
                                      t.String({
                                        minLength: 3,
                                        maxLength: 60,
                                        description: 'Installed firmware version',
                                      }),
                                    ),
                                    manufacturer: t.Optional(
                                      t.String({
                                        minLength: 2,
                                        maxLength: 50,
                                        description: 'Manufacturer name',
                                      }),
                                    ),
                                    model: t.Optional(
                                      t.String({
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
                            name: t.Optional(
                              t.String({
                                minLength: 3,
                                maxLength: 50,
                                description: 'Name of the client software accessing the HERE API',
                              }),
                            ),
                            platform: t.Optional(
                              t.String({
                                minLength: 3,
                                maxLength: 50,
                                description:
                                  'Software platform information of the device, for example operating system name and version.',
                              }),
                            ),
                            version: t.Optional(
                              t.String({
                                minLength: 3,
                                maxLength: 60,
                                description:
                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                              }),
                            ),
                          },
                          {
                            example: {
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
                            description: 'Information about the client device.\n',
                          },
                        ),
                      ),
                      computed: t.Optional(
                        t.Object(
                          {
                            lastMovedTimestamp: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              }),
                            ),
                            moving: t.Optional(
                              t.Boolean({
                                description:
                                  'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              }),
                            ),
                            online: t.Optional(
                              t.Boolean({
                                description:
                                  "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                              }),
                            ),
                            outlier: t.Optional(
                              t.Object(
                                {
                                  correctedPosition: t.Optional(
                                    t.Object(
                                      {
                                        accuracy: t.Number({
                                          minimum: 0,
                                          description:
                                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                        }),
                                        lat: t.Number({
                                          minimum: -90,
                                          maximum: 90,
                                          description:
                                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                        }),
                                        lng: t.Number({
                                          minimum: -180,
                                          maximum: 180,
                                          description:
                                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                        }),
                                        timestamp: t.Optional(
                                          t.Integer({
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
                                  reason: t.String({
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
                      iccid: t.Optional(
                        t.String({
                          minLength: 18,
                          maxLength: 22,
                          description: 'SIM card integrated circuit card identifier (ICCID)',
                        }),
                      ),
                      imsi: t.Optional(
                        t.String({
                          pattern: '^[0-9]{1,15}$',
                          example: '123456789012345',
                          description: "The IMSI of the device's SIM card.\n",
                        }),
                      ),
                      mode: t.Optional(
                        t.UnionEnum(['unknown', 'normal', 'flight', 'transport', 'sleep'], {
                          description:
                            "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                          default: undefined,
                        }),
                      ),
                      phoneNumber: t.Optional(
                        t.String({
                          pattern: '^\\+[1-9]\\d{1,14}$',
                          example: '+491234567890',
                          description:
                            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                        }),
                      ),
                      reportedSensorData: t.Optional(
                        t.Object(
                          {
                            accelerationG: t.Optional(
                              t.Number({
                                minimum: -100,
                                maximum: 100,
                                description: 'A g-force value of acceleration.',
                              }),
                            ),
                            batteryIsCharging: t.Optional(
                              t.Boolean({ description: 'True if device battery is charging.' }),
                            ),
                            batteryLevel: t.Optional(
                              t.Integer({
                                minimum: 0,
                                maximum: 100,
                                description: 'A value of percentage battery level.',
                              }),
                            ),
                            deviceIsAttached: t.Optional(
                              t.Boolean({
                                description: 'True if device is attached to an object.',
                              }),
                            ),
                            deviceIsStationary: t.Optional(
                              t.Boolean({
                                description: "True if device hasn't detected movement.",
                              }),
                            ),
                            deviceIsTampered: t.Optional(
                              t.Boolean({ description: 'True if device is tampered.' }),
                            ),
                            pressureHpa: t.Optional(
                              t.Number({
                                minimum: 300,
                                maximum: 1500,
                                description: 'A value of pressure in hectopascal.',
                              }),
                            ),
                            relativeHumidity: t.Optional(
                              t.Number({
                                minimum: 0,
                                maximum: 100,
                                description: 'A value of relative humidity in percent.',
                              }),
                            ),
                            temperatureC: t.Optional(
                              t.Number({
                                minimum: -70,
                                maximum: 100,
                                description: 'A value of temperature in celcius.',
                              }),
                            ),
                            tiltDegree: t.Optional(
                              t.Number({ description: 'A value of tilt in degrees.' }),
                            ),
                          },
                          {
                            description:
                              'The last known device sensor data reported by the device.\n',
                          },
                        ),
                      ),
                      stateVersion: t.Optional(
                        t.Integer({
                          minimum: 0,
                          maximum: 9007199254740991,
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
                timestamp: t.Optional(
                  t.Integer({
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
    externalId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    statusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    ),
  }),
  {
    example: [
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
  },
)

export const ResponseRuleByJsonSchema = t.Object({
  rule: t.Union([
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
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
        type: t.Literal('utilization', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Utilization' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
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
        type: t.Literal('detention', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Detention' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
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
        type: t.Literal('dwelling', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Dwelling' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        geofenceId: t.String({ format: 'uuid', description: 'Geofence ID' }),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            maxVolume: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description: 'A maximum volume of stock',
              }),
            ),
            minVolume: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description: 'A minimum volume of stock',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('stock', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Stock' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        type: t.Literal('online', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Online' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            after: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              }),
            ),
            before: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('shipmentSchedule', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Shipment Schedule' },
    ),
  ]),
  ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
})

export const ResponseRulesByJsonSchema = t.Object(
  {
    count: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
    items: t.Array(
      t.Object({
        rule: t.Union([
          t.Object(
            {
              description: t.Optional(
                t.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
              threshold: t.Object(
                {
                  durationS: t.Integer({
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
              type: t.Literal('utilization', { description: 'The rule type' }),
            },
            { additionalProperties: false, title: 'Utilization' },
          ),
          t.Object(
            {
              description: t.Optional(
                t.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
              threshold: t.Object(
                {
                  durationS: t.Integer({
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
              type: t.Literal('detention', { description: 'The rule type' }),
            },
            { additionalProperties: false, title: 'Detention' },
          ),
          t.Object(
            {
              description: t.Optional(
                t.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
              threshold: t.Object(
                {
                  durationS: t.Integer({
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
              type: t.Literal('dwelling', { description: 'The rule type' }),
            },
            { additionalProperties: false, title: 'Dwelling' },
          ),
          t.Object(
            {
              description: t.Optional(
                t.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              geofenceId: t.String({ format: 'uuid', description: 'Geofence ID' }),
              name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
              threshold: t.Object(
                {
                  maxVolume: t.Optional(
                    t.Integer({
                      minimum: 0,
                      maximum: 9007199254740991,
                      description: 'A maximum volume of stock',
                    }),
                  ),
                  minVolume: t.Optional(
                    t.Integer({
                      minimum: 0,
                      maximum: 9007199254740991,
                      description: 'A minimum volume of stock',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              type: t.Literal('stock', { description: 'The rule type' }),
            },
            { additionalProperties: false, title: 'Stock' },
          ),
          t.Object(
            {
              description: t.Optional(
                t.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
              type: t.Literal('online', { description: 'The rule type' }),
            },
            { additionalProperties: false, title: 'Online' },
          ),
          t.Object(
            {
              description: t.Optional(
                t.String({ maxLength: 1000, description: 'Rule description' }),
              ),
              name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
              threshold: t.Object(
                {
                  after: t.Optional(
                    t.Integer({
                      minimum: 0,
                      maximum: 2147483647,
                      description:
                        'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                    }),
                  ),
                  before: t.Optional(
                    t.Integer({
                      minimum: 0,
                      maximum: 2147483647,
                      description:
                        'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              type: t.Literal('shipmentSchedule', { description: 'The rule type' }),
            },
            { additionalProperties: false, title: 'Shipment Schedule' },
          ),
        ]),
        ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      }),
    ),
    limit: t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  },
  { additionalProperties: false },
)

export const ResponseSegmentBodySchema = t.Object(
  {
    calculatedEta: t.Optional(t.Date({ description: 'Calculated  ETA for the segment' })),
    calculatedEtd: t.Optional(t.Date({ description: 'Calculated ETD for the segment' })),
    createdAt: t.Optional(
      t.Date({ description: 'Timestamp indicating when this segment created' }),
    ),
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: t.Optional(
      t.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Destination location of this segment',
      }),
    ),
    endedAt: t.Optional(t.Date({ description: 'Timestamp indicating when this segment ended' })),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
    origin: t.Optional(
      t.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Origin location of this segment',
      }),
    ),
    providedEta: t.Optional(t.Date({ description: 'User provided ETA for the segment' })),
    providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the segment' })),
    segmentId: t.Optional(
      t.String({
        pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Segment ID',
      }),
    ),
    startedAt: t.Optional(
      t.Date({ description: 'Timestamp indicating when this segment started' }),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
        description: 'Status of the segment',
        default: undefined,
      }),
    ),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      }),
    ),
    transportMode: t.Optional(
      t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
        description: 'Transport mode of the segment',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    description: 'Segment details',
  },
)

export const ResponseSegmentPlanBodySchema = t.Object(
  {
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: t.Optional(
      t.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Destination location of this segment',
      }),
    ),
    durationS: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Segment duration in seconds.',
      }),
    ),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
    origin: t.Optional(
      t.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Origin location of this segment',
      }),
    ),
    segmentPlanId: t.Optional(
      t.String({
        pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Segment plan ID',
      }),
    ),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    ),
    transportMode: t.Optional(
      t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
        description: 'Transport mode of the segment',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      description: 'From factory to port',
      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
      durationS: 28800,
      name: 'Truck transport',
      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
      segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
      transportMode: 'truck',
    },
    description: 'Segment plan details',
  },
)

export const ResponseSegmentsWithShipmentIdSchema = t.Object({
  count: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Number of items returned in the response',
    }),
  ),
  items: t.Optional(
    t.Array(
      t.Object(
        {
          calculatedEta: t.Optional(t.Date({ description: 'Calculated  ETA for the segment' })),
          calculatedEtd: t.Optional(t.Date({ description: 'Calculated ETD for the segment' })),
          createdAt: t.Optional(
            t.Date({ description: 'Timestamp indicating when this segment created' }),
          ),
          description: t.Optional(
            t.String({ maxLength: 1000, description: 'Description of the segment' }),
          ),
          destination: t.Optional(
            t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Destination location of this segment',
            }),
          ),
          endedAt: t.Optional(
            t.Date({ description: 'Timestamp indicating when this segment ended' }),
          ),
          name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
          origin: t.Optional(
            t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Origin location of this segment',
            }),
          ),
          providedEta: t.Optional(t.Date({ description: 'User provided ETA for the segment' })),
          providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the segment' })),
          segmentId: t.Optional(
            t.String({
              pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Segment ID',
            }),
          ),
          shipmentId: t.Optional(
            t.String({
              pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Shipment ID',
            }),
          ),
          startedAt: t.Optional(
            t.Date({ description: 'Timestamp indicating when this segment started' }),
          ),
          status: t.Optional(
            t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
              description: 'Status of the segment',
              default: undefined,
            }),
          ),
          trackingId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            }),
          ),
          transportMode: t.Optional(
            t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
              description: 'Transport mode of the segment',
              default: undefined,
            }),
          ),
        },
        { description: 'Segment details with shipmentId' },
      ),
    ),
  ),
  limit: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Maximum number of items as specified in request',
    }),
  ),
  nextPageToken: t.Optional(t.String({ description: 'Token to fetch the next page (if exists)' })),
})

export const ResponseSensorRuleByJsonSchema = t.Object(
  {
    description: t.Optional(t.String()),
    id: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    name: t.Optional(t.String()),
    range: t.Optional(
      t.Object({
        begin: t.Number({ description: 'The lower threshold value.' }),
        end: t.Number({ description: 'The upper threshold value.' }),
      }),
    ),
    threshold: t.Optional(t.Object({ value: t.Number({ description: 'Threshold value' }) })),
    type: t.UnionEnum(
      ['attach', 'battery', 'humidity', 'pressure', 'tamper', 'temperature', 'acceleration'],
      { description: 'The sensor type.', default: undefined },
    ),
  },
  { description: 'Response body contains a single sensor rule object' },
)

export const ResponseSensorRulesByJsonSchema = t.Intersect(
  [
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object(
            {
              description: t.Optional(t.String()),
              id: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
              name: t.Optional(t.String()),
              range: t.Optional(
                t.Object({
                  begin: t.Number({ description: 'The lower threshold value.' }),
                  end: t.Number({ description: 'The upper threshold value.' }),
                }),
              ),
              threshold: t.Optional(
                t.Object({ value: t.Number({ description: 'Threshold value' }) }),
              ),
              type: t.UnionEnum(
                [
                  'attach',
                  'battery',
                  'humidity',
                  'pressure',
                  'tamper',
                  'temperature',
                  'acceleration',
                ],
                { description: 'The sensor type.', default: undefined },
              ),
            },
            { description: 'Response body contains a single sensor rule object' },
          ),
        ),
      ),
    }),
  ],
  {
    description:
      'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
  },
)

export const ResponseShipmentBodySchema = t.Object(
  {
    autoStart: t.Boolean({
      description:
        'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
    }),
    calculatedEta: t.Optional(t.Date({ description: 'Calculated  ETA for the shipment' })),
    calculatedEtd: t.Optional(t.Date({ description: 'Calculated ETD for the shipment' })),
    createdAt: t.Optional(
      t.Date({ description: 'Timestamp indicating when the shipment has been created' }),
    ),
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    endedAt: t.Optional(t.Date({ description: 'Timestamp indicating when the shipment ended' })),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
    providedEta: t.Optional(t.Date({ description: 'User provided ETA for the shipment' })),
    providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the shipment' })),
    ruleIds: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    segments: t.Array(
      t.Object(
        {
          calculatedEta: t.Optional(t.Date({ description: 'Calculated  ETA for the segment' })),
          calculatedEtd: t.Optional(t.Date({ description: 'Calculated ETD for the segment' })),
          createdAt: t.Optional(
            t.Date({ description: 'Timestamp indicating when this segment created' }),
          ),
          description: t.Optional(
            t.String({ maxLength: 1000, description: 'Description of the segment' }),
          ),
          destination: t.Optional(
            t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Destination location of this segment',
            }),
          ),
          endedAt: t.Optional(
            t.Date({ description: 'Timestamp indicating when this segment ended' }),
          ),
          name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
          origin: t.Optional(
            t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Origin location of this segment',
            }),
          ),
          providedEta: t.Optional(t.Date({ description: 'User provided ETA for the segment' })),
          providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the segment' })),
          segmentId: t.Optional(
            t.String({
              pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Segment ID',
            }),
          ),
          startedAt: t.Optional(
            t.Date({ description: 'Timestamp indicating when this segment started' }),
          ),
          status: t.Optional(
            t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
              description: 'Status of the segment',
              default: undefined,
            }),
          ),
          trackingId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            }),
          ),
          transportMode: t.Optional(
            t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
              description: 'Transport mode of the segment',
              default: undefined,
            }),
          ),
        },
        {
          additionalProperties: false,
          example: {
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
          description: 'Segment details',
        },
      ),
      { description: 'Array containing the segment details' },
    ),
    shipmentId: t.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
    shipmentPlanId: t.Optional(
      t.String({
        pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: "A shipment plan's id that the shipment was generated from.",
      }),
    ),
    startedAt: t.Optional(
      t.Date({ description: 'Timestamp indicating when the shipment started' }),
    ),
    status: t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
      description: 'Status of the shipment',
      default: undefined,
    }),
    subShipment: t.Optional(
      t.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    description: 'Shipment details',
  },
)

export const ResponseShipmentPlanSchema = t.Object(
  {
    autoStart: t.Optional(
      t.Boolean({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        default: true,
      }),
    ),
    createdAt: t.Optional(
      t.Date({ description: 'Timestamp indicating when the shipment plan has been created' }),
    ),
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
    ruleIds: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    segments: t.Array(
      t.Object(
        {
          description: t.Optional(
            t.String({ maxLength: 1000, description: 'Description of the segment' }),
          ),
          destination: t.Optional(
            t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Destination location of this segment',
            }),
          ),
          durationS: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description: 'Segment duration in seconds.',
            }),
          ),
          name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
          origin: t.Optional(
            t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Origin location of this segment',
            }),
          ),
          segmentPlanId: t.Optional(
            t.String({
              pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Segment plan ID',
            }),
          ),
          trackingId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
          ),
          transportMode: t.Optional(
            t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
              description: 'Transport mode of the segment',
              default: undefined,
            }),
          ),
        },
        {
          additionalProperties: false,
          example: {
            description: 'From factory to port',
            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            durationS: 28800,
            name: 'Truck transport',
            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
            segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
          description: 'Segment plan details',
        },
      ),
      {
        minItems: 1,
        maxItems: 20,
        description: 'Array of objects each defining the origin and destination of the segment',
      },
    ),
    shipmentPlanId: t.String({
      pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment plan ID',
    }),
    subShipment: t.Optional(
      t.Boolean({ description: 'Flag telling if shipment is a subShipment.', default: false }),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const ResponseShipmentsAssociatedWithRuleSchema = t.Intersect(
  [
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Optional(
        t.Array(
          t.String({
            pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment ID',
          }),
          { description: 'Array of shipment IDs' },
        ),
      ),
    }),
  ],
  {
    description:
      'Response body contains an array of shipment IDs, count indicating the number of returned devices,\nand pageToken if available. If no shipments are found, an object with empty data array is returned.\n',
  },
)

export const ResponseTelemetrySchema = t.Object(
  {
    payload: t.Optional(
      t.Object({}, { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' }),
    ),
    system: t.Optional(
      t.Object(
        {
          detectOutliers: t.Optional(
            t.Boolean({ description: 'A boolean value that sets outlier detection on or off' }),
          ),
          disableTracking: t.Optional(
            t.Object(
              {
                periods: t.Optional(
                  t.Array(
                    t.Object({
                      begin: t.Optional(
                        t.Integer({
                          minimum: 2,
                          maximum: 4102448400000,
                          description:
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                        }),
                      ),
                      end: t.Optional(
                        t.Integer({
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
                      title: 'Array of periods',
                      description:
                        'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                    },
                  ),
                ),
                position: t.Optional(
                  t.Union(
                    [
                      t.Literal('all', {
                        title: 'all positioning',
                        description:
                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                      }),
                      t.Array(
                        t.UnionEnum(
                          [
                            'bt',
                            'country',
                            'gsm',
                            'wcdma',
                            'tdscdma',
                            'lte',
                            'cdma',
                            'wlan',
                            'gps',
                          ],
                          {
                            description:
                              'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                            default: undefined,
                          },
                        ),
                        { minItems: 1, title: 'specified positioning methods' },
                      ),
                      t.Literal('', {
                        title: 're-enable',
                        description:
                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                      }),
                    ],
                    { description: 'Define position methods to be disabled' },
                  ),
                ),
                sensors: t.Optional(
                  t.Union(
                    [
                      t.Literal('all', {
                        title: 'all sensors',
                        description:
                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                      }),
                      t.Array(
                        t.UnionEnum(
                          [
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
                          ],
                          {
                            description:
                              'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                            default: undefined,
                          },
                        ),
                        { minItems: 1, title: 'specified sensors' },
                      ),
                      t.Literal('', {
                        title: 're-enable',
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
          lastModifiedGeofenceTimestamp: t.Integer({
            minimum: 0,
            maximum: 4102448400000,
            description:
              "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
          }),
          rate: t.Optional(
            t.Object(
              {
                distanceM: t.Optional(
                  t.Number({
                    minimum: 0,
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  }),
                ),
                sampleMs: t.Optional(
                  t.Number({
                    minimum: 0,
                    description: 'The rate at which to sample signals in milliseconds',
                  }),
                ),
                sendMs: t.Optional(
                  t.Number({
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
          sensorAlarmConfig: t.Optional(
            t.Object(
              {
                alertAccelerationGMax: t.Optional(
                  t.Number({
                    description: 'An upper threshold value for acceleration in g-forces.',
                  }),
                ),
                alertAccelerationGMin: t.Optional(
                  t.Number({
                    description: 'A lower threshold value for acceleration in g-forces.',
                  }),
                ),
                alertBatteryLevelPMax: t.Optional(
                  t.Number({
                    description: 'An upper threshold value for battery level percentage.',
                  }),
                ),
                alertBatteryLevelPMin: t.Optional(
                  t.Number({
                    description: 'A lower threshold value for battery level percentage.',
                  }),
                ),
                alertPressureHpaMax: t.Optional(
                  t.Number({
                    description: 'An upper threshold value for pressure in hectopascals.',
                  }),
                ),
                alertPressureHpaMin: t.Optional(
                  t.Number({
                    description: 'A lower threshold value for pressure in hectopascals.',
                  }),
                ),
                alertRelativeHumidityMax: t.Optional(
                  t.Number({
                    description: 'An upper threshold value for relative humidity percentage.',
                  }),
                ),
                alertRelativeHumidityMin: t.Optional(
                  t.Number({
                    description: 'A lower threshold value for relative humidity percentage.',
                  }),
                ),
                alertTemperatureCMax: t.Optional(
                  t.Number({
                    description: 'An upper threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTemperatureCMin: t.Optional(
                  t.Number({
                    description: 'A lower threshold value for temperature in degrees Celsius.',
                  }),
                ),
                alertTiltDegreeMax: t.Optional(
                  t.Number({ description: 'An upper threshold value for tilt in degrees.' }),
                ),
                alertTiltDegreeMin: t.Optional(
                  t.Number({ description: 'A lower threshold value for tilt in degrees.' }),
                ),
                isAttachAlertEnabled: t.Optional(
                  t.Boolean({
                    description: 'True if attach sensor alert in device is enabled.',
                    default: false,
                  }),
                ),
                isTamperAlertEnabled: t.Optional(
                  t.Boolean({
                    description: 'True if tamper sensor alert in device is enabled.',
                    default: false,
                  }),
                ),
              },
              { description: 'The device sensors alarm configuration.\n' },
            ),
          ),
          sensorLoggingConfigurations: t.Optional(
            t.Array(
              t.Object(
                {
                  samplingFrequency: t.Optional(
                    t.Number({
                      minimum: 1,
                      description:
                        'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                    }),
                  ),
                  type: t.UnionEnum(
                    ['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'],
                    {
                      description: 'Type of single sensor logging configuration',
                      default: undefined,
                    },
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
          sensorLoggingEnabled: t.Optional(
            t.Boolean({ description: 'Flag that sets sensor logging on or off' }),
          ),
          stateVersion: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description:
              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
          }),
          syncGeofences: t.Optional(
            t.Boolean({ description: 'A boolean value that sets efficient geofencing on or off' }),
          ),
          wlanConfigurations: t.Optional(
            t.Array(
              t.Object(
                {
                  password: t.Optional(
                    t.String({
                      minLength: 8,
                      maxLength: 63,
                      description:
                        "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                    }),
                  ),
                  securityMode: t.UnionEnum(['none', 'wpa2psk'], {
                    description: 'Selected security mode',
                    default: undefined,
                  }),
                  ssid: t.String({
                    minLength: 1,
                    maxLength: 32,
                    description:
                      'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                  }),
                  ssidIsHidden: t.Optional(
                    t.Boolean({ description: 'Flag that informs if SSID is hidden' }),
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
          wlanConnectivityEnabled: t.Optional(
            t.Boolean({ description: 'A boolean value that sets wlan connectivity on or off' }),
          ),
        },
        { description: 'Contains device configuration settings.\n' },
      ),
    ),
    timestamp: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 4102448400000,
        description:
          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
      }),
    ),
  },
  { description: 'The desired shadow of the device.\n' },
)

export const ResponseTokenSchema = t.Object(
  {
    accessToken: t.Optional(t.String()),
    expiresIn: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    example: {
      accessToken:
        'h1.ySDEpBjW2fXM0Nk1IyBohA.6YOv1MfQUd1K7MCg9elZrrVTT5fKfqYECYUrD7Y77d-p9KqIZrVfjpIrkMqVC9MmfUILOm7xk7VuhCH59o0oLJCl6M8Q8cGHTKVrPcpqiEzUQKs7pSZXxVbIui0O5caUgJ3GHrS1X4aZQuB1KSsngvWMcIz0M0a4g4x8bICUHNRbISbQOWNTc7CcxRIJegIlj24dUawrhtnuQh50JUUY2pHYpSh_t8R0AVkm8JO-WEtWW3SZiLa30IR0gz2121vlRjdNolnJYsuJzHoaEKEkrMj9ffybtcBVWo9dkY1qmDQ-DRg_loVenJK45kjHJijkQ902r_vhH8jtoXTrZ1RBFHuZtwLW8xXBw70BCWPu4OYGgthjaq61mpE8iP1s7MG7gbAiW_S249aaoWMUxQN6djw8cNoTP6YPM-ivSieRMxwPl56mhRQ5GRjQa8AYkuOvoCFg-LCMIxTYhrDZM4HFWQ.duHFPjvWUQbdArCL5CU7bTowK5fD07ro83r6CRWjuB_1TK2VyO1lvfNFZIZePWLyTlN0y9uqD7Uro6t87h_a0zfpeU8_529KrB9vgpcBARF5LGBo8Rh7y2islYxCGJ2pAxHADtxkfiZ8TCoEatg0F3jkeggOl8YUFkeaI2g7WtnhZwrXBwW9QizQH3EM_Djnu66-kv_aM-uddpzZJJ7CmrJiwhucaEJeYRDSpuzzZWT6_NwBg6_xLjyseCv5AGs8EmsuStCFP0Ey7UDIqo9V2RA9uDP64Q0mvEw3EUTHmJGHF_8E2s4iIpjKJCvUGsGYAy8XrjeW10EBAMkfrn6cwA',
      expiresIn: 86399,
    },
  },
)

export const ResponseTokenExchangeSchema = t.Object(
  {
    accessToken: t.Optional(t.String({ description: 'Project-scoped access token.' })),
    expiresIn: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
      }),
    ),
    issuedTokenType: t.Optional(
      t.String({
        description:
          'The type of token issued when grantType is "urn:ietf:params:oauth:grant-type:token-exchange".',
      }),
    ),
    scope: t.Optional(
      t.String({
        description:
          'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
      }),
    ),
    tokenType: t.Optional(t.String({ description: "The token type is 'Bearer'." })),
  },
  {
    example: {
      accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
      expiresIn: 86400,
      issuedTokenType: 'urn:ietf:params:oauth:token-type:access_token',
      scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
      tokenType: 'Bearer',
    },
  },
)

export const ResponseTracesSchema = t.Intersect(
  [
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 1000,
          description: 'The number of items in the response.',
          default: 1000,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({}),
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object(
            {
              payload: t.Optional(
                t.Object(
                  {},
                  { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                ),
              ),
              position: t.Optional(
                t.Object(
                  {
                    accuracy: t.Number({
                      minimum: 0,
                      description:
                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                    alt: t.Optional(
                      t.Number({
                        description:
                          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                      }),
                    ),
                    altaccuracy: t.Optional(
                      t.Number({
                        minimum: 0,
                        description:
                          "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                    ),
                    confidence: t.Optional(
                      t.Integer({
                        minimum: 50,
                        maximum: 95,
                        description:
                          'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                      }),
                    ),
                    floor: t.Optional(
                      t.Object(
                        {
                          id: t.String({ description: 'The building id' }),
                          level: t.Number({
                            minimum: -999,
                            maximum: 999,
                            description: 'The floor in the building in integer format',
                          }),
                          name: t.String({ description: 'The building name' }),
                        },
                        { description: 'The building where the measurements were taken' },
                      ),
                    ),
                    heading: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 359,
                        description:
                          'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                      }),
                    ),
                    lat: t.Number({
                      minimum: -90,
                      maximum: 90,
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                    lng: t.Number({
                      minimum: -180,
                      maximum: 180,
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                    satellitecount: t.Optional(
                      t.Integer({
                        minimum: 1,
                        maximum: 50,
                        description:
                          "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                      }),
                    ),
                    speed: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 9007199254740991,
                        description:
                          'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                      }),
                    ),
                    timestamp: t.Optional(
                      t.Integer({
                        minimum: 2,
                        maximum: 4102448400000,
                        description: 'Timestamp of the position',
                      }),
                    ),
                    type: t.Optional(
                      t.String({
                        description:
                          "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                      }),
                    ),
                    wlancount: t.Optional(
                      t.Integer({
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
              serverTimestamp: t.Optional(
                t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThis describes when the measurements were processed by the backend.\n',
                }),
              ),
              system: t.Optional(
                t.Object(
                  {
                    client: t.Optional(
                      t.Object(
                        {
                          accelerometerSensorRange: t.Optional(
                            t.Array(t.Integer({ minimum: -1000, maximum: 1000 }), {
                              maxItems: 5,
                              description:
                                'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                            }),
                          ),
                          diagnosticscode: t.Optional(
                            t.Number({ description: 'Device diagnostics code.' }),
                          ),
                          diskquota: t.Optional(
                            t.Number({
                              minimum: 0,
                              description: 'Available disk quota in kilobytes.',
                            }),
                          ),
                          firmware: t.Optional(
                            t.String({
                              minLength: 1,
                              maxLength: 150,
                              description: 'Device firmware version information',
                            }),
                          ),
                          hasAccelerometerSensor: t.Optional(
                            t.Boolean({
                              description: 'True if a device has a sensor to measure acceleration.',
                            }),
                          ),
                          hasAttachSensor: t.Optional(
                            t.Boolean({
                              description:
                                'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                            }),
                          ),
                          hasHumiditySensor: t.Optional(
                            t.Boolean({
                              description: 'True if a device has a sensor to measure humidity.',
                            }),
                          ),
                          hasNoBattery: t.Optional(
                            t.Boolean({ description: 'False if a device has a battery.' }),
                          ),
                          hasPressureSensor: t.Optional(
                            t.Boolean({
                              description: 'True if a device has a sensor to measure pressure.',
                            }),
                          ),
                          hasTamperSensor: t.Optional(
                            t.Boolean({
                              description:
                                'True if a device has a sensor to detect if device is disassembled.',
                            }),
                          ),
                          hasTemperatureSensor: t.Optional(
                            t.Boolean({
                              description: 'True if a device has a sensor to measure temperature.',
                            }),
                          ),
                          homenetwork: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  mcc: t.Optional(
                                    t.Integer({
                                      minimum: 200,
                                      maximum: 999,
                                      description: 'Mobile Country Code',
                                    }),
                                  ),
                                  mnc: t.Optional(
                                    t.Integer({
                                      minimum: 0,
                                      maximum: 999,
                                      description: 'Mobile Network Code',
                                    }),
                                  ),
                                  nid: t.Optional(
                                    t.Integer({
                                      minimum: 0,
                                      maximum: 65535,
                                      description: 'Network Id, NID',
                                    }),
                                  ),
                                  sid: t.Optional(
                                    t.Integer({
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
                          manufacturer: t.Optional(
                            t.String({
                              minLength: 2,
                              maxLength: 50,
                              description: 'Manufacturer of the device (hardware)',
                            }),
                          ),
                          model: t.Optional(
                            t.String({
                              minLength: 1,
                              maxLength: 50,
                              description: 'Model of the device (hardware)',
                            }),
                          ),
                          modules: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  firmwareVersion: t.Optional(
                                    t.String({
                                      minLength: 3,
                                      maxLength: 60,
                                      description: 'Installed firmware version',
                                    }),
                                  ),
                                  manufacturer: t.Optional(
                                    t.String({
                                      minLength: 2,
                                      maxLength: 50,
                                      description: 'Manufacturer name',
                                    }),
                                  ),
                                  model: t.Optional(
                                    t.String({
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
                          name: t.Optional(
                            t.String({
                              minLength: 3,
                              maxLength: 50,
                              description: 'Name of the client software accessing the HERE API',
                            }),
                          ),
                          platform: t.Optional(
                            t.String({
                              minLength: 3,
                              maxLength: 50,
                              description:
                                'Software platform information of the device, for example operating system name and version.',
                            }),
                          ),
                          version: t.Optional(
                            t.String({
                              minLength: 3,
                              maxLength: 60,
                              description:
                                'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                            }),
                          ),
                        },
                        {
                          example: {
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
                          description: 'Information about the client device.\n',
                        },
                      ),
                    ),
                    computed: t.Optional(
                      t.Object(
                        {
                          moving: t.Optional(
                            t.Boolean({
                              description:
                                'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                            }),
                          ),
                          outlier: t.Optional(
                            t.Object(
                              {
                                correctedPosition: t.Optional(
                                  t.Object(
                                    {
                                      accuracy: t.Number({
                                        minimum: 0,
                                        description:
                                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                      }),
                                      lat: t.Number({
                                        minimum: -90,
                                        maximum: 90,
                                        description:
                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                      }),
                                      lng: t.Number({
                                        minimum: -180,
                                        maximum: 180,
                                        description:
                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                      }),
                                      timestamp: t.Optional(
                                        t.Integer({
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
                                reason: t.String({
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
                    iccid: t.Optional(
                      t.String({
                        minLength: 18,
                        maxLength: 22,
                        description: 'SIM card integrated circuit card identifier (ICCID)',
                      }),
                    ),
                    imsi: t.Optional(
                      t.String({
                        pattern: '^[0-9]{1,15}$',
                        example: '123456789012345',
                        description: "The IMSI of the device's SIM card.\n",
                      }),
                    ),
                    mode: t.Optional(
                      t.UnionEnum(['unknown', 'normal', 'flight', 'transport', 'sleep'], {
                        description:
                          "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                        default: undefined,
                      }),
                    ),
                    phoneNumber: t.Optional(
                      t.String({
                        pattern: '^\\+[1-9]\\d{1,14}$',
                        example: '+491234567890',
                        description:
                          'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                      }),
                    ),
                    reportedSensorData: t.Optional(
                      t.Object(
                        {
                          accelerationG: t.Optional(
                            t.Number({
                              minimum: -100,
                              maximum: 100,
                              description: 'A g-force value of acceleration.',
                            }),
                          ),
                          batteryIsCharging: t.Optional(
                            t.Boolean({ description: 'True if device battery is charging.' }),
                          ),
                          batteryLevel: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 100,
                              description: 'A value of percentage battery level.',
                            }),
                          ),
                          deviceIsAttached: t.Optional(
                            t.Boolean({ description: 'True if device is attached to an object.' }),
                          ),
                          deviceIsStationary: t.Optional(
                            t.Boolean({ description: "True if device hasn't detected movement." }),
                          ),
                          deviceIsTampered: t.Optional(
                            t.Boolean({ description: 'True if device is tampered.' }),
                          ),
                          pressureHpa: t.Optional(
                            t.Number({
                              minimum: 300,
                              maximum: 1500,
                              description: 'A value of pressure in hectopascal.',
                            }),
                          ),
                          relativeHumidity: t.Optional(
                            t.Number({
                              minimum: 0,
                              maximum: 100,
                              description: 'A value of relative humidity in percent.',
                            }),
                          ),
                          temperatureC: t.Optional(
                            t.Number({
                              minimum: -70,
                              maximum: 100,
                              description: 'A value of temperature in celcius.',
                            }),
                          ),
                          tiltDegree: t.Optional(
                            t.Number({ description: 'A value of tilt in degrees.' }),
                          ),
                        },
                        {
                          description:
                            'The last known device sensor data reported by the device.\n',
                        },
                      ),
                    ),
                    stateVersion: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 9007199254740991,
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
              timestamp: t.Optional(
                t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                }),
              ),
              trackingDisabled: t.Optional(
                t.Array(
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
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
    example: {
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
    description:
      'The response body contains an array of traces, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no traces are found, an object with an empty data array is returned.\n\nTraces are sorted in descending order based on their timestamps.\n',
  },
)

export const ResponseTrackingIdSchema = t.Object(
  {
    appId: t.Optional(
      t.String({
        minLength: 8,
        description: 'Virtual device application ID, only present when the device is virtual',
      }),
    ),
    externalId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  },
  {
    additionalProperties: false,
    example: { trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' },
  },
)

export const ResponseTransitionsSchema = t.Intersect(
  [
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object(
            {
              geofence: t.Optional(
                t.Union([
                  t.Object(
                    {
                      definition: t.Object(
                        {
                          center: t.Object(
                            {
                              lat: t.Number({
                                minimum: -90,
                                maximum: 90,
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                              lng: t.Number({
                                minimum: -180,
                                maximum: 180,
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                            },
                            { description: 'The coordinates of the center point of the circle.' },
                          ),
                          floor: t.Optional(
                            t.Object(
                              {
                                id: t.String({
                                  minLength: 1,
                                  maxLength: 100,
                                  description: 'The building ID',
                                }),
                                level: t.Optional(
                                  t.Number({
                                    minimum: -999,
                                    maximum: 999,
                                    description: 'The floor of the geofence in integer format',
                                  }),
                                ),
                                name: t.String({
                                  minLength: 1,
                                  maxLength: 255,
                                  description: 'The building name',
                                }),
                              },
                              { description: 'The building associated with the geofence' },
                            ),
                          ),
                          radius: t.Number({
                            minimum: 0,
                            description: 'The radius of the circle in meters.',
                          }),
                        },
                        { description: 'An object that defines the area of a circular geofence' },
                      ),
                      description: t.Optional(
                        t.String({
                          maxLength: 1000,
                          description:
                            'A description of the area that the geofence encloses and the purpose of the geofence.',
                        }),
                      ),
                      name: t.Optional(
                        t.String({
                          maxLength: 50,
                          description: 'A human-readable name of the geofence.',
                        }),
                      ),
                      type: t.Literal('circle', { description: 'The geofence type.' }),
                    },
                    { title: 'Circle' },
                  ),
                  t.Object(
                    {
                      definition: t.Object(
                        {
                          floor: t.Optional(
                            t.Object(
                              {
                                id: t.String({
                                  minLength: 1,
                                  maxLength: 100,
                                  description: 'The building ID',
                                }),
                                level: t.Optional(
                                  t.Number({
                                    minimum: -999,
                                    maximum: 999,
                                    description: 'The floor of the geofence in integer format',
                                  }),
                                ),
                                name: t.String({
                                  minLength: 1,
                                  maxLength: 255,
                                  description: 'The building name',
                                }),
                              },
                              { description: 'The building associated with the geofence' },
                            ),
                          ),
                          points: t.Array(
                            t.Object({
                              lat: t.Number({
                                minimum: -90,
                                maximum: 90,
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                              lng: t.Number({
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
                      description: t.Optional(
                        t.String({
                          maxLength: 1000,
                          description:
                            'A description of the area that the geofence encloses and the purpose of the geofence.',
                        }),
                      ),
                      name: t.Optional(
                        t.String({
                          maxLength: 50,
                          description: 'A human-readable name of the geofence.',
                        }),
                      ),
                      type: t.Literal('polygon', { description: 'The geofence type.' }),
                    },
                    { title: 'Polygon' },
                  ),
                  t.Object(
                    {
                      definition: t.Optional(
                        t.Object(
                          {
                            floor: t.Optional(
                              t.Object(
                                {
                                  id: t.String({
                                    minLength: 1,
                                    maxLength: 100,
                                    description: 'The building ID',
                                  }),
                                  level: t.Optional(
                                    t.Number({
                                      minimum: -999,
                                      maximum: 999,
                                      description: 'The floor of the geofence in integer format',
                                    }),
                                  ),
                                  name: t.String({
                                    minLength: 1,
                                    maxLength: 255,
                                    description: 'The building name',
                                  }),
                                },
                                { description: 'The building associated with the geofence' },
                              ),
                            ),
                            location: t.Optional(
                              t.Object(
                                {
                                  address: t.Optional(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 255,
                                      description: 'Address',
                                    }),
                                  ),
                                  country: t.Optional(
                                    t.String({
                                      minLength: 1,
                                      maxLength: 255,
                                      description: 'Country',
                                    }),
                                  ),
                                  position: t.Optional(
                                    t.Object(
                                      {
                                        lat: t.Number({
                                          minimum: -90,
                                          maximum: 90,
                                          description:
                                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                        }),
                                        lng: t.Number({
                                          minimum: -180,
                                          maximum: 180,
                                          description:
                                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                        }),
                                      },
                                      { description: 'Coordinates for visualization purposes' },
                                    ),
                                  ),
                                  room: t.Optional(
                                    t.String({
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
                      description: t.Optional(
                        t.String({
                          maxLength: 1000,
                          description:
                            'A description of the area that the geofence encloses and the purpose of the geofence.',
                        }),
                      ),
                      name: t.Optional(
                        t.String({
                          maxLength: 50,
                          description: 'A human-readable name of the geofence.',
                        }),
                      ),
                      type: t.Literal('poi', { description: 'The geofence type.' }),
                    },
                    { title: 'POI' },
                  ),
                ]),
              ),
              geofenceId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
              inOut: t.UnionEnum(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE'], { default: undefined }),
              notificationStatus: t.UnionEnum(['SENT', 'NOT_SENT'], { default: undefined }),
              timestamp: t.Integer({
                minimum: 2,
                maximum: 4102448400000,
                description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
              trackingId: t.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
            },
            {
              additionalProperties: false,
              example: {
                geofence:
                  '{ "name": "Berlin Office", "type": "circle", "definition": { "center": { "lat": 52.5308398, "lng": 13.38490035}, "radius": 100 }, "description": "An area in berlin" }',
                geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                inOut: 'PING_IN_FENCE',
                notificationStatus: 'NOT_SENT',
                timestamp: 1499258057036,
                trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
              },
              description:
                '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
            },
          ),
        ),
      ),
    }),
  ],
  {
    example: {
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
    description:
      'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
  },
)

export const ResponseUpdateRuleSchema = t.Intersect([
  t.Object({
    message: t.Optional(
      t.String({
        description: 'The message text is "updated" if the sensor rule update was successful.',
      }),
    ),
  }),
  t.Object(
    {
      description: t.Optional(t.String()),
      id: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      name: t.Optional(t.String()),
      range: t.Optional(
        t.Object({
          begin: t.Number({ description: 'The lower threshold value.' }),
          end: t.Number({ description: 'The upper threshold value.' }),
        }),
      ),
      threshold: t.Optional(t.Object({ value: t.Number({ description: 'Threshold value' }) })),
      type: t.UnionEnum(
        ['attach', 'battery', 'humidity', 'pressure', 'tamper', 'temperature', 'acceleration'],
        { description: 'The sensor type.', default: undefined },
      ),
    },
    { description: 'Response body contains a single sensor rule object' },
  ),
])

export const ResultObjectSchema = t.Object(
  {
    connectorId: t.Optional(
      t.String({ minLength: 1, maxLength: 50, description: 'Identifier of the connector.' }),
    ),
    deviceId: t.Optional(
      t.String({ minLength: 1, maxLength: 50, description: 'Device ID of a provisioned device' }),
    ),
    deviceSecret: t.Optional(
      t.String({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      }),
    ),
    errors: t.Optional(
      t.Array(
        t.Object(
          {
            code: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Error code' })),
            details: t.Optional(t.String({ description: 'Error details' })),
            message: t.Optional(t.String({ description: 'Error description' })),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    externalDeviceId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Identifier of the device on the external cloud.',
      }),
    ),
    externalId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Virtual device external ID, only present when the device is virtual',
      }),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'The name of the device. Must be unique within a project.',
      }),
    ),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RuleSchema = t.Union([
  t.Object(
    {
      description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
      name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
      threshold: t.Object(
        {
          durationS: t.Integer({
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
      type: t.Literal('utilization', { description: 'The rule type' }),
    },
    { additionalProperties: false, title: 'Utilization' },
  ),
  t.Object(
    {
      description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
      name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
      threshold: t.Object(
        {
          durationS: t.Integer({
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
      type: t.Literal('detention', { description: 'The rule type' }),
    },
    { additionalProperties: false, title: 'Detention' },
  ),
  t.Object(
    {
      description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
      name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
      threshold: t.Object(
        {
          durationS: t.Integer({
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
      type: t.Literal('dwelling', { description: 'The rule type' }),
    },
    { additionalProperties: false, title: 'Dwelling' },
  ),
  t.Object(
    {
      description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
      geofenceId: t.String({ format: 'uuid', description: 'Geofence ID' }),
      name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
      threshold: t.Object(
        {
          maxVolume: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description: 'A maximum volume of stock',
            }),
          ),
          minVolume: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description: 'A minimum volume of stock',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      type: t.Literal('stock', { description: 'The rule type' }),
    },
    { additionalProperties: false, title: 'Stock' },
  ),
  t.Object(
    {
      description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
      name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
      type: t.Literal('online', { description: 'The rule type' }),
    },
    { additionalProperties: false, title: 'Online' },
  ),
  t.Object(
    {
      description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
      name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
      threshold: t.Object(
        {
          after: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 2147483647,
              description:
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
            }),
          ),
          before: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 2147483647,
              description:
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      type: t.Literal('shipmentSchedule', { description: 'The rule type' }),
    },
    { additionalProperties: false, title: 'Shipment Schedule' },
  ),
])

export const RuleIdSchema = t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })

export const RuleIdsSchema = t.Array(
  t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  { maxItems: 10, description: 'Array of `ruleId`s to associate with the shipment' },
)

export const RulesSchema = t.Array(
  t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }),
  { maxItems: 10, description: 'Rule or sensor rule IDs to be associated with the device' },
)

export const SampleMsSchema = t.Number({
  minimum: 0,
  description: 'The rate at which to sample signals in milliseconds',
})

export const ScanSchema = t.Object(
  {
    bt: t.Optional(
      t.Array(
        t.Object(
          {
            eddystoneId: t.Optional(
              t.String({
                minLength: 24,
                maxLength: 24,
                description:
                  'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
              }),
            ),
            iBeaconId: t.Optional(
              t.String({
                minLength: 28,
                maxLength: 28,
                description:
                  'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
              }),
            ),
            mac: t.Optional(
              t.String({
                pattern:
                  '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                description:
                  'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
              }),
            ),
            rss: t.Integer({
              minimum: -128,
              maximum: 0,
              description: 'Received signal strength (dBm) at the terminal',
            }),
            timestamp: t.Optional(t.Date({ description: 'Time of the measurement (UTC)' })),
          },
          {
            description:
              'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
          },
        ),
        { maxItems: 128, description: 'Bluetooth access points' },
      ),
    ),
    cdma: t.Optional(
      t.Array(
        t.Object(
          {
            baselat: t.Optional(
              t.Number({
                minimum: -90,
                maximum: 90,
                description: 'Base station latitude (Optional)',
              }),
            ),
            baselng: t.Optional(
              t.Number({
                minimum: -180,
                maximum: 180,
                description: 'Base station longitude (Optional)',
              }),
            ),
            bsid: t.Integer({ minimum: 0, maximum: 65535, description: 'Base Station ID, BID' }),
            channel: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 2047,
                description:
                  'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
              }),
            ),
            nid: t.Integer({ minimum: 0, maximum: 65535, description: 'Network Id, NID' }),
            nmr: t.Optional(
              t.Array(
                t.Object(
                  {
                    bsid: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 65535,
                        description: 'Base Station ID (Optional)',
                      }),
                    ),
                    channel: t.Integer({
                      minimum: 0,
                      maximum: 2047,
                      description: 'CDMA channel frequency',
                    }),
                    frequency: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 2047,
                        description: "Deprecated. Use 'channel' instead.",
                      }),
                    ),
                    pilotpower: t.Optional(
                      t.Integer({
                        minimum: -142,
                        maximum: -49,
                        description:
                          'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                      }),
                    ),
                    pnoffset: t.Integer({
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
            pilotpower: t.Optional(
              t.Integer({
                minimum: -142,
                maximum: -49,
                description:
                  'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
              }),
            ),
            pnoffset: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 511,
                description:
                  'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
              }),
            ),
            rz: t.Optional(
              t.Integer({ minimum: 0, maximum: 4095, description: 'Registration zone (Optional)' }),
            ),
            sid: t.Integer({ minimum: 1, maximum: 32767, description: 'System Id, SID' }),
            timestamp: t.Optional(
              t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
            ),
          },
          { description: 'CDMA measurement' },
        ),
        { maxItems: 16, description: 'CDMA cells' },
      ),
    ),
    country: t.Optional(
      t.Object(
        { mcc: t.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }) },
        {
          description:
            'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
        },
      ),
    ),
    gps: t.Optional(
      t.Object(
        {
          accuracy: t.Number({
            minimum: 0,
            description:
              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
          }),
          alt: t.Optional(
            t.Number({
              description:
                'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
            }),
          ),
          altaccuracy: t.Optional(
            t.Number({
              minimum: 0,
              description:
                "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
            }),
          ),
          heading: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 359,
              description:
                'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
            }),
          ),
          lat: t.Number({
            minimum: -90,
            maximum: 90,
            description:
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          }),
          lng: t.Number({
            minimum: -180,
            maximum: 180,
            description:
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          }),
          satellitecount: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 50,
              description:
                "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
            }),
          ),
          speed: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description:
                'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
            }),
          ),
          timestamp: t.Optional(
            t.Integer({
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
    gsm: t.Optional(
      t.Array(
        t.Object(
          {
            bcch: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 1023,
                description:
                  'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
              }),
            ),
            bsic: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 63,
                description:
                  'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
              }),
            ),
            cid: t.Integer({
              minimum: 0,
              maximum: 65535,
              description:
                'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
            }),
            lac: t.Integer({ minimum: 1, maximum: 65535, description: 'Location Area Code' }),
            mcc: t.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
            mnc: t.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
            nmr: t.Optional(
              t.Array(
                t.Object(
                  {
                    bcch: t.Integer({
                      minimum: 0,
                      maximum: 1023,
                      description:
                        'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                    }),
                    bsic: t.Integer({
                      minimum: 0,
                      maximum: 63,
                      description: 'Base Station Identity Code (for instance, color code)',
                    }),
                    cid: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 65535,
                        description: 'Cell Identifier (Optional)',
                      }),
                    ),
                    lac: t.Optional(
                      t.Integer({
                        minimum: 1,
                        maximum: 65535,
                        description: 'Location Area Code (Optional)',
                      }),
                    ),
                    rxlevel: t.Optional(
                      t.Integer({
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
            rxlevel: t.Optional(
              t.Integer({
                minimum: -110,
                maximum: -25,
                description:
                  'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
              }),
            ),
            ta: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 63,
                description:
                  'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
              }),
            ),
            timestamp: t.Optional(
              t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
            ),
          },
          { description: 'GSM measurement' },
        ),
        { maxItems: 16, description: 'GSM cells (GERAN)' },
      ),
    ),
    lte: t.Optional(
      t.Array(
        t.Object(
          {
            cid: t.Integer({
              minimum: 0,
              maximum: 268435455,
              description:
                'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
            }),
            earfcn: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 65535,
                description:
                  'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
              }),
            ),
            mcc: t.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
            mnc: t.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
            nmr: t.Optional(
              t.Array(
                t.Object(
                  {
                    cid: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 268435455,
                        description: 'E-UTRA Cell Identifier (Optional)',
                      }),
                    ),
                    earfcn: t.Integer({
                      minimum: 0,
                      maximum: 65535,
                      description: 'Evolved Absolute Radio Frequency Channel',
                    }),
                    pci: t.Integer({
                      minimum: 0,
                      maximum: 503,
                      description: 'Physical Cell Identity',
                    }),
                    rsrp: t.Optional(
                      t.Integer({
                        minimum: -140,
                        maximum: -44,
                        description:
                          'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                      }),
                    ),
                    rsrq: t.Optional(
                      t.Number({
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
            pci: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 503,
                description:
                  'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
              }),
            ),
            rsrp: t.Optional(
              t.Integer({
                minimum: -140,
                maximum: -44,
                description:
                  'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
              }),
            ),
            rsrq: t.Optional(
              t.Number({
                minimum: -19.5,
                maximum: -3,
                description:
                  'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
              }),
            ),
            ta: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 1282,
                description:
                  'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
              }),
            ),
            tac: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 65535,
                description: 'Tracking Area Code (Optional)',
              }),
            ),
            timestamp: t.Optional(
              t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
            ),
          },
          { description: 'LTE measurement' },
        ),
        { maxItems: 16, description: 'LTE cells (E-UTRA, 4G)' },
      ),
    ),
    tdscdma: t.Optional(
      t.Array(
        t.Object(
          {
            cellparams: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 127,
                description:
                  'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
              }),
            ),
            cid: t.Integer({
              minimum: 0,
              maximum: 268435455,
              description:
                'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
            }),
            lac: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 65535,
                description: 'Location Area Code (Optional)',
              }),
            ),
            mcc: t.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
            mnc: t.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
            nmr: t.Optional(
              t.Array(
                t.Object(
                  {
                    cellparams: t.Integer({
                      minimum: 0,
                      maximum: 127,
                      description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                    }),
                    cid: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 268435455,
                        description: 'Cell Identifier (uc-id) (Optional)',
                      }),
                    ),
                    pathloss: t.Optional(
                      t.Integer({
                        minimum: 46,
                        maximum: 158,
                        description:
                          'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                      }),
                    ),
                    rscp: t.Optional(
                      t.Integer({
                        minimum: -120,
                        maximum: -25,
                        description:
                          'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                      }),
                    ),
                    uarfcn: t.Integer({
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
            pathloss: t.Optional(
              t.Integer({
                minimum: 46,
                maximum: 158,
                description:
                  'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
              }),
            ),
            rscp: t.Optional(
              t.Integer({
                minimum: -120,
                maximum: -25,
                description:
                  'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
              }),
            ),
            ta: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 1530,
                description:
                  'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
              }),
            ),
            timestamp: t.Optional(
              t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
            ),
            uarfcn: t.Optional(
              t.Integer({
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
    wcdma: t.Optional(
      t.Array(
        t.Object(
          {
            cid: t.Integer({
              minimum: 0,
              maximum: 268435455,
              description:
                'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
            }),
            lac: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 65535,
                description: 'Location Area Code (Optional)',
              }),
            ),
            mcc: t.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
            mnc: t.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
            nmr: t.Optional(
              t.Array(
                t.Object(
                  {
                    cid: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 268435455,
                        description: 'UTRAN Cell Identifier (uc-id) (Optional)',
                      }),
                    ),
                    pathloss: t.Optional(
                      t.Integer({
                        minimum: 46,
                        maximum: 158,
                        description: 'UTRAN path loss (dB) (Optional).',
                      }),
                    ),
                    psc: t.Integer({
                      minimum: 0,
                      maximum: 511,
                      description:
                        'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                    }),
                    rscp: t.Optional(
                      t.Integer({
                        minimum: -120,
                        maximum: -25,
                        description:
                          'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                      }),
                    ),
                    uarfcndl: t.Integer({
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
            pathloss: t.Optional(
              t.Integer({
                minimum: 46,
                maximum: 158,
                description: 'UTRAN path loss (dB) (Optional).',
              }),
            ),
            psc: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 511,
                description:
                  'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
              }),
            ),
            rscp: t.Optional(
              t.Integer({
                minimum: -120,
                maximum: -25,
                description:
                  'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
              }),
            ),
            timestamp: t.Optional(
              t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
            ),
            uarfcndl: t.Optional(
              t.Integer({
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
    wlan: t.Optional(
      t.Array(
        t.Object(
          {
            band: t.Optional(
              t.UnionEnum([2.4, 3.65, 5], {
                description:
                  'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                default: undefined,
              }),
            ),
            mac: t.String({
              pattern:
                '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
              description:
                "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
            }),
            powrx: t.Optional(
              t.Integer({
                minimum: -128,
                maximum: 0,
                description: 'Received signal level (dBm) at the terminal (Optional)',
              }),
            ),
            timestamp: t.Optional(
              t.Date({ description: 'Time of the wlan measurement (UTC) (Optional)' }),
            ),
          },
          { description: 'WLAN measurement' },
        ),
        { maxItems: 128, description: 'WLAN access points' },
      ),
    ),
  },
  { description: 'Radio measurements used for positioning or radio map contribution.\n' },
)

export const SegmentDescriptionSchema = t.String({
  maxLength: 1000,
  description: 'Description of the segment',
})

export const SegmentNameSchema = t.String({ maxLength: 50, description: 'Name of the segment' })

export const SegmentStatusSchema = t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
  description: 'Status of the segment',
  default: undefined,
})

export const SegmentsWithShipmentIdSchema = t.Object(
  {
    calculatedEta: t.Optional(t.Date({ description: 'Calculated  ETA for the segment' })),
    calculatedEtd: t.Optional(t.Date({ description: 'Calculated ETD for the segment' })),
    createdAt: t.Optional(
      t.Date({ description: 'Timestamp indicating when this segment created' }),
    ),
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    destination: t.Optional(
      t.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Destination location of this segment',
      }),
    ),
    endedAt: t.Optional(t.Date({ description: 'Timestamp indicating when this segment ended' })),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
    origin: t.Optional(
      t.String({
        pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Origin location of this segment',
      }),
    ),
    providedEta: t.Optional(t.Date({ description: 'User provided ETA for the segment' })),
    providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the segment' })),
    segmentId: t.Optional(
      t.String({
        pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Segment ID',
      }),
    ),
    shipmentId: t.Optional(
      t.String({
        pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment ID',
      }),
    ),
    startedAt: t.Optional(
      t.Date({ description: 'Timestamp indicating when this segment started' }),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
        description: 'Status of the segment',
        default: undefined,
      }),
    ),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      }),
    ),
    transportMode: t.Optional(
      t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
        description: 'Transport mode of the segment',
        default: undefined,
      }),
    ),
  },
  { description: 'Segment details with shipmentId' },
)

export const SendMsSchema = t.Number({
  minimum: 0,
  description: 'The rate at which to send sample results in milliseconds',
})

export const SensorRuleSchema = t.Union([
  t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Sensor rule description' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
      range: t.Object(
        {
          begin: t.Number({
            minimum: 0,
            maximum: 100,
            description: 'A minimum battery sensor alarm threshold value. Must be less than end.',
          }),
          end: t.Number({
            minimum: 0,
            maximum: 100,
            description:
              'A maximum battery sensor alarm threshold value. Must be greater than begin.',
          }),
        },
        { additionalProperties: false },
      ),
      type: t.Literal('battery', { description: 'The sensor type.' }),
    },
    { additionalProperties: false, title: 'Battery' },
  ),
  t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Sensor rule description' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
      range: t.Object(
        {
          begin: t.Number({
            minimum: 0,
            maximum: 100,
            description: 'A minimum humidity sensor alarm threshold value. Must be less than end.',
          }),
          end: t.Number({
            minimum: 0,
            maximum: 100,
            description:
              'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
          }),
        },
        { additionalProperties: false },
      ),
      type: t.Literal('humidity', { description: 'The sensor type.' }),
    },
    { additionalProperties: false, title: 'Humidity' },
  ),
  t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Sensor rule description' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
      range: t.Object(
        {
          begin: t.Number({
            minimum: 300,
            maximum: 1500,
            description: 'A minimum pressure sensor alarm threshold value. Must be less than end.',
          }),
          end: t.Number({
            minimum: 300,
            maximum: 1500,
            description:
              'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
          }),
        },
        { additionalProperties: false },
      ),
      type: t.Literal('pressure', { description: 'The sensor type.' }),
    },
    { additionalProperties: false, title: 'Pressure' },
  ),
  t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Sensor rule description' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
      range: t.Object(
        {
          begin: t.Number({
            minimum: -70,
            maximum: 100,
            description:
              'A minimum temperature sensor alarm threshold value. Must be less than end.',
          }),
          end: t.Number({
            minimum: -70,
            maximum: 100,
            description:
              'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
          }),
        },
        { additionalProperties: false },
      ),
      type: t.Literal('temperature', { description: 'The sensor type.' }),
    },
    { additionalProperties: false, title: 'Temperature' },
  ),
  t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Sensor rule description' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
      type: t.UnionEnum(['attach', 'tamper'], {
        description: 'The sensor type.',
        default: undefined,
      }),
    },
    { additionalProperties: false, title: 'Boolean' },
  ),
  t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Sensor rule description' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
      threshold: t.Object(
        {
          value: t.Number({
            minimum: 2,
            maximum: 100,
            description: 'An acceleration sensor alarm threshold value.',
          }),
        },
        { additionalProperties: false },
      ),
      type: t.Literal('acceleration', { description: 'The sensor type.' }),
    },
    { additionalProperties: false, title: 'Acceleration' },
  ),
])

export const SensorRuleIdSchema = t.String({
  format: 'uuid',
  description: 'Must be a valid UUIDv4.\n',
})

export const SensorThresholdRangeSchema = t.Object({
  begin: t.Number({ description: 'The lower threshold value.' }),
  end: t.Number({ description: 'The upper threshold value.' }),
})

export const SensorThresholdValueSchema = t.Object({
  value: t.Number({ description: 'Threshold value' }),
})

export const SensorTypeSchema = t.UnionEnum(
  ['attach', 'battery', 'humidity', 'pressure', 'tamper', 'temperature', 'acceleration'],
  { description: 'The sensor type.', default: undefined },
)

export const ShadowStateResponseSchema = t.Union([
  t.Object(
    {
      payload: t.Optional(
        t.Object({}, { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' }),
      ),
      system: t.Optional(
        t.Object(
          {
            detectOutliers: t.Optional(
              t.Boolean({ description: 'A boolean value that sets outlier detection on or off' }),
            ),
            disableTracking: t.Optional(
              t.Object(
                {
                  periods: t.Optional(
                    t.Array(
                      t.Object({
                        begin: t.Optional(
                          t.Integer({
                            minimum: 2,
                            maximum: 4102448400000,
                            description:
                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                          }),
                        ),
                        end: t.Optional(
                          t.Integer({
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
                        title: 'Array of periods',
                        description:
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                      },
                    ),
                  ),
                  position: t.Optional(
                    t.Union(
                      [
                        t.Literal('all', {
                          title: 'all positioning',
                          description:
                            'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                        }),
                        t.Array(
                          t.UnionEnum(
                            [
                              'bt',
                              'country',
                              'gsm',
                              'wcdma',
                              'tdscdma',
                              'lte',
                              'cdma',
                              'wlan',
                              'gps',
                            ],
                            {
                              description:
                                'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                              default: undefined,
                            },
                          ),
                          { minItems: 1, title: 'specified positioning methods' },
                        ),
                        t.Literal('', {
                          title: 're-enable',
                          description:
                            'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                        }),
                      ],
                      { description: 'Define position methods to be disabled' },
                    ),
                  ),
                  sensors: t.Optional(
                    t.Union(
                      [
                        t.Literal('all', {
                          title: 'all sensors',
                          description:
                            'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                        }),
                        t.Array(
                          t.UnionEnum(
                            [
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
                            ],
                            {
                              description:
                                'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                              default: undefined,
                            },
                          ),
                          { minItems: 1, title: 'specified sensors' },
                        ),
                        t.Literal('', {
                          title: 're-enable',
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
            lastModifiedGeofenceTimestamp: t.Integer({
              minimum: 0,
              maximum: 4102448400000,
              description:
                "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
            }),
            rate: t.Optional(
              t.Object(
                {
                  distanceM: t.Optional(
                    t.Number({
                      minimum: 0,
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    }),
                  ),
                  sampleMs: t.Optional(
                    t.Number({
                      minimum: 0,
                      description: 'The rate at which to sample signals in milliseconds',
                    }),
                  ),
                  sendMs: t.Optional(
                    t.Number({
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
            sensorAlarmConfig: t.Optional(
              t.Object(
                {
                  alertAccelerationGMax: t.Optional(
                    t.Number({
                      description: 'An upper threshold value for acceleration in g-forces.',
                    }),
                  ),
                  alertAccelerationGMin: t.Optional(
                    t.Number({
                      description: 'A lower threshold value for acceleration in g-forces.',
                    }),
                  ),
                  alertBatteryLevelPMax: t.Optional(
                    t.Number({
                      description: 'An upper threshold value for battery level percentage.',
                    }),
                  ),
                  alertBatteryLevelPMin: t.Optional(
                    t.Number({
                      description: 'A lower threshold value for battery level percentage.',
                    }),
                  ),
                  alertPressureHpaMax: t.Optional(
                    t.Number({
                      description: 'An upper threshold value for pressure in hectopascals.',
                    }),
                  ),
                  alertPressureHpaMin: t.Optional(
                    t.Number({
                      description: 'A lower threshold value for pressure in hectopascals.',
                    }),
                  ),
                  alertRelativeHumidityMax: t.Optional(
                    t.Number({
                      description: 'An upper threshold value for relative humidity percentage.',
                    }),
                  ),
                  alertRelativeHumidityMin: t.Optional(
                    t.Number({
                      description: 'A lower threshold value for relative humidity percentage.',
                    }),
                  ),
                  alertTemperatureCMax: t.Optional(
                    t.Number({
                      description: 'An upper threshold value for temperature in degrees Celsius.',
                    }),
                  ),
                  alertTemperatureCMin: t.Optional(
                    t.Number({
                      description: 'A lower threshold value for temperature in degrees Celsius.',
                    }),
                  ),
                  alertTiltDegreeMax: t.Optional(
                    t.Number({ description: 'An upper threshold value for tilt in degrees.' }),
                  ),
                  alertTiltDegreeMin: t.Optional(
                    t.Number({ description: 'A lower threshold value for tilt in degrees.' }),
                  ),
                  isAttachAlertEnabled: t.Optional(
                    t.Boolean({
                      description: 'True if attach sensor alert in device is enabled.',
                      default: false,
                    }),
                  ),
                  isTamperAlertEnabled: t.Optional(
                    t.Boolean({
                      description: 'True if tamper sensor alert in device is enabled.',
                      default: false,
                    }),
                  ),
                },
                { description: 'The device sensors alarm configuration.\n' },
              ),
            ),
            sensorLoggingConfigurations: t.Optional(
              t.Array(
                t.Object(
                  {
                    samplingFrequency: t.Optional(
                      t.Number({
                        minimum: 1,
                        description:
                          'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                      }),
                    ),
                    type: t.UnionEnum(
                      ['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'],
                      {
                        description: 'Type of single sensor logging configuration',
                        default: undefined,
                      },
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
            sensorLoggingEnabled: t.Optional(
              t.Boolean({ description: 'Flag that sets sensor logging on or off' }),
            ),
            stateVersion: t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description:
                'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
            }),
            syncGeofences: t.Optional(
              t.Boolean({
                description: 'A boolean value that sets efficient geofencing on or off',
              }),
            ),
            wlanConfigurations: t.Optional(
              t.Array(
                t.Object(
                  {
                    password: t.Optional(
                      t.String({
                        minLength: 8,
                        maxLength: 63,
                        description:
                          "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                      }),
                    ),
                    securityMode: t.UnionEnum(['none', 'wpa2psk'], {
                      description: 'Selected security mode',
                      default: undefined,
                    }),
                    ssid: t.String({
                      minLength: 1,
                      maxLength: 32,
                      description:
                        'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                    }),
                    ssidIsHidden: t.Optional(
                      t.Boolean({ description: 'Flag that informs if SSID is hidden' }),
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
            wlanConnectivityEnabled: t.Optional(
              t.Boolean({ description: 'A boolean value that sets wlan connectivity on or off' }),
            ),
          },
          { description: 'Contains device configuration settings.\n' },
        ),
      ),
      timestamp: t.Optional(
        t.Integer({
          minimum: 2,
          maximum: 4102448400000,
          description:
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
        }),
      ),
    },
    { title: 'desired', description: 'The desired shadow of the device.\n' },
  ),
  t.Object(
    {
      payload: t.Optional(
        t.Object({}, { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' }),
      ),
      position: t.Optional(
        t.Object(
          {
            accuracy: t.Number({
              minimum: 0,
              description:
                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
            }),
            alt: t.Optional(
              t.Number({
                description:
                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
              }),
            ),
            altaccuracy: t.Optional(
              t.Number({
                minimum: 0,
                description:
                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
              }),
            ),
            confidence: t.Optional(
              t.Integer({
                minimum: 50,
                maximum: 95,
                description:
                  'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
              }),
            ),
            floor: t.Optional(
              t.Object(
                {
                  id: t.String({ description: 'The building id' }),
                  level: t.Number({
                    minimum: -999,
                    maximum: 999,
                    description: 'The floor in the building in integer format',
                  }),
                  name: t.String({ description: 'The building name' }),
                },
                { description: 'The building where the measurements were taken' },
              ),
            ),
            heading: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 359,
                description:
                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
              }),
            ),
            lat: t.Number({
              minimum: -90,
              maximum: 90,
              description:
                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
            }),
            lng: t.Number({
              minimum: -180,
              maximum: 180,
              description:
                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
            }),
            satellitecount: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 50,
                description:
                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
              }),
            ),
            speed: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
              }),
            ),
            timestamp: t.Optional(
              t.Integer({
                minimum: 2,
                maximum: 4102448400000,
                description: 'Timestamp of the position',
              }),
            ),
            type: t.Optional(
              t.String({
                description:
                  "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
              }),
            ),
            wlancount: t.Optional(
              t.Integer({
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
      system: t.Optional(
        t.Object(
          {
            client: t.Optional(
              t.Object(
                {
                  accelerometerSensorRange: t.Optional(
                    t.Array(t.Integer({ minimum: -1000, maximum: 1000 }), {
                      maxItems: 5,
                      description:
                        'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                    }),
                  ),
                  diagnosticscode: t.Optional(
                    t.Number({ description: 'Device diagnostics code.' }),
                  ),
                  diskquota: t.Optional(
                    t.Number({ minimum: 0, description: 'Available disk quota in kilobytes.' }),
                  ),
                  firmware: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 150,
                      description: 'Device firmware version information',
                    }),
                  ),
                  hasAccelerometerSensor: t.Optional(
                    t.Boolean({
                      description: 'True if a device has a sensor to measure acceleration.',
                    }),
                  ),
                  hasAttachSensor: t.Optional(
                    t.Boolean({
                      description:
                        'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                    }),
                  ),
                  hasHumiditySensor: t.Optional(
                    t.Boolean({
                      description: 'True if a device has a sensor to measure humidity.',
                    }),
                  ),
                  hasNoBattery: t.Optional(
                    t.Boolean({ description: 'False if a device has a battery.' }),
                  ),
                  hasPressureSensor: t.Optional(
                    t.Boolean({
                      description: 'True if a device has a sensor to measure pressure.',
                    }),
                  ),
                  hasTamperSensor: t.Optional(
                    t.Boolean({
                      description:
                        'True if a device has a sensor to detect if device is disassembled.',
                    }),
                  ),
                  hasTemperatureSensor: t.Optional(
                    t.Boolean({
                      description: 'True if a device has a sensor to measure temperature.',
                    }),
                  ),
                  homenetwork: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          mcc: t.Optional(
                            t.Integer({
                              minimum: 200,
                              maximum: 999,
                              description: 'Mobile Country Code',
                            }),
                          ),
                          mnc: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 999,
                              description: 'Mobile Network Code',
                            }),
                          ),
                          nid: t.Optional(
                            t.Integer({
                              minimum: 0,
                              maximum: 65535,
                              description: 'Network Id, NID',
                            }),
                          ),
                          sid: t.Optional(
                            t.Integer({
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
                  manufacturer: t.Optional(
                    t.String({
                      minLength: 2,
                      maxLength: 50,
                      description: 'Manufacturer of the device (hardware)',
                    }),
                  ),
                  model: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 50,
                      description: 'Model of the device (hardware)',
                    }),
                  ),
                  modules: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          firmwareVersion: t.Optional(
                            t.String({
                              minLength: 3,
                              maxLength: 60,
                              description: 'Installed firmware version',
                            }),
                          ),
                          manufacturer: t.Optional(
                            t.String({
                              minLength: 2,
                              maxLength: 50,
                              description: 'Manufacturer name',
                            }),
                          ),
                          model: t.Optional(
                            t.String({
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
                  name: t.Optional(
                    t.String({
                      minLength: 3,
                      maxLength: 50,
                      description: 'Name of the client software accessing the HERE API',
                    }),
                  ),
                  platform: t.Optional(
                    t.String({
                      minLength: 3,
                      maxLength: 50,
                      description:
                        'Software platform information of the device, for example operating system name and version.',
                    }),
                  ),
                  version: t.Optional(
                    t.String({
                      minLength: 3,
                      maxLength: 60,
                      description:
                        'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                    }),
                  ),
                },
                {
                  example: {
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
                  description: 'Information about the client device.\n',
                },
              ),
            ),
            computed: t.Optional(
              t.Object(
                {
                  lastMovedTimestamp: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                    }),
                  ),
                  moving: t.Optional(
                    t.Boolean({
                      description:
                        'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                    }),
                  ),
                  online: t.Optional(
                    t.Boolean({
                      description:
                        "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                    }),
                  ),
                  outlier: t.Optional(
                    t.Object(
                      {
                        correctedPosition: t.Optional(
                          t.Object(
                            {
                              accuracy: t.Number({
                                minimum: 0,
                                description:
                                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                              }),
                              lat: t.Number({
                                minimum: -90,
                                maximum: 90,
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                              lng: t.Number({
                                minimum: -180,
                                maximum: 180,
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                              timestamp: t.Optional(
                                t.Integer({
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
                        reason: t.String({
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
                { description: 'Values computed by HERE Tracking based on other data available.' },
              ),
            ),
            iccid: t.Optional(
              t.String({
                minLength: 18,
                maxLength: 22,
                description: 'SIM card integrated circuit card identifier (ICCID)',
              }),
            ),
            imsi: t.Optional(
              t.String({
                pattern: '^[0-9]{1,15}$',
                example: '123456789012345',
                description: "The IMSI of the device's SIM card.\n",
              }),
            ),
            mode: t.Optional(
              t.UnionEnum(['unknown', 'normal', 'flight', 'transport', 'sleep'], {
                description:
                  "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                default: undefined,
              }),
            ),
            phoneNumber: t.Optional(
              t.String({
                pattern: '^\\+[1-9]\\d{1,14}$',
                example: '+491234567890',
                description:
                  'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
              }),
            ),
            reportedSensorData: t.Optional(
              t.Object(
                {
                  accelerationG: t.Optional(
                    t.Number({
                      minimum: -100,
                      maximum: 100,
                      description: 'A g-force value of acceleration.',
                    }),
                  ),
                  batteryIsCharging: t.Optional(
                    t.Boolean({ description: 'True if device battery is charging.' }),
                  ),
                  batteryLevel: t.Optional(
                    t.Integer({
                      minimum: 0,
                      maximum: 100,
                      description: 'A value of percentage battery level.',
                    }),
                  ),
                  deviceIsAttached: t.Optional(
                    t.Boolean({ description: 'True if device is attached to an object.' }),
                  ),
                  deviceIsStationary: t.Optional(
                    t.Boolean({ description: "True if device hasn't detected movement." }),
                  ),
                  deviceIsTampered: t.Optional(
                    t.Boolean({ description: 'True if device is tampered.' }),
                  ),
                  pressureHpa: t.Optional(
                    t.Number({
                      minimum: 300,
                      maximum: 1500,
                      description: 'A value of pressure in hectopascal.',
                    }),
                  ),
                  relativeHumidity: t.Optional(
                    t.Number({
                      minimum: 0,
                      maximum: 100,
                      description: 'A value of relative humidity in percent.',
                    }),
                  ),
                  temperatureC: t.Optional(
                    t.Number({
                      minimum: -70,
                      maximum: 100,
                      description: 'A value of temperature in celcius.',
                    }),
                  ),
                  tiltDegree: t.Optional(t.Number({ description: 'A value of tilt in degrees.' })),
                },
                { description: 'The last known device sensor data reported by the device.\n' },
              ),
            ),
            stateVersion: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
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
      timestamp: t.Optional(
        t.Integer({
          minimum: 2,
          maximum: 4102448400000,
          description:
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
        }),
      ),
    },
    {
      title: 'reported',
      description:
        'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
    },
  ),
])

export const ShadowV4Schema = t.Object({
  appId: t.Optional(
    t.String({
      minLength: 8,
      description: 'Virtual device application ID, only present when the device is virtual',
    }),
  ),
  externalId: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Virtual device external ID, only present when the device is virtual',
    }),
  ),
  shadow: t.Object({
    desired: t.Object(
      {
        payload: t.Optional(
          t.Object({}, { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' }),
        ),
        system: t.Optional(
          t.Object(
            {
              detectOutliers: t.Optional(
                t.Boolean({ description: 'A boolean value that sets outlier detection on or off' }),
              ),
              disableTracking: t.Optional(
                t.Object(
                  {
                    periods: t.Optional(
                      t.Array(
                        t.Object({
                          begin: t.Optional(
                            t.Date({
                              description:
                                'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                            }),
                          ),
                          end: t.Optional(
                            t.Date({
                              description:
                                'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                            }),
                          ),
                        }),
                        {
                          minItems: 0,
                          maxItems: 1,
                          title: 'Array of periods',
                          description:
                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                        },
                      ),
                    ),
                    position: t.Optional(
                      t.Union(
                        [
                          t.Literal('all', {
                            title: 'all positioning',
                            description:
                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                          }),
                          t.Array(
                            t.UnionEnum(
                              [
                                'bt',
                                'country',
                                'gsm',
                                'wcdma',
                                'tdscdma',
                                'lte',
                                'cdma',
                                'wlan',
                                'gps',
                              ],
                              {
                                description:
                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                default: undefined,
                              },
                            ),
                            { minItems: 1, title: 'specified positioning methods' },
                          ),
                          t.Literal('', {
                            title: 're-enable',
                            description:
                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                          }),
                        ],
                        { description: 'Define position methods to be disabled' },
                      ),
                    ),
                    sensors: t.Optional(
                      t.Union(
                        [
                          t.Literal('all', {
                            title: 'all sensors',
                            description:
                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                          }),
                          t.Array(
                            t.UnionEnum(
                              [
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
                              ],
                              {
                                description:
                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                default: undefined,
                              },
                            ),
                            { minItems: 1, title: 'specified sensors' },
                          ),
                          t.Literal('', {
                            title: 're-enable',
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
              lastModifiedGeofenceTimestamp: t.Date({
                description:
                  "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
              }),
              rate: t.Optional(
                t.Object(
                  {
                    distanceM: t.Optional(
                      t.Number({
                        minimum: 0,
                        description:
                          'Send an update if the device has moved farther than the specified distance in meters',
                      }),
                    ),
                    sampleMs: t.Optional(
                      t.Number({
                        minimum: 0,
                        description: 'The rate at which to sample signals in milliseconds',
                      }),
                    ),
                    sendMs: t.Optional(
                      t.Number({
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
              sensorAlarmConfig: t.Optional(
                t.Object(
                  {
                    alertAccelerationGMax: t.Optional(
                      t.Number({
                        description: 'An upper threshold value for acceleration in g-forces.',
                      }),
                    ),
                    alertAccelerationGMin: t.Optional(
                      t.Number({
                        description: 'A lower threshold value for acceleration in g-forces.',
                      }),
                    ),
                    alertBatteryLevelPMax: t.Optional(
                      t.Number({
                        description: 'An upper threshold value for battery level percentage.',
                      }),
                    ),
                    alertBatteryLevelPMin: t.Optional(
                      t.Number({
                        description: 'A lower threshold value for battery level percentage.',
                      }),
                    ),
                    alertPressureHpaMax: t.Optional(
                      t.Number({
                        description: 'An upper threshold value for pressure in hectopascals.',
                      }),
                    ),
                    alertPressureHpaMin: t.Optional(
                      t.Number({
                        description: 'A lower threshold value for pressure in hectopascals.',
                      }),
                    ),
                    alertRelativeHumidityMax: t.Optional(
                      t.Number({
                        description: 'An upper threshold value for relative humidity percentage.',
                      }),
                    ),
                    alertRelativeHumidityMin: t.Optional(
                      t.Number({
                        description: 'A lower threshold value for relative humidity percentage.',
                      }),
                    ),
                    alertTemperatureCMax: t.Optional(
                      t.Number({
                        description: 'An upper threshold value for temperature in degrees Celsius.',
                      }),
                    ),
                    alertTemperatureCMin: t.Optional(
                      t.Number({
                        description: 'A lower threshold value for temperature in degrees Celsius.',
                      }),
                    ),
                    alertTiltDegreeMax: t.Optional(
                      t.Number({ description: 'An upper threshold value for tilt in degrees.' }),
                    ),
                    alertTiltDegreeMin: t.Optional(
                      t.Number({ description: 'A lower threshold value for tilt in degrees.' }),
                    ),
                    isAttachAlertEnabled: t.Optional(
                      t.Boolean({
                        description: 'True if attach sensor alert in device is enabled.',
                        default: false,
                      }),
                    ),
                    isTamperAlertEnabled: t.Optional(
                      t.Boolean({
                        description: 'True if tamper sensor alert in device is enabled.',
                        default: false,
                      }),
                    ),
                  },
                  { description: 'The device sensors alarm configuration.\n' },
                ),
              ),
              sensorLoggingConfigurations: t.Optional(
                t.Array(
                  t.Object(
                    {
                      samplingFrequency: t.Optional(
                        t.Number({
                          minimum: 1,
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        }),
                      ),
                      type: t.UnionEnum(
                        ['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'],
                        {
                          description: 'Type of single sensor logging configuration',
                          default: undefined,
                        },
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
              sensorLoggingEnabled: t.Optional(
                t.Boolean({ description: 'Flag that sets sensor logging on or off' }),
              ),
              stateVersion: t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              }),
              syncGeofences: t.Optional(
                t.Boolean({
                  description: 'A boolean value that sets efficient geofencing on or off',
                }),
              ),
              wlanConfigurations: t.Optional(
                t.Array(
                  t.Object(
                    {
                      password: t.Optional(
                        t.String({
                          minLength: 8,
                          maxLength: 63,
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        }),
                      ),
                      securityMode: t.UnionEnum(['none', 'wpa2psk'], {
                        description: 'Selected security mode',
                        default: undefined,
                      }),
                      ssid: t.String({
                        minLength: 1,
                        maxLength: 32,
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                      ssidIsHidden: t.Optional(
                        t.Boolean({ description: 'Flag that informs if SSID is hidden' }),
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
              wlanConnectivityEnabled: t.Optional(
                t.Boolean({ description: 'A boolean value that sets wlan connectivity on or off' }),
              ),
            },
            { description: 'Contains device configuration settings.\n' },
          ),
        ),
        timestamp: t.Optional(
          t.Date({ description: 'The time of the last update to the desired shadow.\n' }),
        ),
      },
      { description: 'The desired shadow of the device.\n' },
    ),
    reported: t.Object(
      {
        payload: t.Optional(
          t.Object({}, { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' }),
        ),
        position: t.Optional(
          t.Object(
            {
              accuracy: t.Number({
                minimum: 0,
                description:
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
              }),
              alt: t.Optional(
                t.Number({
                  description:
                    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                }),
              ),
              altaccuracy: t.Optional(
                t.Number({
                  minimum: 0,
                  description:
                    "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                }),
              ),
              confidence: t.Optional(
                t.Integer({
                  minimum: 50,
                  maximum: 95,
                  description:
                    'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                }),
              ),
              floor: t.Optional(
                t.Object(
                  {
                    id: t.String({ description: 'The building id' }),
                    level: t.Number({
                      minimum: -999,
                      maximum: 999,
                      description: 'The floor in the building in integer format',
                    }),
                    name: t.String({ description: 'The building name' }),
                  },
                  { description: 'The building where the measurements were taken' },
                ),
              ),
              heading: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 359,
                  description:
                    'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                }),
              ),
              lat: t.Number({
                minimum: -90,
                maximum: 90,
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
              lng: t.Number({
                minimum: -180,
                maximum: 180,
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
              satellitecount: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 50,
                  description:
                    "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                }),
              ),
              speed: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 9007199254740991,
                  description:
                    'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                }),
              ),
              timestamp: t.Optional(t.Date({ description: 'Timestamp of the position' })),
              type: t.Optional(
                t.String({
                  description:
                    "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                }),
              ),
              wlancount: t.Optional(
                t.Integer({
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
        system: t.Optional(
          t.Object(
            {
              client: t.Optional(
                t.Object(
                  {
                    accelerometerSensorRange: t.Optional(
                      t.Array(t.Integer({ minimum: -1000, maximum: 1000 }), {
                        maxItems: 5,
                        description:
                          'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                      }),
                    ),
                    diagnosticscode: t.Optional(
                      t.Number({ description: 'Device diagnostics code.' }),
                    ),
                    diskquota: t.Optional(
                      t.Number({ minimum: 0, description: 'Available disk quota in kilobytes.' }),
                    ),
                    firmware: t.Optional(
                      t.String({
                        minLength: 1,
                        maxLength: 150,
                        description: 'Device firmware version information',
                      }),
                    ),
                    hasAccelerometerSensor: t.Optional(
                      t.Boolean({
                        description: 'True if a device has a sensor to measure acceleration.',
                      }),
                    ),
                    hasAttachSensor: t.Optional(
                      t.Boolean({
                        description:
                          'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                      }),
                    ),
                    hasHumiditySensor: t.Optional(
                      t.Boolean({
                        description: 'True if a device has a sensor to measure humidity.',
                      }),
                    ),
                    hasNoBattery: t.Optional(
                      t.Boolean({ description: 'False if a device has a battery.' }),
                    ),
                    hasPressureSensor: t.Optional(
                      t.Boolean({
                        description: 'True if a device has a sensor to measure pressure.',
                      }),
                    ),
                    hasTamperSensor: t.Optional(
                      t.Boolean({
                        description:
                          'True if a device has a sensor to detect if device is disassembled.',
                      }),
                    ),
                    hasTemperatureSensor: t.Optional(
                      t.Boolean({
                        description: 'True if a device has a sensor to measure temperature.',
                      }),
                    ),
                    homenetwork: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            mcc: t.Optional(
                              t.Integer({
                                minimum: 200,
                                maximum: 999,
                                description: 'Mobile Country Code',
                              }),
                            ),
                            mnc: t.Optional(
                              t.Integer({
                                minimum: 0,
                                maximum: 999,
                                description: 'Mobile Network Code',
                              }),
                            ),
                            nid: t.Optional(
                              t.Integer({
                                minimum: 0,
                                maximum: 65535,
                                description: 'Network Id, NID',
                              }),
                            ),
                            sid: t.Optional(
                              t.Integer({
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
                    manufacturer: t.Optional(
                      t.String({
                        minLength: 2,
                        maxLength: 50,
                        description: 'Manufacturer of the device (hardware)',
                      }),
                    ),
                    model: t.Optional(
                      t.String({
                        minLength: 1,
                        maxLength: 50,
                        description: 'Model of the device (hardware)',
                      }),
                    ),
                    modules: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            firmwareVersion: t.Optional(
                              t.String({
                                minLength: 3,
                                maxLength: 60,
                                description: 'Installed firmware version',
                              }),
                            ),
                            manufacturer: t.Optional(
                              t.String({
                                minLength: 2,
                                maxLength: 50,
                                description: 'Manufacturer name',
                              }),
                            ),
                            model: t.Optional(
                              t.String({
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
                    name: t.Optional(
                      t.String({
                        minLength: 3,
                        maxLength: 50,
                        description: 'Name of the client software accessing the HERE API',
                      }),
                    ),
                    platform: t.Optional(
                      t.String({
                        minLength: 3,
                        maxLength: 50,
                        description:
                          'Software platform information of the device, for example operating system name and version.',
                      }),
                    ),
                    version: t.Optional(
                      t.String({
                        minLength: 3,
                        maxLength: 60,
                        description:
                          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                      }),
                    ),
                  },
                  {
                    example: {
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
                    description: 'Information about the client device.\n',
                  },
                ),
              ),
              computed: t.Optional(
                t.Object(
                  {
                    lastMovedTimestamp: t.Optional(
                      t.Date({
                        description:
                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                      }),
                    ),
                    moving: t.Optional(
                      t.Boolean({
                        description:
                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                      }),
                    ),
                    online: t.Optional(
                      t.Boolean({
                        description:
                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                      }),
                    ),
                    outlier: t.Optional(
                      t.Object(
                        {
                          correctedPosition: t.Optional(
                            t.Object(
                              {
                                accuracy: t.Number({
                                  minimum: 0,
                                  description:
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                }),
                                lat: t.Number({
                                  minimum: -90,
                                  maximum: 90,
                                  description:
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                }),
                                lng: t.Number({
                                  minimum: -180,
                                  maximum: 180,
                                  description:
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                }),
                                timestamp: t.Optional(
                                  t.Date({ description: 'Timestamp for the corrected position' }),
                                ),
                              },
                              { description: 'HERE Tracking estimate of more correct position.' },
                            ),
                          ),
                          reason: t.String({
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
              iccid: t.Optional(
                t.String({
                  minLength: 18,
                  maxLength: 22,
                  description: 'SIM card integrated circuit card identifier (ICCID)',
                }),
              ),
              imsi: t.Optional(
                t.String({
                  pattern: '^[0-9]{1,15}$',
                  example: '123456789012345',
                  description: "The IMSI of the device's SIM card.\n",
                }),
              ),
              mode: t.Optional(
                t.UnionEnum(['unknown', 'normal', 'flight', 'transport', 'sleep'], {
                  description:
                    "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                  default: undefined,
                }),
              ),
              phoneNumber: t.Optional(
                t.String({
                  pattern: '^\\+[1-9]\\d{1,14}$',
                  example: '+491234567890',
                  description:
                    'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                }),
              ),
              reportedSensorData: t.Optional(
                t.Object(
                  {
                    accelerationG: t.Optional(
                      t.Number({
                        minimum: -100,
                        maximum: 100,
                        description: 'A g-force value of acceleration.',
                      }),
                    ),
                    batteryIsCharging: t.Optional(
                      t.Boolean({ description: 'True if device battery is charging.' }),
                    ),
                    batteryLevel: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 100,
                        description: 'A value of percentage battery level.',
                      }),
                    ),
                    deviceIsAttached: t.Optional(
                      t.Boolean({ description: 'True if device is attached to an object.' }),
                    ),
                    deviceIsStationary: t.Optional(
                      t.Boolean({ description: "True if device hasn't detected movement." }),
                    ),
                    deviceIsTampered: t.Optional(
                      t.Boolean({ description: 'True if device is tampered.' }),
                    ),
                    pressureHpa: t.Optional(
                      t.Number({
                        minimum: 300,
                        maximum: 1500,
                        description: 'A value of pressure in hectopascal.',
                      }),
                    ),
                    relativeHumidity: t.Optional(
                      t.Number({
                        minimum: 0,
                        maximum: 100,
                        description: 'A value of relative humidity in percent.',
                      }),
                    ),
                    temperatureC: t.Optional(
                      t.Number({
                        minimum: -70,
                        maximum: 100,
                        description: 'A value of temperature in celcius.',
                      }),
                    ),
                    tiltDegree: t.Optional(
                      t.Number({ description: 'A value of tilt in degrees.' }),
                    ),
                  },
                  { description: 'The last known device sensor data reported by the device.\n' },
                ),
              ),
              stateVersion: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 9007199254740991,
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
        timestamp: t.Optional(
          t.Date({ description: 'This describes when the reported measurements were taken.\n' }),
        ),
      },
      {
        description:
          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
      },
    ),
  }),
  trackingId: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  ),
})

export const ShadowsUpdateBodySchema = t.Object(
  {
    desired: t.Object(
      {
        payload: t.Optional(
          t.Object({}, { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' }),
        ),
        system: t.Optional(
          t.Object(
            {
              detectOutliers: t.Optional(
                t.Boolean({ description: 'A boolean value that sets outlier detection on or off' }),
              ),
              disableTracking: t.Optional(
                t.Object(
                  {
                    periods: t.Optional(
                      t.Array(
                        t.Object({
                          begin: t.Optional(
                            t.Integer({
                              minimum: 2,
                              maximum: 4102448400000,
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                            }),
                          ),
                          end: t.Optional(
                            t.Integer({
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
                          title: 'Array of periods',
                          description:
                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                        },
                      ),
                    ),
                    position: t.Optional(
                      t.Union(
                        [
                          t.Literal('all', {
                            title: 'all positioning',
                            description:
                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                          }),
                          t.Array(
                            t.UnionEnum(
                              [
                                'bt',
                                'country',
                                'gsm',
                                'wcdma',
                                'tdscdma',
                                'lte',
                                'cdma',
                                'wlan',
                                'gps',
                              ],
                              {
                                description:
                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                default: undefined,
                              },
                            ),
                            { minItems: 1, title: 'specified positioning methods' },
                          ),
                          t.Literal('', {
                            title: 're-enable',
                            description:
                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                          }),
                        ],
                        { description: 'Define position methods to be disabled' },
                      ),
                    ),
                    sensors: t.Optional(
                      t.Union(
                        [
                          t.Literal('all', {
                            title: 'all sensors',
                            description:
                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                          }),
                          t.Array(
                            t.UnionEnum(
                              [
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
                              ],
                              {
                                description:
                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                default: undefined,
                              },
                            ),
                            { minItems: 1, title: 'specified sensors' },
                          ),
                          t.Literal('', {
                            title: 're-enable',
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
              rate: t.Optional(
                t.Object(
                  {
                    distanceM: t.Optional(
                      t.Number({
                        minimum: 0,
                        description:
                          'Send an update if the device has moved farther than the specified distance in meters',
                      }),
                    ),
                    sampleMs: t.Optional(
                      t.Number({
                        minimum: 0,
                        description: 'The rate at which to sample signals in milliseconds',
                      }),
                    ),
                    sendMs: t.Optional(
                      t.Number({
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
              sensorLoggingConfigurations: t.Optional(
                t.Array(
                  t.Object(
                    {
                      samplingFrequency: t.Optional(
                        t.Number({
                          minimum: 1,
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        }),
                      ),
                      type: t.UnionEnum(
                        ['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'],
                        {
                          description: 'Type of single sensor logging configuration',
                          default: undefined,
                        },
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
              sensorLoggingEnabled: t.Optional(
                t.Boolean({ description: 'Flag that sets sensor logging on or off' }),
              ),
              syncGeofences: t.Optional(
                t.Boolean({
                  description: 'A boolean value that sets efficient geofencing on or off',
                }),
              ),
              wlanConfigurations: t.Optional(
                t.Array(
                  t.Object(
                    {
                      password: t.Optional(
                        t.String({
                          minLength: 8,
                          maxLength: 63,
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        }),
                      ),
                      securityMode: t.UnionEnum(['none', 'wpa2psk'], {
                        description: 'Selected security mode',
                        default: undefined,
                      }),
                      ssid: t.String({
                        minLength: 1,
                        maxLength: 32,
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                      ssidIsHidden: t.Optional(
                        t.Boolean({ description: 'Flag that informs if SSID is hidden' }),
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
              wlanConnectivityEnabled: t.Optional(
                t.Boolean({ description: 'A boolean value that sets wlan connectivity on or off' }),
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
  { additionalProperties: false },
)

export const ShipmentSchema = t.Object(
  {
    shipmentId: t.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
  },
  { description: 'Response body contains a single shipment object.\n' },
)

export const ShipmentDescriptionSchema = t.String({
  maxLength: 1000,
  description: 'Description of the shipment',
})

export const ShipmentFromBodySchema = t.Object(
  {
    autoStart: t.Optional(
      t.Boolean({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        default: true,
      }),
    ),
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
    providedEta: t.Optional(t.Date({ description: 'ETA for the shipment' })),
    providedEtd: t.Optional(t.Date({ description: 'ETD for the shipment' })),
    ruleIds: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    segments: t.Array(
      t.Object(
        {
          description: t.Optional(
            t.String({ maxLength: 1000, description: 'Description of the segment' }),
          ),
          destination: t.String({
            pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Destination location of this segment',
          }),
          name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
          origin: t.String({
            pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Origin location of this segment',
          }),
          providedEta: t.Optional(t.Date({ description: 'ETA for the segment' })),
          providedEtd: t.Optional(t.Date({ description: 'ETD for the segment' })),
          trackingId: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description: 'ID of the tracking device that produces data for this segment',
            }),
          ),
          transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
            description: 'Transport mode of the segment',
            default: undefined,
          }),
        },
        {
          additionalProperties: false,
          example: {
            description: 'From factory to port',
            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            name: 'Truck transport',
            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
          description: 'A segment of a shipment.',
        },
      ),
      {
        minItems: 1,
        maxItems: 20,
        description: 'Array of objects each defining the origin and destination of the segment',
      },
    ),
    subShipment: t.Optional(
      t.Boolean({ description: 'Flag telling if shipment is a subShipment.', default: false }),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'From new',
    description: 'Body for creating a shipment',
  },
)

export const ShipmentFromPlanSchema = t.Object(
  {
    shipmentDeparture: t.Optional(
      t.Date({
        description:
          'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
      }),
    ),
    shipmentPlanId: t.String({
      pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment plan ID',
    }),
  },
  {
    additionalProperties: false,
    example: {
      shipmentDeparture: '2020-10-23T11:40:01Z',
      shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
    },
    title: 'From existing',
    description: 'Create shipment from an existing shipment plan',
  },
)

export const ShipmentIdSchema = t.String({
  pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Shipment ID',
})

export const ShipmentIdsSchema = t.Array(
  t.String({
    pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
    description: 'Shipment ID',
  }),
  { description: 'Array of shipment IDs' },
)

export const ShipmentNameSchema = t.String({ maxLength: 50, description: 'Name of the shipment' })

export const ShipmentPlanIdsSchema = t.Array(
  t.String({
    pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
    description: 'Shipment plan ID',
  }),
  {
    minItems: 1,
    maxItems: 100,
    description:
      'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
  },
)

export const ShipmentReportErrorSchema = t.Object({
  code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
  details: t.Optional(t.Unknown()),
  error: t.String({ description: 'An HTTP error description' }),
  id: t.String({
    format: 'uuid',
    description: 'An error ID that allows you to trace the error details',
  }),
  message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
})

export const ShipmentReportIdSchema = t.String({
  pattern: '^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  description: 'Shipment report ID',
})

export const ShipmentReportStatusSchema = t.UnionEnum(
  ['completed', 'failed', 'ongoing', 'pending'],
  { default: undefined },
)

export const ShipmentRulesBodySchema = t.Object(
  {
    geofenceIds: t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
      maxItems: 15,
      description: 'Array of geofence IDs',
    }),
    ruleIds: t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
      maxItems: 15,
      description: 'Array of rule IDs',
    }),
  },
  { additionalProperties: false },
)

export const ShipmentScheduleCountSchema = t.Intersect(
  [
    t.Object({
      SHIPMENT_DELAYED: t.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      SHIPMENT_EARLY: t.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      SHIPMENT_ON_TIME: t.Number({
        description: 'Number of devices currently in this event state.\n',
      }),
      eventSource: t.Literal('shipmentSchedule'),
    }),
    t.Object({
      ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
      total: t.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { title: 'shipmentSchedule' },
)

export const ShipmentStatusSchema = t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
  description: 'Status of the shipment',
  default: undefined,
})

export const StartIndexSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'Start of returned block from a list. Default 0.',
  default: 0,
})

export const StartedAfterSchema = t.Date({
  description:
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
})

export const StartedBeforeSchema = t.Date({
  description:
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
})

export const StatusSchema = t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
  default: undefined,
})

export const StatusResponseJsonSchema = t.Intersect([
  t.Object({
    count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1000,
        description: 'The number of items in the response.',
        default: 1000,
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description: 'A token that can be used to retrieve the next page of the response.',
      }),
    ),
  }),
  t.Object({
    data: t.Optional(
      t.Array(
        t.Union([
          t.Intersect(
            [
              t.Object({
                ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              t.Object({
                eventSource: t.UnionEnum(['attach', 'tamper', 'online'], {
                  description: 'The event source rule type.\n',
                  default: undefined,
                }),
                eventType: t.UnionEnum(['FALSE_TO_TRUE', 'TRUE_TO_FALSE'], { default: undefined }),
              }),
            ],
            { title: 'attach, tamper, online' },
          ),
          t.Intersect(
            [
              t.Object({
                ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              t.Object({
                eventSource: t.UnionEnum(['battery', 'humidity', 'pressure', 'temperature'], {
                  description: 'The event source rule type.\n',
                  default: undefined,
                }),
                eventType: t.UnionEnum(['BELOW_RANGE', 'IN_RANGE', 'ABOVE_RANGE'], {
                  default: undefined,
                }),
              }),
            ],
            { title: 'battery, humidity, pressure, temperature' },
          ),
          t.Intersect(
            [
              t.Object({
                ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              t.Object({
                eventSource: t.Literal('acceleration', {
                  description: 'The event source: acceleration rule\n',
                }),
                eventType: t.Literal('EVENT'),
              }),
            ],
            { title: 'acceleration' },
          ),
          t.Intersect(
            [
              t.Object({
                ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              t.Object({
                eventSource: t.Literal('geofence', {
                  description: 'The event source: geofence rule\n',
                }),
                eventType: t.UnionEnum(['INSIDE_GEOFENCE', 'OUTSIDE_GEOFENCE'], {
                  default: undefined,
                }),
              }),
            ],
            { title: 'geofence' },
          ),
          t.Intersect(
            [
              t.Object({
                ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              t.Object({
                eventSource: t.Literal('dwelling', {
                  description: 'The event source: dwelling rule\n',
                }),
                eventType: t.UnionEnum(['DWELLING_STARTED', 'DWELLING_ENDED'], {
                  default: undefined,
                }),
                geofenceId: t.String({
                  format: 'uuid',
                  description: 'An ID of a geofence that triggered the dwelling event\n',
                }),
              }),
            ],
            { title: 'dwelling' },
          ),
          t.Intersect(
            [
              t.Object({
                ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              t.Object({
                eventSource: t.Literal('detention', {
                  description: 'The event source: detention rule\n',
                }),
                eventType: t.UnionEnum(['DETENTION_STARTED', 'DETENTION_ENDED'], {
                  default: undefined,
                }),
              }),
            ],
            { title: 'detention' },
          ),
          t.Intersect(
            [
              t.Object({
                ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              t.Object({
                eventSource: t.Literal('utilization', {
                  description: 'The event source: utilization rule\n',
                }),
                eventType: t.UnionEnum(['UTILIZED', 'UNUTILIZED'], { default: undefined }),
              }),
            ],
            { title: 'utilization' },
          ),
          t.Object(
            {
              eventSource: t.Optional(
                t.Literal('stock', { description: 'The event source: stock rule\n' }),
              ),
              eventType: t.Optional(
                t.UnionEnum(['OVERSTOCK', 'NORMAL_VOLUME', 'UNDERSTOCK'], {
                  description:
                    'The "OVERSTOCK" type - Events are triggered when the number of assets\nis over a maximum stock volume.\n\nThe "UNDERSTOCK" type - Events are triggered when the number of assets\nis under a minimum stock volume.\n\nThe "NORMAL_VOLUME" type - Events are triggered when the number of assets\nis between the minimum stock volume and the maximum stock volume.\n',
                  default: undefined,
                }),
              ),
              ruleId: t.Optional(
                t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
              ),
              timestamp: t.Optional(
                t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
              ),
            },
            { title: 'stock' },
          ),
          t.Intersect(
            [
              t.Object({
                ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                timestamp: t.Integer({
                  minimum: 2,
                  maximum: 4102448400000,
                  description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                }),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
              }),
              t.Object({
                eventSource: t.Literal('shipmentSchedule'),
                eventType: t.UnionEnum(['SHIPMENT_EARLY', 'SHIPMENT_ON_TIME', 'SHIPMENT_DELAYED'], {
                  default: undefined,
                }),
                segmentId: t.String({
                  pattern:
                    '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                  description: 'An ID of the segment where the schedule deviation was detected\n',
                }),
                segmentStatus: t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
                  description: 'Status of the segment.',
                  default: undefined,
                }),
              }),
            ],
            { title: 'shipment schedule' },
          ),
        ]),
      ),
    ),
  }),
])

export const StorageSchema = t.UnionEnum(['aliases', 'labels', 'metadata'], {
  description: 'Which data storage API has the given key and value.',
  default: undefined,
})

export const SubShipmentSchema = t.Boolean({
  description: 'Flag telling if shipment is a subShipment.',
})

export const SucceededSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The number of devices for which all planned upload operations succeeded.',
})

export const TagLabelsSchema = t.Array(
  t.String({ description: 'Arbitrary tag to be assigned to the device' }),
  { maxItems: 10, description: 'Arbitrary tags to be assigned to the device' },
)

export const TelemetrySchema = t.Object({
  payload: t.Optional(
    t.Object({}, { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' }),
  ),
  position: t.Optional(
    t.Object(
      {
        accuracy: t.Number({
          minimum: 0,
          description:
            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
        }),
        alt: t.Optional(
          t.Number({
            description:
              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
          }),
        ),
        altaccuracy: t.Optional(
          t.Number({
            minimum: 0,
            description:
              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
          }),
        ),
        confidence: t.Optional(
          t.Integer({
            minimum: 50,
            maximum: 95,
            description:
              'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
          }),
        ),
        floor: t.Optional(
          t.Object(
            {
              id: t.String({ description: 'The building id' }),
              level: t.Number({
                minimum: -999,
                maximum: 999,
                description: 'The floor in the building in integer format',
              }),
              name: t.String({ description: 'The building name' }),
            },
            { description: 'The building where the measurements were taken' },
          ),
        ),
        heading: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 359,
            description:
              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
          }),
        ),
        lat: t.Number({
          minimum: -90,
          maximum: 90,
          description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        }),
        lng: t.Number({
          minimum: -180,
          maximum: 180,
          description:
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        }),
        satellitecount: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 50,
            description:
              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
          }),
        ),
        speed: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description:
              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
          }),
        ),
        timestamp: t.Optional(
          t.Integer({
            minimum: 2,
            maximum: 4102448400000,
            description: 'Timestamp of the position',
          }),
        ),
        type: t.Optional(
          t.String({
            description:
              "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
          }),
        ),
        wlancount: t.Optional(
          t.Integer({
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
  scan: t.Optional(
    t.Object(
      {
        bt: t.Optional(
          t.Array(
            t.Object(
              {
                eddystoneId: t.Optional(
                  t.String({
                    minLength: 24,
                    maxLength: 24,
                    description:
                      'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                  }),
                ),
                iBeaconId: t.Optional(
                  t.String({
                    minLength: 28,
                    maxLength: 28,
                    description:
                      'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                  }),
                ),
                mac: t.Optional(
                  t.String({
                    pattern:
                      '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                    description:
                      'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                  }),
                ),
                rss: t.Integer({
                  minimum: -128,
                  maximum: 0,
                  description: 'Received signal strength (dBm) at the terminal',
                }),
                timestamp: t.Optional(t.Date({ description: 'Time of the measurement (UTC)' })),
              },
              {
                description:
                  'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
              },
            ),
            { maxItems: 128, description: 'Bluetooth access points' },
          ),
        ),
        cdma: t.Optional(
          t.Array(
            t.Object(
              {
                baselat: t.Optional(
                  t.Number({
                    minimum: -90,
                    maximum: 90,
                    description: 'Base station latitude (Optional)',
                  }),
                ),
                baselng: t.Optional(
                  t.Number({
                    minimum: -180,
                    maximum: 180,
                    description: 'Base station longitude (Optional)',
                  }),
                ),
                bsid: t.Integer({
                  minimum: 0,
                  maximum: 65535,
                  description: 'Base Station ID, BID',
                }),
                channel: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 2047,
                    description:
                      'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                  }),
                ),
                nid: t.Integer({ minimum: 0, maximum: 65535, description: 'Network Id, NID' }),
                nmr: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        bsid: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 65535,
                            description: 'Base Station ID (Optional)',
                          }),
                        ),
                        channel: t.Integer({
                          minimum: 0,
                          maximum: 2047,
                          description: 'CDMA channel frequency',
                        }),
                        frequency: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 2047,
                            description: "Deprecated. Use 'channel' instead.",
                          }),
                        ),
                        pilotpower: t.Optional(
                          t.Integer({
                            minimum: -142,
                            maximum: -49,
                            description:
                              'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                          }),
                        ),
                        pnoffset: t.Integer({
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
                pilotpower: t.Optional(
                  t.Integer({
                    minimum: -142,
                    maximum: -49,
                    description:
                      'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                  }),
                ),
                pnoffset: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 511,
                    description:
                      'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                  }),
                ),
                rz: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 4095,
                    description: 'Registration zone (Optional)',
                  }),
                ),
                sid: t.Integer({ minimum: 1, maximum: 32767, description: 'System Id, SID' }),
                timestamp: t.Optional(
                  t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
                ),
              },
              { description: 'CDMA measurement' },
            ),
            { maxItems: 16, description: 'CDMA cells' },
          ),
        ),
        country: t.Optional(
          t.Object(
            { mcc: t.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }) },
            {
              description:
                'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
            },
          ),
        ),
        gps: t.Optional(
          t.Object(
            {
              accuracy: t.Number({
                minimum: 0,
                description:
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
              }),
              alt: t.Optional(
                t.Number({
                  description:
                    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                }),
              ),
              altaccuracy: t.Optional(
                t.Number({
                  minimum: 0,
                  description:
                    "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                }),
              ),
              heading: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 359,
                  description:
                    'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                }),
              ),
              lat: t.Number({
                minimum: -90,
                maximum: 90,
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
              lng: t.Number({
                minimum: -180,
                maximum: 180,
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
              satellitecount: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 50,
                  description:
                    "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                }),
              ),
              speed: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 9007199254740991,
                  description:
                    'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                }),
              ),
              timestamp: t.Optional(
                t.Integer({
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
        gsm: t.Optional(
          t.Array(
            t.Object(
              {
                bcch: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 1023,
                    description:
                      'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                  }),
                ),
                bsic: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 63,
                    description:
                      'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                  }),
                ),
                cid: t.Integer({
                  minimum: 0,
                  maximum: 65535,
                  description:
                    'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                }),
                lac: t.Integer({ minimum: 1, maximum: 65535, description: 'Location Area Code' }),
                mcc: t.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
                mnc: t.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
                nmr: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        bcch: t.Integer({
                          minimum: 0,
                          maximum: 1023,
                          description:
                            'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                        }),
                        bsic: t.Integer({
                          minimum: 0,
                          maximum: 63,
                          description: 'Base Station Identity Code (for instance, color code)',
                        }),
                        cid: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 65535,
                            description: 'Cell Identifier (Optional)',
                          }),
                        ),
                        lac: t.Optional(
                          t.Integer({
                            minimum: 1,
                            maximum: 65535,
                            description: 'Location Area Code (Optional)',
                          }),
                        ),
                        rxlevel: t.Optional(
                          t.Integer({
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
                rxlevel: t.Optional(
                  t.Integer({
                    minimum: -110,
                    maximum: -25,
                    description:
                      'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                  }),
                ),
                ta: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 63,
                    description:
                      'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                  }),
                ),
                timestamp: t.Optional(
                  t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
                ),
              },
              { description: 'GSM measurement' },
            ),
            { maxItems: 16, description: 'GSM cells (GERAN)' },
          ),
        ),
        lte: t.Optional(
          t.Array(
            t.Object(
              {
                cid: t.Integer({
                  minimum: 0,
                  maximum: 268435455,
                  description:
                    'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                }),
                earfcn: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 65535,
                    description:
                      'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                  }),
                ),
                mcc: t.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
                mnc: t.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
                nmr: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        cid: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 268435455,
                            description: 'E-UTRA Cell Identifier (Optional)',
                          }),
                        ),
                        earfcn: t.Integer({
                          minimum: 0,
                          maximum: 65535,
                          description: 'Evolved Absolute Radio Frequency Channel',
                        }),
                        pci: t.Integer({
                          minimum: 0,
                          maximum: 503,
                          description: 'Physical Cell Identity',
                        }),
                        rsrp: t.Optional(
                          t.Integer({
                            minimum: -140,
                            maximum: -44,
                            description:
                              'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                          }),
                        ),
                        rsrq: t.Optional(
                          t.Number({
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
                pci: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 503,
                    description:
                      'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                  }),
                ),
                rsrp: t.Optional(
                  t.Integer({
                    minimum: -140,
                    maximum: -44,
                    description:
                      'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                  }),
                ),
                rsrq: t.Optional(
                  t.Number({
                    minimum: -19.5,
                    maximum: -3,
                    description:
                      'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                  }),
                ),
                ta: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 1282,
                    description:
                      'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                  }),
                ),
                tac: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 65535,
                    description: 'Tracking Area Code (Optional)',
                  }),
                ),
                timestamp: t.Optional(
                  t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
                ),
              },
              { description: 'LTE measurement' },
            ),
            { maxItems: 16, description: 'LTE cells (E-UTRA, 4G)' },
          ),
        ),
        tdscdma: t.Optional(
          t.Array(
            t.Object(
              {
                cellparams: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 127,
                    description:
                      'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                  }),
                ),
                cid: t.Integer({
                  minimum: 0,
                  maximum: 268435455,
                  description:
                    'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                }),
                lac: t.Optional(
                  t.Integer({
                    minimum: 1,
                    maximum: 65535,
                    description: 'Location Area Code (Optional)',
                  }),
                ),
                mcc: t.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
                mnc: t.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
                nmr: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        cellparams: t.Integer({
                          minimum: 0,
                          maximum: 127,
                          description: 'Cell Parameters ID (CDMA Spreading Code ID)',
                        }),
                        cid: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 268435455,
                            description: 'Cell Identifier (uc-id) (Optional)',
                          }),
                        ),
                        pathloss: t.Optional(
                          t.Integer({
                            minimum: 46,
                            maximum: 158,
                            description:
                              'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                          }),
                        ),
                        rscp: t.Optional(
                          t.Integer({
                            minimum: -120,
                            maximum: -25,
                            description:
                              'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          }),
                        ),
                        uarfcn: t.Integer({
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
                pathloss: t.Optional(
                  t.Integer({
                    minimum: 46,
                    maximum: 158,
                    description:
                      'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                  }),
                ),
                rscp: t.Optional(
                  t.Integer({
                    minimum: -120,
                    maximum: -25,
                    description:
                      'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                  }),
                ),
                ta: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 1530,
                    description:
                      'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                  }),
                ),
                timestamp: t.Optional(
                  t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
                ),
                uarfcn: t.Optional(
                  t.Integer({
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
        wcdma: t.Optional(
          t.Array(
            t.Object(
              {
                cid: t.Integer({
                  minimum: 0,
                  maximum: 268435455,
                  description:
                    'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                }),
                lac: t.Optional(
                  t.Integer({
                    minimum: 1,
                    maximum: 65535,
                    description: 'Location Area Code (Optional)',
                  }),
                ),
                mcc: t.Integer({ minimum: 200, maximum: 999, description: 'Mobile Country Code' }),
                mnc: t.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
                nmr: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        cid: t.Optional(
                          t.Integer({
                            minimum: 0,
                            maximum: 268435455,
                            description: 'UTRAN Cell Identifier (uc-id) (Optional)',
                          }),
                        ),
                        pathloss: t.Optional(
                          t.Integer({
                            minimum: 46,
                            maximum: 158,
                            description: 'UTRAN path loss (dB) (Optional).',
                          }),
                        ),
                        psc: t.Integer({
                          minimum: 0,
                          maximum: 511,
                          description:
                            'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                        }),
                        rscp: t.Optional(
                          t.Integer({
                            minimum: -120,
                            maximum: -25,
                            description:
                              'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          }),
                        ),
                        uarfcndl: t.Integer({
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
                pathloss: t.Optional(
                  t.Integer({
                    minimum: 46,
                    maximum: 158,
                    description: 'UTRAN path loss (dB) (Optional).',
                  }),
                ),
                psc: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 511,
                    description:
                      'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                  }),
                ),
                rscp: t.Optional(
                  t.Integer({
                    minimum: -120,
                    maximum: -25,
                    description:
                      'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                  }),
                ),
                timestamp: t.Optional(
                  t.Date({ description: 'Time of the cell measurement (UTC) (Optional)' }),
                ),
                uarfcndl: t.Optional(
                  t.Integer({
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
        wlan: t.Optional(
          t.Array(
            t.Object(
              {
                band: t.Optional(
                  t.UnionEnum([2.4, 3.65, 5], {
                    description:
                      'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                    default: undefined,
                  }),
                ),
                mac: t.String({
                  pattern:
                    '^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$',
                  description:
                    "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                }),
                powrx: t.Optional(
                  t.Integer({
                    minimum: -128,
                    maximum: 0,
                    description: 'Received signal level (dBm) at the terminal (Optional)',
                  }),
                ),
                timestamp: t.Optional(
                  t.Date({ description: 'Time of the wlan measurement (UTC) (Optional)' }),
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
  system: t.Optional(
    t.Object(
      {
        client: t.Optional(
          t.Object(
            {
              accelerometerSensorRange: t.Optional(
                t.Array(t.Integer({ minimum: -1000, maximum: 1000 }), {
                  maxItems: 5,
                  description:
                    'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                }),
              ),
              diagnosticscode: t.Optional(t.Number({ description: 'Device diagnostics code.' })),
              diskquota: t.Optional(
                t.Number({ minimum: 0, description: 'Available disk quota in kilobytes.' }),
              ),
              firmware: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 150,
                  description: 'Device firmware version information',
                }),
              ),
              hasAccelerometerSensor: t.Optional(
                t.Boolean({
                  description: 'True if a device has a sensor to measure acceleration.',
                }),
              ),
              hasAttachSensor: t.Optional(
                t.Boolean({
                  description:
                    'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                }),
              ),
              hasHumiditySensor: t.Optional(
                t.Boolean({ description: 'True if a device has a sensor to measure humidity.' }),
              ),
              hasNoBattery: t.Optional(
                t.Boolean({ description: 'False if a device has a battery.' }),
              ),
              hasPressureSensor: t.Optional(
                t.Boolean({ description: 'True if a device has a sensor to measure pressure.' }),
              ),
              hasTamperSensor: t.Optional(
                t.Boolean({
                  description: 'True if a device has a sensor to detect if device is disassembled.',
                }),
              ),
              hasTemperatureSensor: t.Optional(
                t.Boolean({ description: 'True if a device has a sensor to measure temperature.' }),
              ),
              homenetwork: t.Optional(
                t.Array(
                  t.Object(
                    {
                      mcc: t.Optional(
                        t.Integer({
                          minimum: 200,
                          maximum: 999,
                          description: 'Mobile Country Code',
                        }),
                      ),
                      mnc: t.Optional(
                        t.Integer({ minimum: 0, maximum: 999, description: 'Mobile Network Code' }),
                      ),
                      nid: t.Optional(
                        t.Integer({ minimum: 0, maximum: 65535, description: 'Network Id, NID' }),
                      ),
                      sid: t.Optional(
                        t.Integer({ minimum: 1, maximum: 32767, description: 'System Id, SID' }),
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
              manufacturer: t.Optional(
                t.String({
                  minLength: 2,
                  maxLength: 50,
                  description: 'Manufacturer of the device (hardware)',
                }),
              ),
              model: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'Model of the device (hardware)',
                }),
              ),
              modules: t.Optional(
                t.Array(
                  t.Object(
                    {
                      firmwareVersion: t.Optional(
                        t.String({
                          minLength: 3,
                          maxLength: 60,
                          description: 'Installed firmware version',
                        }),
                      ),
                      manufacturer: t.Optional(
                        t.String({ minLength: 2, maxLength: 50, description: 'Manufacturer name' }),
                      ),
                      model: t.Optional(
                        t.String({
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
              name: t.Optional(
                t.String({
                  minLength: 3,
                  maxLength: 50,
                  description: 'Name of the client software accessing the HERE API',
                }),
              ),
              platform: t.Optional(
                t.String({
                  minLength: 3,
                  maxLength: 50,
                  description:
                    'Software platform information of the device, for example operating system name and version.',
                }),
              ),
              version: t.Optional(
                t.String({
                  minLength: 3,
                  maxLength: 60,
                  description:
                    'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                }),
              ),
            },
            {
              example: {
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
              description: 'Information about the client device.\n',
            },
          ),
        ),
        iccid: t.Optional(
          t.String({
            minLength: 18,
            maxLength: 22,
            description: 'SIM card integrated circuit card identifier (ICCID)',
          }),
        ),
        imsi: t.Optional(
          t.String({
            pattern: '^[0-9]{1,15}$',
            example: '123456789012345',
            description: "The IMSI of the device's SIM card.\n",
          }),
        ),
        mode: t.Optional(
          t.UnionEnum(['unknown', 'normal', 'flight', 'transport', 'sleep'], {
            description:
              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
            default: undefined,
          }),
        ),
        phoneNumber: t.Optional(
          t.String({
            pattern: '^\\+[1-9]\\d{1,14}$',
            example: '+491234567890',
            description:
              'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
          }),
        ),
        reportedSensorData: t.Optional(
          t.Object(
            {
              accelerationG: t.Optional(
                t.Number({
                  minimum: -100,
                  maximum: 100,
                  description: 'A g-force value of acceleration.',
                }),
              ),
              batteryIsCharging: t.Optional(
                t.Boolean({ description: 'True if device battery is charging.' }),
              ),
              batteryLevel: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 100,
                  description: 'A value of percentage battery level.',
                }),
              ),
              deviceIsAttached: t.Optional(
                t.Boolean({ description: 'True if device is attached to an object.' }),
              ),
              deviceIsStationary: t.Optional(
                t.Boolean({ description: "True if device hasn't detected movement." }),
              ),
              deviceIsTampered: t.Optional(
                t.Boolean({ description: 'True if device is tampered.' }),
              ),
              pressureHpa: t.Optional(
                t.Number({
                  minimum: 300,
                  maximum: 1500,
                  description: 'A value of pressure in hectopascal.',
                }),
              ),
              relativeHumidity: t.Optional(
                t.Number({
                  minimum: 0,
                  maximum: 100,
                  description: 'A value of relative humidity in percent.',
                }),
              ),
              temperatureC: t.Optional(
                t.Number({
                  minimum: -70,
                  maximum: 100,
                  description: 'A value of temperature in celcius.',
                }),
              ),
              tiltDegree: t.Optional(t.Number({ description: 'A value of tilt in degrees.' })),
            },
            { description: 'The last known device sensor data reported by the device.\n' },
          ),
        ),
        stateVersion: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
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
  timestamp: t.Integer({
    minimum: 2,
    maximum: 4102448400000,
    description:
      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
  }),
})

export const TimestampValueSchema = t.Object(
  {
    timestamp: t.Date({ description: 'Timestamp of the beginning of the interval\n' }),
    value: t.Number({
      description:
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
    }),
  },
  { title: 'timestamp-value' },
)

export const TotalSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'Total number of elements that can be received with current query.',
  default: 0,
})

export const TotalAddedDevicesSchema = t.Object({
  totalAddedDevices: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of external devices added to the connector.',
  }),
})

export const TotalDevicesSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The total number of devices to be uploaded in this job.',
})

export const TrackingIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description:
    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
})

export const TrackingIdOrShipmentIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description:
    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
})

export const TrackingIdValueSchema = t.Object(
  {
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Tracking ID on which the `value` is calculated\n',
    }),
    value: t.Number({
      description:
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
    }),
  },
  { title: 'trackingId-value' },
)

export const TrackingIdsSchema = t.Array(
  t.String({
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
)

export const TrainingResponseSchema = t.Object({
  trainingStatus: t.Object({
    metadata: t.Optional(
      t.Object({
        coordinate: t.Optional(
          t.Object(
            {
              lat: t.Number({
                minimum: -90,
                maximum: 90,
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
              lng: t.Number({
                minimum: -180,
                maximum: 180,
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
            },
            { description: 'Training data position' },
          ),
        ),
        timestamp: t.Optional(
          t.Integer({ minimum: 2, maximum: 4102448400000, description: 'Training data timestamp' }),
        ),
        trackingId: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 50,
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        ),
        usedWlanApCount: t.Number({
          description: 'The number of WLAN access point used in training',
        }),
      }),
    ),
    trained: t.Boolean({ description: 'True if the POI geofence is trained' }),
  }),
})

export const TrainingTestResponseSchema = t.Object({
  metadata: t.Optional(
    t.Object({
      coordinate: t.Optional(
        t.Object(
          {
            lat: t.Number({
              minimum: -90,
              maximum: 90,
              description:
                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
            }),
            lng: t.Number({
              minimum: -180,
              maximum: 180,
              description:
                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
            }),
          },
          { description: 'Training data position' },
        ),
      ),
      timestamp: t.Optional(
        t.Integer({ minimum: 2, maximum: 4102448400000, description: 'Training data timestamp' }),
      ),
      trackingId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      ),
      usedWlanApCount: t.Number({
        description: 'The number of WLAN access point used in training',
      }),
    }),
  ),
  reason: t.Optional(t.String()),
  success: t.Boolean(),
})

export const TransitionSchema = t.Object(
  {
    geofence: t.Optional(
      t.Union([
        t.Object(
          {
            definition: t.Object(
              {
                center: t.Object(
                  {
                    lat: t.Number({
                      minimum: -90,
                      maximum: 90,
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                    lng: t.Number({
                      minimum: -180,
                      maximum: 180,
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                  },
                  { description: 'The coordinates of the center point of the circle.' },
                ),
                floor: t.Optional(
                  t.Object(
                    {
                      id: t.String({
                        minLength: 1,
                        maxLength: 100,
                        description: 'The building ID',
                      }),
                      level: t.Optional(
                        t.Number({
                          minimum: -999,
                          maximum: 999,
                          description: 'The floor of the geofence in integer format',
                        }),
                      ),
                      name: t.String({
                        minLength: 1,
                        maxLength: 255,
                        description: 'The building name',
                      }),
                    },
                    { description: 'The building associated with the geofence' },
                  ),
                ),
                radius: t.Number({
                  minimum: 0,
                  description: 'The radius of the circle in meters.',
                }),
              },
              { description: 'An object that defines the area of a circular geofence' },
            ),
            description: t.Optional(
              t.String({
                maxLength: 1000,
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: t.Optional(
              t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
            ),
            type: t.Literal('circle', { description: 'The geofence type.' }),
          },
          { title: 'Circle' },
        ),
        t.Object(
          {
            definition: t.Object(
              {
                floor: t.Optional(
                  t.Object(
                    {
                      id: t.String({
                        minLength: 1,
                        maxLength: 100,
                        description: 'The building ID',
                      }),
                      level: t.Optional(
                        t.Number({
                          minimum: -999,
                          maximum: 999,
                          description: 'The floor of the geofence in integer format',
                        }),
                      ),
                      name: t.String({
                        minLength: 1,
                        maxLength: 255,
                        description: 'The building name',
                      }),
                    },
                    { description: 'The building associated with the geofence' },
                  ),
                ),
                points: t.Array(
                  t.Object({
                    lat: t.Number({
                      minimum: -90,
                      maximum: 90,
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                    lng: t.Number({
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
            description: t.Optional(
              t.String({
                maxLength: 1000,
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: t.Optional(
              t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
            ),
            type: t.Literal('polygon', { description: 'The geofence type.' }),
          },
          { title: 'Polygon' },
        ),
        t.Object(
          {
            definition: t.Optional(
              t.Object(
                {
                  floor: t.Optional(
                    t.Object(
                      {
                        id: t.String({
                          minLength: 1,
                          maxLength: 100,
                          description: 'The building ID',
                        }),
                        level: t.Optional(
                          t.Number({
                            minimum: -999,
                            maximum: 999,
                            description: 'The floor of the geofence in integer format',
                          }),
                        ),
                        name: t.String({
                          minLength: 1,
                          maxLength: 255,
                          description: 'The building name',
                        }),
                      },
                      { description: 'The building associated with the geofence' },
                    ),
                  ),
                  location: t.Optional(
                    t.Object(
                      {
                        address: t.Optional(
                          t.String({ minLength: 1, maxLength: 255, description: 'Address' }),
                        ),
                        country: t.Optional(
                          t.String({ minLength: 1, maxLength: 255, description: 'Country' }),
                        ),
                        position: t.Optional(
                          t.Object(
                            {
                              lat: t.Number({
                                minimum: -90,
                                maximum: 90,
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                              lng: t.Number({
                                minimum: -180,
                                maximum: 180,
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                            },
                            { description: 'Coordinates for visualization purposes' },
                          ),
                        ),
                        room: t.Optional(
                          t.String({ minLength: 1, maxLength: 100, description: 'The room ID' }),
                        ),
                      },
                      { description: 'Details of the geofence location' },
                    ),
                  ),
                },
                { description: 'An object that defines the area of a POI geofence.' },
              ),
            ),
            description: t.Optional(
              t.String({
                maxLength: 1000,
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: t.Optional(
              t.String({ maxLength: 50, description: 'A human-readable name of the geofence.' }),
            ),
            type: t.Literal('poi', { description: 'The geofence type.' }),
          },
          { title: 'POI' },
        ),
      ]),
    ),
    geofenceId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    inOut: t.UnionEnum(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE'], { default: undefined }),
    notificationStatus: t.UnionEnum(['SENT', 'NOT_SENT'], { default: undefined }),
    timestamp: t.Integer({
      minimum: 2,
      maximum: 4102448400000,
      description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
    }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  },
  {
    additionalProperties: false,
    example: {
      geofence:
        '{ "name": "Berlin Office", "type": "circle", "definition": { "center": { "lat": 52.5308398, "lng": 13.38490035}, "radius": 100 }, "description": "An area in berlin" }',
      geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
      inOut: 'PING_IN_FENCE',
      notificationStatus: 'NOT_SENT',
      timestamp: 1499258057036,
      trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
    },
    description:
      '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
  },
)

export const TransportModeSchema = t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
  description: 'Transport mode of the segment',
  default: undefined,
})

export const TypeSchema = t.UnionEnum(['create', 'delete'], {
  description: 'Type of bulk job (either `create` or `delete`)',
  default: undefined,
})

export const TypeLabelSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description:
    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
})

export const UnclaimOnlySchema = t.Boolean({
  description:
    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
  default: false,
})

export const UpdateResponseSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'], {
        description: 'Status of the bulk upload.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateSegmentBodySchema = t.Object(
  {
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
    providedEta: t.Optional(t.Date({ description: 'ETA for the segment' })),
    providedEtd: t.Optional(t.Date({ description: 'ETD for the segment' })),
    status: t.Optional(
      t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
        description: 'Status of the segment',
        default: undefined,
      }),
    ),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'ID of the tracking device that produces data for the segment',
      }),
    ),
    transportMode: t.Optional(
      t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
        description: 'Transport mode of the segment',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      description: 'From factory to port',
      name: 'Truck transport',
      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
      transportMode: 'truck',
    },
    description: 'A segment of a shipment.',
  },
)

export const UpdateSegmentPlanBodySchema = t.Object(
  {
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the segment' }),
    ),
    durationS: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Segment duration in seconds.',
      }),
    ),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
    trackingId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: 'ID of the tracking device that produces data for this segment',
      }),
    ),
    transportMode: t.Optional(
      t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
        description: 'Transport mode of the segment',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      description: 'From factory to port',
      durationS: 3600,
      name: 'Truck transport',
      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
      transportMode: 'truck',
    },
    description: 'A segment of a shipment plan.',
  },
)

export const UpdateShipmentBodySchema = t.Object(
  {
    autoStart: t.Optional(
      t.Boolean({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      }),
    ),
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
    providedEta: t.Optional(t.Date({ description: 'ETA for the shipment' })),
    providedEtd: t.Optional(t.Date({ description: 'ETD for the shipment' })),
    ruleIds: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    segments: t.Optional(
      t.Array(
        t.Object(
          {
            description: t.Optional(
              t.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            destination: t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Destination location of this segment',
            }),
            name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
            origin: t.String({
              pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Origin location of this segment',
            }),
            providedEta: t.Optional(t.Date({ description: 'ETA for the segment' })),
            providedEtd: t.Optional(t.Date({ description: 'ETD for the segment' })),
            trackingId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'ID of the tracking device that produces data for this segment',
              }),
            ),
            transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
              description: 'Transport mode of the segment',
              default: undefined,
            }),
          },
          {
            additionalProperties: false,
            example: {
              description: 'From factory to port',
              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              name: 'Truck transport',
              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
            description: 'A segment of a shipment.',
          },
        ),
        {
          minItems: 1,
          maxItems: 20,
          description: 'Array of objects each defining the origin and destination of the segment',
        },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
        description: 'Status of the shipment',
        default: undefined,
      }),
    ),
    subShipment: t.Optional(
      t.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
    ),
  },
  { additionalProperties: false, description: 'Body for updating a shipment' },
)

export const UpdateShipmentPlanBodySchema = t.Object(
  {
    autoStart: t.Optional(
      t.Boolean({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      }),
    ),
    description: t.Optional(
      t.String({ maxLength: 1000, description: 'Description of the shipment' }),
    ),
    name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
    ruleIds: t.Optional(
      t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
        maxItems: 10,
        description: 'Array of `ruleId`s to associate with the shipment',
      }),
    ),
    subShipment: t.Optional(
      t.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
    ),
  },
  { additionalProperties: false, description: 'Body for updating a shipment plan' },
)

export const UpdateStatusRequestBodySchema = t.Object(
  { action: t.UnionEnum(['cancel', 'acknowledge'], { default: undefined }) },
  { additionalProperties: false },
)

export const UtilizationCountSchema = t.Intersect(
  [
    t.Object({
      UNUTILIZED: t.Number({ description: 'Number of devices currently in this event state.\n' }),
      UTILIZED: t.Number({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: t.Literal('utilization'),
    }),
    t.Object({
      ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
      total: t.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { title: 'utilization' },
)

export const ValueSchema = t.Number({
  description:
    'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
})

export const ValueCountSchema = t.Intersect(
  [
    t.Object({
      EVENT: t.Number({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: t.Literal('acceleration'),
    }),
    t.Object({
      ruleId: t.Optional(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' })),
      total: t.Number({
        description: 'Number of devices associated to the respective rule or rules.',
      }),
    }),
  ],
  { title: 'acceleration' },
)
