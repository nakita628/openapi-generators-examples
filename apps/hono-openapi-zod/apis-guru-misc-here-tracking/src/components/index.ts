import * as z from 'zod'

export const AbortFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Flag telling if the data upload should be aborted' })
  .meta({ ref: 'abortFlag' })

export type AbortFlag = z.infer<typeof AbortFlagSchema>

export const AddConnectorExternalDevicesSchema = z
  .array(
    z.strictObject({
      enabled: z
        .boolean()
        .meta({
          description:
            'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
        })
        .exactOptional(),
      externalDeviceId: z.string().min(1).max(50),
      externalDeviceInfo: z
        .object({})
        .meta({
          description: 'Other extra information related to the external device or shipment ID.',
        })
        .exactOptional(),
    }),
  )
  .min(1)
  .max(100)
  .meta({ ref: 'addConnectorExternalDevices' })

export type AddConnectorExternalDevices = z.infer<typeof AddConnectorExternalDevicesSchema>

export const AddDevicesRequestBodySchema = z
  .array(
    z.xor([
      z.strictObject({
        areaBased: z
          .boolean()
          .default(false)
          .meta({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
          })
          .exactOptional(),
        distanceM: z
          .number()
          .min(0)
          .meta({
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          })
          .exactOptional(),
        geofences: z
          .array(z.uuid().meta({ description: 'Geofence ID' }))
          .max(10)
          .meta({ description: 'Geofence IDs to be associated with the device' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'The name of the device. Must be unique within a project.' }),
        rules: z
          .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
          .max(10)
          .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
          .exactOptional(),
        sampleMs: z
          .number()
          .min(0)
          .meta({ description: 'The rate at which to sample signals in milliseconds' })
          .exactOptional(),
        sendMs: z
          .number()
          .min(0)
          .meta({ description: 'The rate at which to send sample results in milliseconds' })
          .exactOptional(),
        tags: z
          .array(z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }))
          .max(10)
          .meta({ description: 'Arbitrary tags to be assigned to the device' })
          .exactOptional(),
        type: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          })
          .exactOptional(),
      }),
      z.strictObject({
        areaBased: z
          .boolean()
          .default(false)
          .meta({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
          })
          .exactOptional(),
        deviceId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Device ID of a provisioned device' }),
        distanceM: z
          .number()
          .min(0)
          .meta({
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          })
          .exactOptional(),
        geofences: z
          .array(z.uuid().meta({ description: 'Geofence ID' }))
          .max(10)
          .meta({ description: 'Geofence IDs to be associated with the device' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'The name of the device. Must be unique within a project.' }),
        rules: z
          .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
          .max(10)
          .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
          .exactOptional(),
        sampleMs: z
          .number()
          .min(0)
          .meta({ description: 'The rate at which to sample signals in milliseconds' })
          .exactOptional(),
        sendMs: z
          .number()
          .min(0)
          .meta({ description: 'The rate at which to send sample results in milliseconds' })
          .exactOptional(),
        tags: z
          .array(z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }))
          .max(10)
          .meta({ description: 'Arbitrary tags to be assigned to the device' })
          .exactOptional(),
        type: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          })
          .exactOptional(),
      }),
      z.strictObject({
        areaBased: z
          .boolean()
          .default(false)
          .meta({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
          })
          .exactOptional(),
        distanceM: z
          .number()
          .min(0)
          .meta({
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          })
          .exactOptional(),
        externalId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description: 'Virtual device external ID, only present when the device is virtual',
          }),
        geofences: z
          .array(z.uuid().meta({ description: 'Geofence ID' }))
          .max(10)
          .meta({ description: 'Geofence IDs to be associated with the device' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'The name of the device. Must be unique within a project.' }),
        rules: z
          .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
          .max(10)
          .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
          .exactOptional(),
        sampleMs: z
          .number()
          .min(0)
          .meta({ description: 'The rate at which to sample signals in milliseconds' })
          .exactOptional(),
        sendMs: z
          .number()
          .min(0)
          .meta({ description: 'The rate at which to send sample results in milliseconds' })
          .exactOptional(),
        tags: z
          .array(z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }))
          .max(10)
          .meta({ description: 'Arbitrary tags to be assigned to the device' })
          .exactOptional(),
        type: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          })
          .exactOptional(),
      }),
      z.strictObject({
        areaBased: z
          .boolean()
          .default(false)
          .meta({
            description:
              'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
          })
          .exactOptional(),
        connectorId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Identifier of the connector.' }),
        distanceM: z
          .number()
          .min(0)
          .meta({
            description:
              'Send an update if the device has moved farther than the specified distance in meters',
          })
          .exactOptional(),
        externalDeviceId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Identifier of the device on the external cloud.' }),
        geofences: z
          .array(z.uuid().meta({ description: 'Geofence ID' }))
          .max(10)
          .meta({ description: 'Geofence IDs to be associated with the device' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'The name of the device. Must be unique within a project.' }),
        rules: z
          .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
          .max(10)
          .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
          .exactOptional(),
        sampleMs: z
          .number()
          .min(0)
          .meta({ description: 'The rate at which to sample signals in milliseconds' })
          .exactOptional(),
        sendMs: z
          .number()
          .min(0)
          .meta({ description: 'The rate at which to send sample results in milliseconds' })
          .exactOptional(),
        tags: z
          .array(z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }))
          .max(10)
          .meta({ description: 'Arbitrary tags to be assigned to the device' })
          .exactOptional(),
        type: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          })
          .exactOptional(),
      }),
    ]),
  )
  .meta({ ref: 'addDevicesRequestBody' })

export type AddDevicesRequestBody = z.infer<typeof AddDevicesRequestBodySchema>

export const AddDevicesRequestBodyExternalCloudVariantSchema = z
  .strictObject({
    areaBased: z
      .boolean()
      .default(false)
      .meta({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
      })
      .exactOptional(),
    connectorId: z.string().min(1).max(50).meta({ description: 'Identifier of the connector.' }),
    distanceM: z
      .number()
      .min(0)
      .meta({
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      })
      .exactOptional(),
    externalDeviceId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Identifier of the device on the external cloud.' }),
    geofences: z
      .array(z.uuid().meta({ description: 'Geofence ID' }))
      .max(10)
      .meta({ description: 'Geofence IDs to be associated with the device' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'The name of the device. Must be unique within a project.' }),
    rules: z
      .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
      .max(10)
      .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
      .exactOptional(),
    sampleMs: z
      .number()
      .min(0)
      .meta({ description: 'The rate at which to sample signals in milliseconds' })
      .exactOptional(),
    sendMs: z
      .number()
      .min(0)
      .meta({ description: 'The rate at which to send sample results in milliseconds' })
      .exactOptional(),
    tags: z
      .array(z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }))
      .max(10)
      .meta({ description: 'Arbitrary tags to be assigned to the device' })
      .exactOptional(),
    type: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'addDevicesRequestBodyExternalCloudVariant' })

export type AddDevicesRequestBodyExternalCloudVariant = z.infer<
  typeof AddDevicesRequestBodyExternalCloudVariantSchema
>

export const AddDevicesRequestBodyExternalDeviceVariantSchema = z
  .strictObject({
    areaBased: z
      .boolean()
      .default(false)
      .meta({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
      })
      .exactOptional(),
    distanceM: z
      .number()
      .min(0)
      .meta({
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      })
      .exactOptional(),
    externalId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Virtual device external ID, only present when the device is virtual' }),
    geofences: z
      .array(z.uuid().meta({ description: 'Geofence ID' }))
      .max(10)
      .meta({ description: 'Geofence IDs to be associated with the device' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'The name of the device. Must be unique within a project.' }),
    rules: z
      .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
      .max(10)
      .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
      .exactOptional(),
    sampleMs: z
      .number()
      .min(0)
      .meta({ description: 'The rate at which to sample signals in milliseconds' })
      .exactOptional(),
    sendMs: z
      .number()
      .min(0)
      .meta({ description: 'The rate at which to send sample results in milliseconds' })
      .exactOptional(),
    tags: z
      .array(z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }))
      .max(10)
      .meta({ description: 'Arbitrary tags to be assigned to the device' })
      .exactOptional(),
    type: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'addDevicesRequestBodyExternalDeviceVariant' })

export type AddDevicesRequestBodyExternalDeviceVariant = z.infer<
  typeof AddDevicesRequestBodyExternalDeviceVariantSchema
>

export const AddDevicesRequestBodyProvisionedVariantSchema = z
  .strictObject({
    areaBased: z
      .boolean()
      .default(false)
      .meta({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
      })
      .exactOptional(),
    deviceId: z.string().min(1).max(50).meta({ description: 'Device ID of a provisioned device' }),
    distanceM: z
      .number()
      .min(0)
      .meta({
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      })
      .exactOptional(),
    geofences: z
      .array(z.uuid().meta({ description: 'Geofence ID' }))
      .max(10)
      .meta({ description: 'Geofence IDs to be associated with the device' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'The name of the device. Must be unique within a project.' }),
    rules: z
      .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
      .max(10)
      .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
      .exactOptional(),
    sampleMs: z
      .number()
      .min(0)
      .meta({ description: 'The rate at which to sample signals in milliseconds' })
      .exactOptional(),
    sendMs: z
      .number()
      .min(0)
      .meta({ description: 'The rate at which to send sample results in milliseconds' })
      .exactOptional(),
    tags: z
      .array(z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }))
      .max(10)
      .meta({ description: 'Arbitrary tags to be assigned to the device' })
      .exactOptional(),
    type: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'addDevicesRequestBodyProvisionedVariant' })

export type AddDevicesRequestBodyProvisionedVariant = z.infer<
  typeof AddDevicesRequestBodyProvisionedVariantSchema
>

export const AddDevicesRequestBodyUnprovisionedVariantSchema = z
  .strictObject({
    areaBased: z
      .boolean()
      .default(false)
      .meta({
        description:
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
      })
      .exactOptional(),
    distanceM: z
      .number()
      .min(0)
      .meta({
        description:
          'Send an update if the device has moved farther than the specified distance in meters',
      })
      .exactOptional(),
    geofences: z
      .array(z.uuid().meta({ description: 'Geofence ID' }))
      .max(10)
      .meta({ description: 'Geofence IDs to be associated with the device' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'The name of the device. Must be unique within a project.' }),
    rules: z
      .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
      .max(10)
      .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
      .exactOptional(),
    sampleMs: z
      .number()
      .min(0)
      .meta({ description: 'The rate at which to sample signals in milliseconds' })
      .exactOptional(),
    sendMs: z
      .number()
      .min(0)
      .meta({ description: 'The rate at which to send sample results in milliseconds' })
      .exactOptional(),
    tags: z
      .array(z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }))
      .max(10)
      .meta({ description: 'Arbitrary tags to be assigned to the device' })
      .exactOptional(),
    type: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'addDevicesRequestBodyUnprovisionedVariant' })

export type AddDevicesRequestBodyUnprovisionedVariant = z.infer<
  typeof AddDevicesRequestBodyUnprovisionedVariantSchema
>

export const AddressSchema = z
  .object({
    city: z.string().max(100).meta({ description: 'City' }).exactOptional(),
    country: z.string().max(100).meta({ description: 'Country' }).exactOptional(),
    postalCode: z.string().max(10).meta({ description: 'Postal code' }).exactOptional(),
    state: z.string().max(100).meta({ description: 'State' }).exactOptional(),
    street: z.string().max(100).meta({ description: 'Street address' }).exactOptional(),
  })
  .meta({ description: 'Location address.' })
  .meta({ ref: 'address' })

export type Address = z.infer<typeof AddressSchema>

export const AreaBasedSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
  })
  .meta({ ref: 'areaBased' })

export type AreaBased = z.infer<typeof AreaBasedSchema>

export const AssociationConfigSchema = z
  .strictObject({
    geofenceIds: z
      .array(z.uuid().meta({ description: 'Geofence ID' }))
      .max(15)
      .meta({ description: 'Array of geofence IDs' }),
    ruleIds: z
      .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
      .max(15)
      .meta({ description: 'Array of rule IDs' }),
  })
  .meta({ ref: 'associationConfig' })

export type AssociationConfig = z.infer<typeof AssociationConfigSchema>

export const AutoStartSchema = z
  .boolean()
  .meta({
    description:
      'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
  })
  .meta({ ref: 'autoStart' })

export type AutoStart = z.infer<typeof AutoStartSchema>

export const AvailableDriversInfoSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z
        .strictObject({
          autoProvisionCallbackDevices: z
            .boolean()
            .meta({
              description:
                'If true, it indicates that this one is a self-provisioning callback driver.',
            })
            .exactOptional(),
          driverId: z.string().min(1).max(50).meta({ description: 'Identifier of the driver.' }),
          driverSyncMethod: z
            .enum(['push', 'pull', 'none'])
            .meta({ description: 'Driver synchronization method' }),
          driverType: z
            .enum(['tracker-device', 'transporter', 'internal'])
            .meta({ description: 'Driver type.' }),
          externalCloudInfoSchema: z.array(
            z.object({
              hidden: z
                .boolean()
                .meta({ description: 'Indicates whether cloud info parameter is hidden.' })
                .exactOptional(),
              key: z
                .string()
                .max(100)
                .meta({ description: 'Key of external cloud info parameter.' }),
              label: z.string().meta({ description: 'Label of external cloud info parameter.' }),
            }),
          ),
          provider: z
            .string()
            .meta({
              description: 'Name/description of the external cloud that the driver represents.\n',
            }),
          strategy: z.object({
            managerId: z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Identifier of the manager.' })
              .exactOptional(),
            name: z.string().meta({ description: 'A strategy name' }).exactOptional(),
          }),
          version: z.int().meta({ description: 'Version number of the driver.' }),
        })
        .meta({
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
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
  })
  .meta({ ref: 'availableDriversInfo' })

export type AvailableDriversInfo = z.infer<typeof AvailableDriversInfoSchema>

export const BatchCreateBodySchema = z
  .strictObject({
    geofenceIds: z
      .array(z.uuid().meta({ description: 'Geofence ID' }))
      .max(15)
      .meta({ description: 'Array of geofence IDs' }),
    ruleIds: z
      .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
      .max(15)
      .meta({ description: 'Array of rule IDs' }),
  })
  .meta({
    description:
      'Body containing arrays of ruleIds and geofenceIds to associate with the shipment or device.',
  })
  .meta({ ref: 'batchCreateBody' })

export type BatchCreateBody = z.infer<typeof BatchCreateBodySchema>

export const BatchDeleteBodySchema = z
  .strictObject({
    geofenceIds: z
      .array(z.uuid().meta({ description: 'Geofence ID' }))
      .max(15)
      .meta({ description: 'Array of geofence IDs' }),
    ruleIds: z
      .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
      .max(15)
      .meta({ description: 'Array of rule IDs' }),
  })
  .meta({
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate from the shipment or device.',
  })
  .meta({ ref: 'batchDeleteBody' })

export type BatchDeleteBody = z.infer<typeof BatchDeleteBodySchema>

export const BatchProvisionedAndClaimedDeviceSchema = z
  .strictObject({
    deviceId: z
      .string()
      .meta({
        description:
          'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      }),
    deviceSecret: z
      .string()
      .meta({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      })
      .exactOptional(),
    externalId: z
      .string()
      .meta({
        description: 'Virtual device external ID, only present when provisioning virtual devices.',
      })
      .exactOptional(),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A JSON object containing the newly created device credentials',
    examples: [
      {
        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
        trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
      },
    ],
  })
  .meta({ ref: 'batchProvisionedAndClaimedDevice' })

export type BatchProvisionedAndClaimedDevice = z.infer<
  typeof BatchProvisionedAndClaimedDeviceSchema
>

export const BatchUpdateDeviceAssociationsBodySchema = z
  .strictObject({
    newRules: z
      .strictObject({
        geofenceIds: z
          .array(z.uuid().meta({ description: 'Geofence ID' }))
          .max(15)
          .meta({ description: 'Array of geofence IDs' }),
        ruleIds: z
          .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
          .max(15)
          .meta({ description: 'Array of rule IDs' }),
      })
      .meta({ description: 'Rules to be associated to the devices' }),
    oldRules: z
      .strictObject({
        geofenceIds: z
          .array(z.uuid().meta({ description: 'Geofence ID' }))
          .max(15)
          .meta({ description: 'Array of geofence IDs' }),
        ruleIds: z
          .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
          .max(15)
          .meta({ description: 'Array of rule IDs' }),
      })
      .meta({ description: 'Rules to be disassociated from the devices' }),
    trackingIds: z
      .array(
        z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
      )
      .min(1)
      .max(50)
      .meta({ description: 'Array of tracking IDs (external IDs are also permitted here)' }),
  })
  .meta({
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the devices identified\nin trackingIds array.\n',
  })
  .meta({ ref: 'batchUpdateDeviceAssociationsBody' })

export type BatchUpdateDeviceAssociationsBody = z.infer<
  typeof BatchUpdateDeviceAssociationsBodySchema
>

export const BatchUpdateShipmentAssociationsBodySchema = z
  .strictObject({
    newRules: z
      .strictObject({
        geofenceIds: z
          .array(z.uuid().meta({ description: 'Geofence ID' }))
          .max(15)
          .meta({ description: 'Array of geofence IDs' }),
        ruleIds: z
          .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
          .max(15)
          .meta({ description: 'Array of rule IDs' }),
      })
      .meta({ description: 'Rules to be associated to the shipments' }),
    oldRules: z
      .strictObject({
        geofenceIds: z
          .array(z.uuid().meta({ description: 'Geofence ID' }))
          .max(15)
          .meta({ description: 'Array of geofence IDs' }),
        ruleIds: z
          .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
          .max(15)
          .meta({ description: 'Array of rule IDs' }),
      })
      .meta({ description: 'Rules to be disassociated from the shipments' }),
    shipmentIds: z
      .array(
        z
          .string()
          .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment ID' }),
      )
      .meta({ description: 'Array of shipment IDs' }),
  })
  .meta({
    description:
      'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the shipments identified\nin shipmentIds array.\n',
  })
  .meta({ ref: 'batchUpdateShipmentAssociationsBody' })

export type BatchUpdateShipmentAssociationsBody = z.infer<
  typeof BatchUpdateShipmentAssociationsBodySchema
>

export const BooleanCountSchema = z
  .intersection(
    z.object({
      FALSE_TO_TRUE: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      TRUE_TO_FALSE: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: z.enum(['attach', 'tamper', 'online']),
    }),
    z.object({
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
      total: z
        .number()
        .meta({ description: 'Number of devices associated to the respective rule or rules.' }),
    }),
  )
  .meta({ ref: 'booleanCount' })

export type BooleanCount = z.infer<typeof BooleanCountSchema>

export const ChannelTypeSchema = z
  .enum(['webhook', 'email', 'browserPull'])
  .meta({ description: 'The type of notification channel.' })
  .meta({ ref: 'channelType' })

export type ChannelType = z.infer<typeof ChannelTypeSchema>

export const CircleSchema = z
  .object({
    center: z
      .object({
        lat: z
          .number()
          .min(-90)
          .max(90)
          .meta({
            description:
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          }),
        lng: z
          .number()
          .min(-180)
          .max(180)
          .meta({
            description:
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          }),
      })
      .meta({ description: 'The coordinates of the center point of the circle.' }),
    floor: z
      .object({
        id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
        level: z
          .number()
          .min(-999)
          .max(999)
          .meta({ description: 'The floor of the geofence in integer format' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'The building name' }),
      })
      .meta({ description: 'The building associated with the geofence' })
      .exactOptional(),
    radius: z.number().min(0).meta({ description: 'The radius of the circle in meters.' }),
  })
  .meta({ description: 'An object that defines the area of a circular geofence' })
  .meta({ ref: 'circle' })

export type Circle = z.infer<typeof CircleSchema>

export const ClaimedDeviceSchema = z
  .strictObject({
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
  })
  .meta({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] })
  .meta({ ref: 'claimedDevice' })

export type ClaimedDevice = z.infer<typeof ClaimedDeviceSchema>

export const CommonDeviceCountsSchema = z
  .object({
    ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
    total: z
      .number()
      .meta({ description: 'Number of devices associated to the respective rule or rules.' }),
  })
  .meta({ ref: 'commonDeviceCounts' })

export type CommonDeviceCounts = z.infer<typeof CommonDeviceCountsSchema>

export const CompleteConnectorInfoSchema = z
  .intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.object({
            connectorId: z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Identifier of the connector.' })
              .exactOptional(),
            projectId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              })
              .exactOptional(),
          }),
          z
            .object({
              description: z
                .string()
                .max(200)
                .meta({ description: 'Brief description of the connector.' })
                .exactOptional(),
              driverId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Identifier of the driver to be used with this connector.' }),
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
                }),
              externalCloudInfo: z
                .object({})
                .meta({
                  description:
                    "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                }),
              name: z.string().min(1).max(100).meta({ description: 'Name of the connector.' }),
              refreshIntervalS: z
                .int()
                .min(60)
                .meta({
                  description:
                    "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                })
                .exactOptional(),
            })
            .meta({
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
        z.object({
          lastExecTs: z
            .string()
            .max(50)
            .meta({ description: 'Timestamp of the last connection execution.' })
            .exactOptional(),
        }),
      ),
      z.object({
        totalAddedDevices: z
          .int()
          .min(0)
          .meta({ description: 'Number of external devices added to the connector.' }),
      }),
    ),
    z.object({
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Timestamp of the connector creation.' }),
    }),
  )
  .meta({ ref: 'completeConnectorInfo' })

export type CompleteConnectorInfo = z.infer<typeof CompleteConnectorInfoSchema>

export const ConnectorExecStatsSchema = z
  .object({
    isRunning: z
      .boolean()
      .meta({ description: 'The result of checking if connector is currently running.' }),
    lastExecTs: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the last connector execution time.' })
      .exactOptional(),
  })
  .meta({ ref: 'connectorExecStats' })

export type ConnectorExecStats = z.infer<typeof ConnectorExecStatsSchema>

export const ConnectorExternalDevicesSchema = z
  .array(
    z.strictObject({
      enabled: z
        .boolean()
        .meta({
          description:
            'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
        }),
      externalDeviceId: z
        .string()
        .min(1)
        .max(50)
        .meta({ description: 'Identifier of the device on the external cloud.' }),
      externalDeviceInfo: z
        .object({})
        .meta({
          description: 'Other extra information related to the external device or shipment ID.',
        })
        .exactOptional(),
      info: z
        .object({})
        .meta({
          description:
            "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
        })
        .exactOptional(),
      localDeviceId: z
        .string()
        .min(1)
        .max(50)
        .meta({ description: 'Device id in TC. Either trackingId or shipmentId.' })
        .exactOptional(),
      provisioning: z
        .enum(['provisioning', 'provisioned', 'failed'])
        .meta({
          description:
            'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
        }),
    }),
  )
  .meta({ ref: 'connectorExternalDevices' })

export type ConnectorExternalDevices = z.infer<typeof ConnectorExternalDevicesSchema>

export const ConnectorIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'Identifier of the connector.' })
  .meta({ ref: 'connectorId' })

export type ConnectorId = z.infer<typeof ConnectorIdSchema>

export const ConnectorInfoSchema = z
  .object({
    description: z
      .string()
      .max(200)
      .meta({ description: 'Brief description of the connector.' })
      .exactOptional(),
    driverId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Identifier of the driver to be used with this connector.' }),
    enabled: z
      .boolean()
      .meta({
        description:
          'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
      }),
    externalCloudInfo: z
      .object({})
      .meta({
        description:
          "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
      }),
    name: z.string().min(1).max(100).meta({ description: 'Name of the connector.' }),
    refreshIntervalS: z
      .int()
      .min(60)
      .meta({
        description:
          "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'connectorInfo' })

export type ConnectorInfo = z.infer<typeof ConnectorInfoSchema>

export const ConnectorLastExecTsSchema = z
  .object({
    lastExecTs: z
      .string()
      .max(50)
      .meta({ description: 'Timestamp of the last connection execution.' })
      .exactOptional(),
  })
  .meta({ ref: 'connectorLastExecTs' })

export type ConnectorLastExecTs = z.infer<typeof ConnectorLastExecTsSchema>

export const CountrySchema = z
  .object({ mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }) })
  .meta({
    description:
      'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
  })
  .meta({ ref: 'country' })

export type Country = z.infer<typeof CountrySchema>

export const CreateLocationBodySchema = z
  .union([z.any(), z.any()])
  .meta({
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
  .meta({ ref: 'createLocationBody' })

export type CreateLocationBody = z.infer<typeof CreateLocationBodySchema>

export const CreateResponseSchema = z
  .strictObject({
    jobId: z
      .string()
      .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Bulk upload job ID' }),
  })
  .meta({ ref: 'createResponse' })

export type CreateResponse = z.infer<typeof CreateResponseSchema>

export const CreateSegmentBodySchema = z
  .strictObject({
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the segment' })
      .exactOptional(),
    destination: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Destination location of this segment' }),
    name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
    origin: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Origin location of this segment' }),
    providedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ETA for the segment' })
      .exactOptional(),
    providedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ETD for the segment' })
      .exactOptional(),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'ID of the tracking device that produces data for this segment' })
      .exactOptional(),
    transportMode: z
      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
      .meta({ description: 'Transport mode of the segment' }),
  })
  .meta({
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
  })
  .meta({ ref: 'createSegmentBody' })

export type CreateSegmentBody = z.infer<typeof CreateSegmentBodySchema>

export const CreateSegmentPlanBodySchema = z
  .strictObject({
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the segment' })
      .exactOptional(),
    destination: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Destination location of this segment' }),
    durationS: z.int().min(0).meta({ description: 'Segment duration in seconds.' }).exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
    origin: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Origin location of this segment' }),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'ID of the tracking device that produces data for this segment' })
      .exactOptional(),
    transportMode: z
      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
      .meta({ description: 'Transport mode of the segment' }),
  })
  .meta({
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
  })
  .meta({ ref: 'createSegmentPlanBody' })

export type CreateSegmentPlanBody = z.infer<typeof CreateSegmentPlanBodySchema>

export const CreateShipmentBodySchema = z
  .xor([
    z
      .strictObject({
        autoStart: z
          .boolean()
          .default(true)
          .meta({
            description:
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          })
          .exactOptional(),
        description: z
          .string()
          .max(1000)
          .meta({ description: 'Description of the shipment' })
          .exactOptional(),
        name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
        providedEta: z.iso
          .datetime({ offset: true })
          .meta({ description: 'ETA for the shipment' })
          .exactOptional(),
        providedEtd: z.iso
          .datetime({ offset: true })
          .meta({ description: 'ETD for the shipment' })
          .exactOptional(),
        ruleIds: z
          .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
          .max(10)
          .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
          .exactOptional(),
        segments: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .max(1000)
                  .meta({ description: 'Description of the segment' })
                  .exactOptional(),
                destination: z
                  .string()
                  .regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Destination location of this segment' }),
                name: z
                  .string()
                  .max(50)
                  .meta({ description: 'Name of the segment' })
                  .exactOptional(),
                origin: z
                  .string()
                  .regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Origin location of this segment' }),
                providedEta: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'ETA for the segment' })
                  .exactOptional(),
                providedEtd: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'ETD for the segment' })
                  .exactOptional(),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description: 'ID of the tracking device that produces data for this segment',
                  })
                  .exactOptional(),
                transportMode: z
                  .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                  .meta({ description: 'Transport mode of the segment' }),
              })
              .meta({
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
              }),
          )
          .min(1)
          .max(20)
          .meta({
            description: 'Array of objects each defining the origin and destination of the segment',
          }),
        subShipment: z
          .boolean()
          .default(false)
          .meta({ description: 'Flag telling if shipment is a subShipment.' })
          .exactOptional(),
      })
      .meta({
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
      }),
    z
      .strictObject({
        shipmentDeparture: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
          })
          .exactOptional(),
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' }),
      })
      .meta({
        description: 'Create shipment from an existing shipment plan',
        examples: [
          {
            shipmentDeparture: '2020-10-23T11:40:01Z',
            shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
          },
        ],
      }),
  ])
  .meta({ ref: 'createShipmentBody' })

export type CreateShipmentBody = z.infer<typeof CreateShipmentBodySchema>

export const CreateShipmentPlanBodySchema = z
  .xor([
    z
      .strictObject({
        autoStart: z
          .boolean()
          .default(true)
          .meta({
            description:
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          })
          .exactOptional(),
        description: z
          .string()
          .max(1000)
          .meta({ description: 'Description of the shipment' })
          .exactOptional(),
        name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
        ruleIds: z
          .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
          .max(10)
          .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
          .exactOptional(),
        segments: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .max(1000)
                  .meta({ description: 'Description of the segment' })
                  .exactOptional(),
                destination: z
                  .string()
                  .regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Destination location of this segment' }),
                durationS: z
                  .int()
                  .min(0)
                  .meta({ description: 'Segment duration in seconds.' })
                  .exactOptional(),
                name: z
                  .string()
                  .max(50)
                  .meta({ description: 'Name of the segment' })
                  .exactOptional(),
                origin: z
                  .string()
                  .regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Origin location of this segment' }),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description: 'ID of the tracking device that produces data for this segment',
                  })
                  .exactOptional(),
                transportMode: z
                  .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                  .meta({ description: 'Transport mode of the segment' }),
              })
              .meta({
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
              }),
          )
          .min(1)
          .max(20)
          .meta({
            description: 'Array of objects each defining the origin and destination of the segment',
          }),
        subShipment: z
          .boolean()
          .default(false)
          .meta({ description: 'Flag telling if shipment is a subShipment.' })
          .exactOptional(),
      })
      .meta({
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
    z
      .strictObject({
        options: z
          .object({
            calculateDurationsFrom: z
              .enum(['actuals', 'providedEstimate', 'calculatedEstimate'])
              .meta({
                description:
                  'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
              })
              .exactOptional(),
            copyTrackingIds: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
              })
              .exactOptional(),
          })
          .meta({ description: 'Optional parameters for plan creation' })
          .exactOptional(),
        shipmentId: z
          .string()
          .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment ID' }),
      })
      .meta({
        examples: [
          {
            options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
            shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
          },
        ],
      }),
  ])
  .meta({ ref: 'createShipmentPlanBody' })

export type CreateShipmentPlanBody = z.infer<typeof CreateShipmentPlanBodySchema>

export const CreateShipmentReportBodySchema = z
  .strictObject({
    endedAfter: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
      })
      .exactOptional(),
    endedBefore: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
      })
      .exactOptional(),
    shipmentPlanIds: z
      .array(
        z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' }),
      )
      .min(1)
      .max(100)
      .meta({
        description:
          'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
      })
      .exactOptional(),
    startedAfter: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
      })
      .exactOptional(),
    startedBefore: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'createShipmentReportBody' })

export type CreateShipmentReportBody = z.infer<typeof CreateShipmentReportBodySchema>

export const CreateShipmentReportResponseSchema = z
  .strictObject({
    shipmentReportId: z
      .string()
      .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment report ID' }),
  })
  .meta({ ref: 'createShipmentReportResponse' })

export type CreateShipmentReportResponse = z.infer<typeof CreateShipmentReportResponseSchema>

export const CreateUploadRequestSchema = z
  .object({
    description: z
      .string()
      .min(1)
      .max(1000)
      .meta({ description: 'Large data object description' })
      .exactOptional(),
    name: z.string().min(1).max(50).meta({ description: 'Large data object name' }).exactOptional(),
  })
  .meta({
    description: 'Data upload creation request',
    examples: [{ description: 'Description for my large data', name: 'My large data' }],
  })
  .meta({ ref: 'createUploadRequest' })

export type CreateUploadRequest = z.infer<typeof CreateUploadRequestSchema>

export const CreateUploadResponseSchema = z
  .object({
    dataId: z
      .string()
      .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Large data object identifier' }),
  })
  .meta({
    description: 'Response to data upload creation request',
    examples: [{ dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991' }],
  })
  .meta({ ref: 'createUploadResponse' })

export type CreateUploadResponse = z.infer<typeof CreateUploadResponseSchema>

export const DataSchema = z
  .object({})
  .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] })
  .meta({ ref: 'data' })

export type Data = z.infer<typeof DataSchema>

export const DataCountSchema = z
  .int()
  .min(1)
  .max(10485760)
  .meta({ description: 'Number of bytes of the data to download' })
  .meta({ ref: 'dataCount' })

export type DataCount = z.infer<typeof DataCountSchema>

export const DataDescriptionSchema = z
  .string()
  .min(1)
  .max(1000)
  .meta({ description: 'Large data object description' })
  .meta({ ref: 'dataDescription' })

export type DataDescription = z.infer<typeof DataDescriptionSchema>

export const DataIdSchema = z
  .string()
  .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .meta({ description: 'Large data object identifier' })
  .meta({ ref: 'dataId' })

export type DataId = z.infer<typeof DataIdSchema>

export const DataNameSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'Large data object name' })
  .meta({ ref: 'dataName' })

export type DataName = z.infer<typeof DataNameSchema>

export const DataOffsetSchema = z
  .int()
  .min(0)
  .meta({ description: 'Byte offset to the data to be downloaded (inclusive, starts at zero)' })
  .meta({ ref: 'dataOffset' })

export type DataOffset = z.infer<typeof DataOffsetSchema>

export const DataSizeSchema = z
  .int()
  .min(0)
  .meta({ description: 'Total size of the data in bytes' })
  .meta({ ref: 'dataSize' })

export type DataSize = z.infer<typeof DataSizeSchema>

export const DataUploadStatusSchema = z
  .enum(['preparing', 'pending', 'ongoing', 'completed', 'failed'])
  .meta({ description: 'State of the data upload' })
  .meta({ ref: 'dataUploadStatus' })

export type DataUploadStatus = z.infer<typeof DataUploadStatusSchema>

export const DateV4Schema = z.iso.datetime({ offset: true }).meta({ ref: 'dateV4' })

export type DateV4 = z.infer<typeof DateV4Schema>

export const DeleteDevicesRequestBodySchema = z
  .array(
    z.xor([
      z.strictObject({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description: 'This is a unique ID associated with the device data in HERE Tracking.',
          }),
        unclaimOnly: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
          })
          .exactOptional(),
      }),
      z.strictObject({
        externalId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description: 'Virtual device external ID, only present when the device is virtual',
          }),
        unclaimOnly: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
          })
          .exactOptional(),
      }),
      z.strictObject({
        connectorId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Identifier of the connector.' }),
        externalDeviceId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Identifier of the device on the external cloud.' }),
        removeFromConnectorOnly: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
          })
          .exactOptional(),
        unclaimOnly: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
          })
          .exactOptional(),
      }),
    ]),
  )
  .meta({ ref: 'deleteDevicesRequestBody' })

export type DeleteDevicesRequestBody = z.infer<typeof DeleteDevicesRequestBodySchema>

export const DeleteDevicesRequestBodyConnectorIdVariantSchema = z
  .strictObject({
    connectorId: z.string().min(1).max(50).meta({ description: 'Identifier of the connector.' }),
    externalDeviceId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Identifier of the device on the external cloud.' }),
    removeFromConnectorOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
      })
      .exactOptional(),
    unclaimOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'deleteDevicesRequestBodyConnectorIdVariant' })

export type DeleteDevicesRequestBodyConnectorIdVariant = z.infer<
  typeof DeleteDevicesRequestBodyConnectorIdVariantSchema
>

export const DeleteDevicesRequestBodyExternalIdVariantSchema = z
  .strictObject({
    externalId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Virtual device external ID, only present when the device is virtual' }),
    unclaimOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'deleteDevicesRequestBodyExternalIdVariant' })

export type DeleteDevicesRequestBodyExternalIdVariant = z.infer<
  typeof DeleteDevicesRequestBodyExternalIdVariantSchema
>

export const DeleteDevicesRequestBodyTrackingIdVariantSchema = z
  .strictObject({
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description: 'This is a unique ID associated with the device data in HERE Tracking.',
      }),
    unclaimOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'deleteDevicesRequestBodyTrackingIdVariant' })

export type DeleteDevicesRequestBodyTrackingIdVariant = z.infer<
  typeof DeleteDevicesRequestBodyTrackingIdVariantSchema
>

export const DescriptionSchema = z.string().max(1000).meta({ ref: 'description' })

export type Description = z.infer<typeof DescriptionSchema>

export const DestinationSchema = z
  .string()
  .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .meta({ description: 'Destination location of this segment' })
  .meta({ ref: 'destination' })

export type Destination = z.infer<typeof DestinationSchema>

export const DetentionCountSchema = z
  .intersection(
    z.object({
      DETENTION_ENDED: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      DETENTION_STARTED: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: z.literal('detention'),
    }),
    z.object({
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
      total: z
        .number()
        .meta({ description: 'Number of devices associated to the respective rule or rules.' }),
    }),
  )
  .meta({ ref: 'detentionCount' })

export type DetentionCount = z.infer<typeof DetentionCountSchema>

export const DeviceSchema = z
  .object({
    appId: z
      .string()
      .min(8)
      .meta({
        description: 'Virtual device application ID, only present when the device is virtual',
      })
      .exactOptional(),
    externalId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Virtual device external ID, only present when the device is virtual' })
      .exactOptional(),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
  })
  .meta({ description: 'Response body contains a single device object.\n' })
  .meta({ ref: 'device' })

export type Device = z.infer<typeof DeviceSchema>

export const DeviceCountsResponseJsonSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(1000)
        .default(1000)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z
        .array(
          z.xor([
            z.intersection(
              z.object({
                FALSE_TO_TRUE: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                TRUE_TO_FALSE: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                eventSource: z.enum(['attach', 'tamper', 'online']),
              }),
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
                total: z
                  .number()
                  .meta({
                    description: 'Number of devices associated to the respective rule or rules.',
                  }),
              }),
            ),
            z.intersection(
              z.object({
                ABOVE_RANGE: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                BELOW_RANGE: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                IN_RANGE: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                eventSource: z.enum(['battery', 'humidity', 'pressure', 'temperature']),
              }),
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
                total: z
                  .number()
                  .meta({
                    description: 'Number of devices associated to the respective rule or rules.',
                  }),
              }),
            ),
            z.intersection(
              z.object({
                EVENT: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                eventSource: z.literal('acceleration'),
              }),
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
                total: z
                  .number()
                  .meta({
                    description: 'Number of devices associated to the respective rule or rules.',
                  }),
              }),
            ),
            z.intersection(
              z.object({
                INSIDE_GEOFENCE: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                OUTSIDE_GEOFENCE: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                eventSource: z.literal('geofence'),
              }),
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
                total: z
                  .number()
                  .meta({
                    description: 'Number of devices associated to the respective rule or rules.',
                  }),
              }),
            ),
            z.intersection(
              z.object({
                DWELLING_ENDED: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                DWELLING_STARTED: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                eventSource: z.literal('dwelling'),
              }),
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
                total: z
                  .number()
                  .meta({
                    description: 'Number of devices associated to the respective rule or rules.',
                  }),
              }),
            ),
            z.intersection(
              z.object({
                DETENTION_ENDED: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                DETENTION_STARTED: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                eventSource: z.literal('detention'),
              }),
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
                total: z
                  .number()
                  .meta({
                    description: 'Number of devices associated to the respective rule or rules.',
                  }),
              }),
            ),
            z.intersection(
              z.object({
                UNUTILIZED: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                UTILIZED: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                eventSource: z.literal('utilization'),
              }),
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
                total: z
                  .number()
                  .meta({
                    description: 'Number of devices associated to the respective rule or rules.',
                  }),
              }),
            ),
            z.intersection(
              z.object({
                SHIPMENT_DELAYED: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                SHIPMENT_EARLY: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                SHIPMENT_ON_TIME: z
                  .number()
                  .meta({ description: 'Number of devices currently in this event state.\n' }),
                eventSource: z.literal('shipmentSchedule'),
              }),
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
                total: z
                  .number()
                  .meta({
                    description: 'Number of devices associated to the respective rule or rules.',
                  }),
              }),
            ),
          ]),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'deviceCountsResponseJson' })

export type DeviceCountsResponseJson = z.infer<typeof DeviceCountsResponseJsonSchema>

export const DeviceEnabledSchema = z
  .boolean()
  .meta({
    description:
      'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
  })
  .meta({ ref: 'deviceEnabled' })

export type DeviceEnabled = z.infer<typeof DeviceEnabledSchema>

export const DeviceIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'Device ID of a provisioned device' })
  .meta({ ref: 'deviceId' })

export type DeviceId = z.infer<typeof DeviceIdSchema>

export const DeviceNameSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'The name of the device. Must be unique within a project.' })
  .meta({ ref: 'deviceName' })

export type DeviceName = z.infer<typeof DeviceNameSchema>

export const DeviceSecretSchema = z
  .string()
  .meta({
    description:
      'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
  })
  .meta({ ref: 'deviceSecret' })

export type DeviceSecret = z.infer<typeof DeviceSecretSchema>

export const DistanceMSchema = z
  .number()
  .min(0)
  .meta({
    description:
      'Send an update if the device has moved farther than the specified distance in meters',
  })
  .meta({ ref: 'distanceM' })

export type DistanceM = z.infer<typeof DistanceMSchema>

export const DriverIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'Identifier of the driver.' })
  .meta({ ref: 'driverId' })

export type DriverId = z.infer<typeof DriverIdSchema>

export const DriverInfoSchema = z
  .strictObject({
    autoProvisionCallbackDevices: z
      .boolean()
      .meta({
        description: 'If true, it indicates that this one is a self-provisioning callback driver.',
      })
      .exactOptional(),
    driverId: z.string().min(1).max(50).meta({ description: 'Identifier of the driver.' }),
    driverSyncMethod: z
      .enum(['push', 'pull', 'none'])
      .meta({ description: 'Driver synchronization method' }),
    driverType: z
      .enum(['tracker-device', 'transporter', 'internal'])
      .meta({ description: 'Driver type.' }),
    externalCloudInfoSchema: z.array(
      z.object({
        hidden: z
          .boolean()
          .meta({ description: 'Indicates whether cloud info parameter is hidden.' })
          .exactOptional(),
        key: z.string().max(100).meta({ description: 'Key of external cloud info parameter.' }),
        label: z.string().meta({ description: 'Label of external cloud info parameter.' }),
      }),
    ),
    provider: z
      .string()
      .meta({
        description: 'Name/description of the external cloud that the driver represents.\n',
      }),
    strategy: z.object({
      managerId: z
        .string()
        .min(1)
        .max(50)
        .meta({ description: 'Identifier of the manager.' })
        .exactOptional(),
      name: z.string().meta({ description: 'A strategy name' }).exactOptional(),
    }),
    version: z.int().meta({ description: 'Version number of the driver.' }),
  })
  .meta({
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
  })
  .meta({ ref: 'driverInfo' })

export type DriverInfo = z.infer<typeof DriverInfoSchema>

export const DurationSSchema = z
  .int()
  .min(0)
  .meta({ description: 'Segment duration in seconds.' })
  .meta({ ref: 'durationS' })

export type DurationS = z.infer<typeof DurationSSchema>

export const DwellingCountSchema = z
  .intersection(
    z.object({
      DWELLING_ENDED: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      DWELLING_STARTED: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: z.literal('dwelling'),
    }),
    z.object({
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
      total: z
        .number()
        .meta({ description: 'Number of devices associated to the respective rule or rules.' }),
    }),
  )
  .meta({ ref: 'dwellingCount' })

export type DwellingCount = z.infer<typeof DwellingCountSchema>

export const EmailBounceSchema = z
  .boolean()
  .meta({
    description:
      "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
  })
  .meta({ ref: 'emailBounce' })

export type EmailBounce = z.infer<typeof EmailBounceSchema>

export const EndIndexSchema = z
  .int()
  .min(0)
  .default(100)
  .meta({ description: 'End of returned block from a list. Default 100.' })
  .meta({ ref: 'endIndex' })

export type EndIndex = z.infer<typeof EndIndexSchema>

export const EndedAfterSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
  })
  .meta({ ref: 'endedAfter' })

export type EndedAfter = z.infer<typeof EndedAfterSchema>

export const EndedBeforeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
  })
  .meta({ ref: 'endedBefore' })

export type EndedBefore = z.infer<typeof EndedBeforeSchema>

export const EpoSliceSchema = z
  .int()
  .min(1)
  .max(10)
  .meta({
    description:
      'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
  })
  .meta({ ref: 'epoSlice' })

export type EpoSlice = z.infer<typeof EpoSliceSchema>

export const EpoTypeEpoSchema = z
  .literal('epo')
  .meta({ description: '3-30 days prediction orbit (ephemeris)' })
  .meta({ ref: 'epoTypeEpo' })

export type EpoTypeEpo = z.infer<typeof EpoTypeEpoSchema>

export const EpoTypeQepoSchema = z
  .literal('qepo')
  .meta({ description: '6-hour prediction orbit (ephemeris)' })
  .meta({ ref: 'epoTypeQepo' })

export type EpoTypeQepo = z.infer<typeof EpoTypeQepoSchema>

export const EventSourceWithoutStockSchema = z
  .enum([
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
  .meta({ description: 'Source of the event.\n' })
  .meta({ ref: 'eventSourceWithoutStock' })

export type EventSourceWithoutStock = z.infer<typeof EventSourceWithoutStockSchema>

export const EventTypeDeviceCountSchema = z
  .number()
  .meta({ description: 'Number of devices currently in this event state.\n' })
  .meta({ ref: 'eventTypeDeviceCount' })

export type EventTypeDeviceCount = z.infer<typeof EventTypeDeviceCountSchema>

export const ExternalCloudInfoSchema = z
  .object({})
  .meta({
    description:
      "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
  })
  .meta({ ref: 'externalCloudInfo' })

export type ExternalCloudInfo = z.infer<typeof ExternalCloudInfoSchema>

export const ExternalCloudInfoSchemaSchema = z
  .array(
    z.object({
      hidden: z
        .boolean()
        .meta({ description: 'Indicates whether cloud info parameter is hidden.' })
        .exactOptional(),
      key: z.string().max(100).meta({ description: 'Key of external cloud info parameter.' }),
      label: z.string().meta({ description: 'Label of external cloud info parameter.' }),
    }),
  )
  .meta({ ref: 'externalCloudInfoSchema' })

export type ExternalCloudInfoSchema = z.infer<typeof ExternalCloudInfoSchemaSchema>

export const ExternalCloudInfoSchemaItemSchema = z
  .object({
    hidden: z
      .boolean()
      .meta({ description: 'Indicates whether cloud info parameter is hidden.' })
      .exactOptional(),
    key: z.string().max(100).meta({ description: 'Key of external cloud info parameter.' }),
    label: z.string().meta({ description: 'Label of external cloud info parameter.' }),
  })
  .meta({ ref: 'externalCloudInfoSchemaItem' })

export type ExternalCloudInfoSchemaItem = z.infer<typeof ExternalCloudInfoSchemaItemSchema>

export const ExternalDeviceSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({
        description:
          'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
      })
      .exactOptional(),
    externalDeviceId: z.string().min(1).max(50),
    externalDeviceInfo: z
      .object({})
      .meta({
        description: 'Other extra information related to the external device or shipment ID.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'externalDevice' })

export type ExternalDevice = z.infer<typeof ExternalDeviceSchema>

export const ExternalDeviceDetailsSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({
        description:
          'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
      }),
    externalDeviceId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Identifier of the device on the external cloud.' }),
    externalDeviceInfo: z
      .object({})
      .meta({
        description: 'Other extra information related to the external device or shipment ID.',
      })
      .exactOptional(),
    info: z
      .object({})
      .meta({
        description:
          "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
      })
      .exactOptional(),
    localDeviceId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Device id in TC. Either trackingId or shipmentId.' })
      .exactOptional(),
    provisioning: z
      .enum(['provisioning', 'provisioned', 'failed'])
      .meta({
        description:
          'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
      }),
  })
  .meta({ ref: 'externalDeviceDetails' })

export type ExternalDeviceDetails = z.infer<typeof ExternalDeviceDetailsSchema>

export const ExternalDeviceIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'Identifier of the device on the external cloud.' })
  .meta({ ref: 'externalDeviceId' })

export type ExternalDeviceId = z.infer<typeof ExternalDeviceIdSchema>

export const ExternalDeviceInfoSchema = z
  .object({})
  .meta({ description: 'Other extra information related to the external device or shipment ID.' })
  .meta({ ref: 'externalDeviceInfo' })

export type ExternalDeviceInfo = z.infer<typeof ExternalDeviceInfoSchema>

export const ExternalIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'Virtual device external ID, only present when the device is virtual' })
  .meta({ ref: 'externalId' })

export type ExternalId = z.infer<typeof ExternalIdSchema>

export const ExternalLocationIdSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ description: 'External location id in external cloud' })
  .meta({ ref: 'externalLocationId' })

export type ExternalLocationId = z.infer<typeof ExternalLocationIdSchema>

export const FailedSchema = z
  .int()
  .meta({ description: 'The number of devices for which all planned upload operations failed.' })
  .meta({ ref: 'failed' })

export type Failed = z.infer<typeof FailedSchema>

export const FileNameSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'The name of the upload file.' })
  .meta({ ref: 'fileName' })

export type FileName = z.infer<typeof FileNameSchema>

export const GeofenceCountSchema = z
  .intersection(
    z.object({
      INSIDE_GEOFENCE: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      OUTSIDE_GEOFENCE: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: z.literal('geofence'),
    }),
    z.object({
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
      total: z
        .number()
        .meta({ description: 'Number of devices associated to the respective rule or rules.' }),
    }),
  )
  .meta({ ref: 'geofenceCount' })

export type GeofenceCount = z.infer<typeof GeofenceCountSchema>

export const GeofenceIdSchema = z
  .uuid()
  .meta({ description: 'Geofence ID' })
  .meta({ ref: 'geofenceId' })

export type GeofenceId = z.infer<typeof GeofenceIdSchema>

export const GeofenceIdValueSchema = z
  .object({
    geofenceId: z.uuid().meta({ description: 'Geofence ID on which the `value` is calculated\n' }),
    value: z
      .number()
      .meta({
        description:
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      }),
  })
  .meta({ ref: 'geofenceIdValue' })

export type GeofenceIdValue = z.infer<typeof GeofenceIdValueSchema>

export const GeofencesSchema = z
  .array(z.uuid().meta({ description: 'Geofence ID' }))
  .max(10)
  .meta({ description: 'Geofence IDs to be associated with the device' })
  .meta({ ref: 'geofences' })

export type Geofences = z.infer<typeof GeofencesSchema>

export const GetConnectorExternalDevicesResponseSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z.strictObject({
        enabled: z
          .boolean()
          .meta({
            description:
              'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
          }),
        externalDeviceId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Identifier of the device on the external cloud.' }),
        externalDeviceInfo: z
          .object({})
          .meta({
            description: 'Other extra information related to the external device or shipment ID.',
          })
          .exactOptional(),
        info: z
          .object({})
          .meta({
            description:
              "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
          })
          .exactOptional(),
        localDeviceId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Device id in TC. Either trackingId or shipmentId.' })
          .exactOptional(),
        provisioning: z
          .enum(['provisioning', 'provisioned', 'failed'])
          .meta({
            description:
              'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
          }),
      }),
    ),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
  })
  .meta({ ref: 'getConnectorExternalDevicesResponse' })

export type GetConnectorExternalDevicesResponse = z.infer<
  typeof GetConnectorExternalDevicesResponseSchema
>

export const GetConnectorForExternalDeviceResponseSchema = z
  .strictObject({
    items: z.array(
      z.strictObject({
        connectorId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Identifier of the connector.' }),
      }),
    ),
  })
  .meta({ ref: 'getConnectorForExternalDeviceResponse' })

export type GetConnectorForExternalDeviceResponse = z.infer<
  typeof GetConnectorForExternalDeviceResponseSchema
>

export const GetMetadataResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when data upload was completed' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when data upload was created' }),
    dataId: z
      .string()
      .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Large data object identifier' }),
    description: z
      .string()
      .min(1)
      .max(1000)
      .meta({ description: 'Large data object description' })
      .exactOptional(),
    name: z.string().min(1).max(50).meta({ description: 'Large data object name' }).exactOptional(),
    numberOfParts: z.int().meta({ description: 'Number of parts' }),
    size: z.int().min(0).meta({ description: 'Total size of the data in bytes' }).exactOptional(),
    status: z
      .enum(['preparing', 'pending', 'ongoing', 'completed', 'failed'])
      .meta({ description: 'State of the data upload' }),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'ID of the device that produced this data' }),
  })
  .meta({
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
  })
  .meta({ ref: 'getMetadataResponse' })

export type GetMetadataResponse = z.infer<typeof GetMetadataResponseSchema>

export const GetResultsResponseSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z.strictObject({
        connectorId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Identifier of the connector.' })
          .exactOptional(),
        deviceId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Device ID of a provisioned device' })
          .exactOptional(),
        deviceSecret: z
          .string()
          .meta({
            description:
              'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
          })
          .exactOptional(),
        errors: z
          .array(
            z.strictObject({
              code: z.int().meta({ description: 'Error code' }).exactOptional(),
              details: z.string().meta({ description: 'Error details' }).exactOptional(),
              message: z.string().meta({ description: 'Error description' }).exactOptional(),
            }),
          )
          .exactOptional(),
        externalDeviceId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Identifier of the device on the external cloud.' })
          .exactOptional(),
        externalId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description: 'Virtual device external ID, only present when the device is virtual',
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'The name of the device. Must be unique within a project.' })
          .exactOptional(),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          })
          .exactOptional(),
      }),
    ),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
    status: z
      .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
      .meta({ description: 'Status of the bulk upload.' }),
    type: z
      .enum(['create', 'delete'])
      .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
      .exactOptional(),
  })
  .meta({ ref: 'getResultsResponse' })

export type GetResultsResponse = z.infer<typeof GetResultsResponseSchema>

export const GetShipmentReportResultForMetricResponseSchema = z
  .object({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' })
      .exactOptional(),
    items: z
      .array(
        z.object({
          ids: z
            .strictObject({
              locationId: z
                .string()
                .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Location ID' })
                .exactOptional(),
              segmentId: z
                .string()
                .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Segment ID' })
                .exactOptional(),
              segmentPlanId: z
                .string()
                .regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Segment plan ID' })
                .exactOptional(),
              shipmentId: z
                .string()
                .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Shipment ID' })
                .exactOptional(),
              shipmentPlanId: z
                .string()
                .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Shipment plan ID' })
                .exactOptional(),
            })
            .meta({
              description:
                'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
            })
            .exactOptional(),
          statistics: z
            .strictObject({
              avg: z
                .number()
                .meta({ description: 'Average value taken over metric values.\n' })
                .exactOptional(),
              val: z.number().meta({ description: 'Value of a metric.\n' }).exactOptional(),
            })
            .meta({ description: 'Calculated statistics of the given metric.\n' })
            .exactOptional(),
          statisticsCount: z
            .int()
            .meta({ description: 'How many inputs were used to calculate the given metric.\n' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
    total: z.int().min(0).meta({ description: 'Total number of items' }).exactOptional(),
  })
  .meta({ ref: 'getShipmentReportResultForMetricResponse' })

export type GetShipmentReportResultForMetricResponse = z.infer<
  typeof GetShipmentReportResultForMetricResponseSchema
>

export const GetShipmentReportStatusResponseSchema = z
  .strictObject({
    error: z
      .object({
        code: z.int().meta({ description: 'An HTTP status code' }),
        details: z
          .any()
          .meta({ description: 'An optional object containing more information about the error' })
          .exactOptional(),
        error: z.string().meta({ description: 'An HTTP error description' }),
        id: z
          .uuid()
          .meta({ description: 'An error ID that allows you to trace the error details' }),
        message: z
          .string()
          .meta({ description: 'Descriptive text that explains the error' })
          .exactOptional(),
      })
      .exactOptional(),
    status: z.enum(['completed', 'failed', 'ongoing', 'pending']),
  })
  .meta({ ref: 'getShipmentReportStatusResponse' })

export type GetShipmentReportStatusResponse = z.infer<typeof GetShipmentReportStatusResponseSchema>

export const GetShipmentReportSummaryResponseSchema = z
  .strictObject({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When generation of the shipment report was completed.\n' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When generation of the shipment report was started.\n' }),
    totalLocationCount: z
      .int()
      .meta({ description: 'Count of locations over all segment plans in the shipment report.\n' }),
    totalSegmentPlanCount: z
      .int()
      .meta({ description: 'Count of segment plans in the shipments report.\n' }),
    totalSegmentsCount: z
      .int()
      .meta({ description: 'Count of segments over all segment plans in the shipment report.\n' }),
    totalShipmentPlanCount: z
      .int()
      .meta({ description: 'Count of shipment plans in the shipments report.\n' }),
    totalShipmentsCount: z
      .int()
      .meta({
        description: 'Count of shipments over all shipment plans in the shipment report.\n',
      }),
  })
  .meta({ ref: 'getShipmentReportSummaryResponse' })

export type GetShipmentReportSummaryResponse = z.infer<
  typeof GetShipmentReportSummaryResponseSchema
>

export const GetStatusResponseSchema = z
  .strictObject({
    failed: z
      .int()
      .meta({
        description: 'The number of devices for which all planned upload operations failed.',
      }),
    fileName: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'The name of the upload file.' })
      .exactOptional(),
    partiallySucceeded: z
      .int()
      .meta({ description: 'The number of devices for which some upload operations succeeded.' }),
    pending: z
      .int()
      .meta({
        description: 'The number of devices that are still waiting upload operations to be done.',
      }),
    progress: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description: 'The percentage of the job that was completed at the time of the request.',
      }),
    status: z
      .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
      .meta({ description: 'Status of the bulk upload.' }),
    succeeded: z
      .int()
      .meta({
        description: 'The number of devices for which all planned upload operations succeeded.',
      }),
    total: z.int().meta({ description: 'The total number of devices to be uploaded in this job.' }),
    type: z
      .enum(['create', 'delete'])
      .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
      .exactOptional(),
  })
  .meta({ ref: 'getStatusResponse' })

export type GetStatusResponse = z.infer<typeof GetStatusResponseSchema>

export const GnssTypeSchema = z
  .enum(['gps', 'gpsAndGlonass'])
  .meta({
    description:
      'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
  })
  .meta({ ref: 'gnssType' })

export type GnssType = z.infer<typeof GnssTypeSchema>

export const IdsSchema = z
  .strictObject({
    locationId: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Location ID' })
      .exactOptional(),
    segmentId: z
      .string()
      .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Segment ID' })
      .exactOptional(),
    segmentPlanId: z
      .string()
      .regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Segment plan ID' })
      .exactOptional(),
    shipmentId: z
      .string()
      .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment ID' })
      .exactOptional(),
    shipmentPlanId: z
      .string()
      .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment plan ID' })
      .exactOptional(),
  })
  .meta({ ref: 'ids' })

export type Ids = z.infer<typeof IdsSchema>

export const IngestSegmentBodySchema = z
  .strictObject({
    calculatedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Estimated time of arrival for the segment' })
      .exactOptional(),
    calculatedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Estimated time of departure for the segment' })
      .exactOptional(),
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the segment' })
      .exactOptional(),
    destination: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Destination location of this segment' }),
    endedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when the segment ended' })
      .exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the segment' }),
    origin: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Origin location of this segment' }),
    providedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User provided ETA for the segment' })
      .exactOptional(),
    providedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User provided ETD for the segment' })
      .exactOptional(),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when the segment started' })
      .exactOptional(),
    status: z
      .enum(['pending', 'ongoing', 'completed', 'cancelled'])
      .meta({ description: 'Status of the segment' }),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'ID of the tracking device that produces data for this segment' })
      .exactOptional(),
    transportMode: z
      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
      .meta({ description: 'Transport mode of the segment' }),
  })
  .meta({ description: 'Last known segments for a shipment' })
  .meta({ ref: 'ingestSegmentBody' })

export type IngestSegmentBody = z.infer<typeof IngestSegmentBodySchema>

export const IngestShipmentBodySchema = z
  .strictObject({
    segments: z
      .array(
        z
          .strictObject({
            calculatedEta: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Estimated time of arrival for the segment' })
              .exactOptional(),
            calculatedEtd: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Estimated time of departure for the segment' })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Description of the segment' })
              .exactOptional(),
            destination: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Destination location of this segment' }),
            endedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp indicating when the segment ended' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Name of the segment' }),
            origin: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Origin location of this segment' }),
            providedEta: z.iso
              .datetime({ offset: true })
              .meta({ description: 'User provided ETA for the segment' })
              .exactOptional(),
            providedEtd: z.iso
              .datetime({ offset: true })
              .meta({ description: 'User provided ETD for the segment' })
              .exactOptional(),
            startedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp indicating when the segment started' })
              .exactOptional(),
            status: z
              .enum(['pending', 'ongoing', 'completed', 'cancelled'])
              .meta({ description: 'Status of the segment' }),
            trackingId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description: 'ID of the tracking device that produces data for this segment',
              })
              .exactOptional(),
            transportMode: z
              .enum(['car', 'truck', 'sea', 'air', 'undefined'])
              .meta({ description: 'Transport mode of the segment' }),
          })
          .meta({ description: 'Last known segments for a shipment' }),
      )
      .min(1)
      .max(20)
      .meta({
        description: 'Array of objects each defining the origin and destination of the segment',
      })
      .exactOptional(),
  })
  .meta({ description: 'Last known shipment data' })
  .meta({ ref: 'ingestShipmentBody' })

export type IngestShipmentBody = z.infer<typeof IngestShipmentBodySchema>

export const JobIdSchema = z
  .string()
  .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .meta({ description: 'Bulk upload job ID' })
  .meta({ ref: 'jobId' })

export type JobId = z.infer<typeof JobIdSchema>

export const LicenseInfoResultSchema = z
  .object({
    end: z
      .int()
      .min(0)
      .default(100)
      .meta({ description: 'End of returned block from a list. Default 100.' }),
    licenses: z
      .array(
        z.object({
          appId: z
            .string()
            .min(8)
            .meta({ description: 'A project application id.' })
            .exactOptional(),
          expired: z
            .boolean()
            .meta({ description: 'True if a license has expired.' })
            .exactOptional(),
          expiryDate: z
            .string()
            .meta({ description: 'A license expiration date.' })
            .exactOptional(),
          features: z
            .array(z.string())
            .meta({ description: 'Features supported by the license plan.' })
            .exactOptional(),
          projectDescription: z
            .string()
            .min(1)
            .max(250)
            .meta({ description: 'Project description' })
            .exactOptional(),
          projectHrn: z
            .string()
            .regex(/^hrn:here.*$/)
            .meta({ description: 'Project HRN' })
            .exactOptional(),
          projectId: z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            })
            .exactOptional(),
          projectName: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'Project name' })
            .exactOptional(),
          quota: z
            .object({
              provisioning: z
                .number()
                .meta({ description: 'The number of devices that can still be provisioned.' })
                .exactOptional(),
            })
            .exactOptional(),
          realm: z.string().meta({ description: 'Platform application realm.' }).exactOptional(),
          type: z
            .enum(['evaluation', 'commercial', 'platformApp', 'platform'])
            .meta({ description: 'A license type.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Developer plan licenses for HERE Tracking' }),
    start: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'Start of returned block from a list. Default 0.' }),
    total: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'Total number of elements that can be received with current query.' }),
  })
  .meta({ ref: 'licenseInfoResult' })

export type LicenseInfoResult = z.infer<typeof LicenseInfoResultSchema>

export const ListMetadatasResponseSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z
        .object({
          completedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Time when data upload was completed' })
            .exactOptional(),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Time when data upload was created' }),
          dataId: z
            .string()
            .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Large data object identifier' }),
          description: z
            .string()
            .min(1)
            .max(1000)
            .meta({ description: 'Large data object description' })
            .exactOptional(),
          name: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'Large data object name' })
            .exactOptional(),
          numberOfParts: z.int().meta({ description: 'Number of parts' }),
          size: z
            .int()
            .min(0)
            .meta({ description: 'Total size of the data in bytes' })
            .exactOptional(),
          status: z
            .enum(['preparing', 'pending', 'ongoing', 'completed', 'failed'])
            .meta({ description: 'State of the data upload' }),
          trackingId: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'ID of the device that produced this data' }),
        })
        .meta({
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
        }),
    ),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
  })
  .meta({ ref: 'listMetadatasResponse' })

export type ListMetadatasResponse = z.infer<typeof ListMetadatasResponseSchema>

export const ListOfPeriodsSchema = z
  .object({
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the beginning of the event\n' }),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    value: z.number().meta({ description: 'Duration of the event in seconds' }),
  })
  .meta({ ref: 'listOfPeriods' })

export type ListOfPeriods = z.infer<typeof ListOfPeriodsSchema>

export const ListPartsResponseSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z
        .object({
          md5: z
            .string()
            .length(32)
            .meta({ description: 'MD5 digest of the data (hexadecimal representation)' })
            .exactOptional(),
          partNumber: z
            .int()
            .min(1)
            .max(10000)
            .meta({ description: 'Part number for a large data object' })
            .exactOptional(),
          size: z.int().min(0).meta({ description: 'Part size in bytes' }).exactOptional(),
          status: z
            .enum(['pending', 'ongoing', 'completed', 'failed'])
            .meta({ description: 'State of the data part upload' })
            .exactOptional(),
        })
        .meta({
          description: 'Information about uploaded part',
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
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
  })
  .meta({ ref: 'listPartsResponse' })

export type ListPartsResponse = z.infer<typeof ListPartsResponseSchema>

export const ListProjectsJobsResponseSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z.strictObject({
        jobId: z
          .string()
          .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Bulk upload job ID' }),
        status: z
          .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
          .meta({ description: 'Status of the bulk upload.' }),
        type: z
          .enum(['create', 'delete'])
          .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
          .exactOptional(),
      }),
    ),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
  })
  .meta({ ref: 'listProjectsJobsResponse' })

export type ListProjectsJobsResponse = z.infer<typeof ListProjectsJobsResponseSchema>

export const LocalDeviceIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'Device id in TC. Either trackingId or shipmentId.' })
  .meta({ ref: 'localDeviceId' })

export type LocalDeviceId = z.infer<typeof LocalDeviceIdSchema>

export const ManagerIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'Identifier of the manager.' })
  .meta({ ref: 'managerId' })

export type ManagerId = z.infer<typeof ManagerIdSchema>

export const Md5DigestSchema = z
  .string()
  .length(32)
  .meta({ description: 'MD5 digest of the data (hexadecimal representation)' })
  .meta({ ref: 'md5Digest' })

export type Md5Digest = z.infer<typeof Md5DigestSchema>

export const MediatekEpoConfigSchema = z
  .object({
    epoSlice: z
      .int()
      .min(1)
      .max(10)
      .meta({
        description:
          'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
      }),
    epoType: z.literal('epo').meta({ description: '3-30 days prediction orbit (ephemeris)' }),
    gnssType: z
      .enum(['gps', 'gpsAndGlonass'])
      .meta({
        description:
          'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
      }),
    provider: z.literal('mediatek').meta({ description: 'Assistance data provider MediaTek' }),
  })
  .meta({ ref: 'mediatekEpoConfig' })

export type MediatekEpoConfig = z.infer<typeof MediatekEpoConfigSchema>

export const MediatekQepoConfigSchema = z
  .object({
    epoType: z.literal('qepo').meta({ description: '6-hour prediction orbit (ephemeris)' }),
    gnssType: z
      .enum(['gps', 'gpsAndGlonass'])
      .meta({
        description:
          'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
      }),
    provider: z.literal('mediatek').meta({ description: 'Assistance data provider MediaTek' }),
  })
  .meta({ ref: 'mediatekQepoConfig' })

export type MediatekQepoConfig = z.infer<typeof MediatekQepoConfigSchema>

export const MetadataItemSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when data upload was completed' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when data upload was created' }),
    dataId: z
      .string()
      .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Large data object identifier' }),
    description: z
      .string()
      .min(1)
      .max(1000)
      .meta({ description: 'Large data object description' })
      .exactOptional(),
    name: z.string().min(1).max(50).meta({ description: 'Large data object name' }).exactOptional(),
    numberOfParts: z.int().meta({ description: 'Number of parts' }),
    size: z.int().min(0).meta({ description: 'Total size of the data in bytes' }).exactOptional(),
    status: z
      .enum(['preparing', 'pending', 'ongoing', 'completed', 'failed'])
      .meta({ description: 'State of the data upload' }),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'ID of the device that produced this data' }),
  })
  .meta({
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
  })
  .meta({ ref: 'metadataItem' })

export type MetadataItem = z.infer<typeof MetadataItemSchema>

export const MetricSchema = z
  .enum([
    'shipmentPlanPunctualityAtOrigin',
    'shipmentPlanPunctualityAtDestination',
    'segmentPlanPunctualityAtOrigin',
    'segmentPlanPunctualityAtDestination',
    'shipmentPunctualityAtOrigin',
    'shipmentPunctualityAtDestination',
    'segmentPunctualityAtOrigin',
    'segmentPunctualityAtDestination',
    'locationDwelling',
  ])
  .meta({ ref: 'metric' })

export type Metric = z.infer<typeof MetricSchema>

export const MetricStatisticsSchema = z
  .strictObject({
    avg: z
      .number()
      .meta({ description: 'Average value taken over metric values.\n' })
      .exactOptional(),
    val: z.number().meta({ description: 'Value of a metric.\n' }).exactOptional(),
  })
  .meta({ ref: 'metricStatistics' })

export type MetricStatistics = z.infer<typeof MetricStatisticsSchema>

export const NameSchema = z.string().max(50).meta({ ref: 'name' })

export type Name = z.infer<typeof NameSchema>

export const NumberOfPartsSchema = z
  .int()
  .meta({ description: 'Number of parts' })
  .meta({ ref: 'numberOfParts' })

export type NumberOfParts = z.infer<typeof NumberOfPartsSchema>

export const OriginSchema = z
  .string()
  .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .meta({ description: 'Origin location of this segment' })
  .meta({ ref: 'origin' })

export type Origin = z.infer<typeof OriginSchema>

export const Paginated1000ResponseCountSchema = z
  .int()
  .min(0)
  .max(1000)
  .meta({ description: 'Number of items returned in the response' })
  .meta({ ref: 'paginated1000ResponseCount' })

export type Paginated1000ResponseCount = z.infer<typeof Paginated1000ResponseCountSchema>

export const Paginated1000ResponseLimitSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ description: 'Maximum number of items as specified in request' })
  .meta({ ref: 'paginated1000ResponseLimit' })

export type Paginated1000ResponseLimit = z.infer<typeof Paginated1000ResponseLimitSchema>

export const PaginatedResponseTotalSchema = z
  .int()
  .min(0)
  .meta({ description: 'Total number of items' })
  .meta({ ref: 'paginatedResponseTotal' })

export type PaginatedResponseTotal = z.infer<typeof PaginatedResponseTotalSchema>

export const PartItemSchema = z
  .object({
    md5: z
      .string()
      .length(32)
      .meta({ description: 'MD5 digest of the data (hexadecimal representation)' })
      .exactOptional(),
    partNumber: z
      .int()
      .min(1)
      .max(10000)
      .meta({ description: 'Part number for a large data object' })
      .exactOptional(),
    size: z.int().min(0).meta({ description: 'Part size in bytes' }).exactOptional(),
    status: z
      .enum(['pending', 'ongoing', 'completed', 'failed'])
      .meta({ description: 'State of the data part upload' })
      .exactOptional(),
  })
  .meta({
    description: 'Information about uploaded part',
    examples: [
      { md5: 'b026324c6904b2a9cb4b88d6d61c81d1', partNumber: 1, size: 1, status: 'completed' },
    ],
  })
  .meta({ ref: 'partItem' })

export type PartItem = z.infer<typeof PartItemSchema>

export const PartNumberSchema = z
  .int()
  .min(1)
  .max(10000)
  .meta({ description: 'Part number for a large data object' })
  .meta({ ref: 'partNumber' })

export type PartNumber = z.infer<typeof PartNumberSchema>

export const PartSizeSchema = z
  .int()
  .min(0)
  .meta({ description: 'Part size in bytes' })
  .meta({ ref: 'partSize' })

export type PartSize = z.infer<typeof PartSizeSchema>

export const PartStatusSchema = z
  .enum(['pending', 'ongoing', 'completed', 'failed'])
  .meta({ description: 'State of the data part upload' })
  .meta({ ref: 'partStatus' })

export type PartStatus = z.infer<typeof PartStatusSchema>

export const PartiallySucceededSchema = z
  .int()
  .meta({ description: 'The number of devices for which some upload operations succeeded.' })
  .meta({ ref: 'partiallySucceeded' })

export type PartiallySucceeded = z.infer<typeof PartiallySucceededSchema>

export const PendingSchema = z
  .int()
  .meta({
    description: 'The number of devices that are still waiting upload operations to be done.',
  })
  .meta({ ref: 'pending' })

export type Pending = z.infer<typeof PendingSchema>

export const PlanFromBodySchema = z
  .strictObject({
    autoStart: z
      .boolean()
      .default(true)
      .meta({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      })
      .exactOptional(),
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the shipment' })
      .exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
    ruleIds: z
      .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
      .max(10)
      .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
      .exactOptional(),
    segments: z
      .array(
        z
          .strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Description of the segment' })
              .exactOptional(),
            destination: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Destination location of this segment' }),
            durationS: z
              .int()
              .min(0)
              .meta({ description: 'Segment duration in seconds.' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
            origin: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Origin location of this segment' }),
            trackingId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description: 'ID of the tracking device that produces data for this segment',
              })
              .exactOptional(),
            transportMode: z
              .enum(['car', 'truck', 'sea', 'air', 'undefined'])
              .meta({ description: 'Transport mode of the segment' }),
          })
          .meta({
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
          }),
      )
      .min(1)
      .max(20)
      .meta({
        description: 'Array of objects each defining the origin and destination of the segment',
      }),
    subShipment: z
      .boolean()
      .default(false)
      .meta({ description: 'Flag telling if shipment is a subShipment.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'planFromBody' })

export type PlanFromBody = z.infer<typeof PlanFromBodySchema>

export const PlanFromShipmentIdSchema = z
  .strictObject({
    options: z
      .object({
        calculateDurationsFrom: z
          .enum(['actuals', 'providedEstimate', 'calculatedEstimate'])
          .meta({
            description:
              'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
          })
          .exactOptional(),
        copyTrackingIds: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
          })
          .exactOptional(),
      })
      .meta({ description: 'Optional parameters for plan creation' })
      .exactOptional(),
    shipmentId: z
      .string()
      .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment ID' }),
  })
  .meta({
    examples: [
      {
        options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
        shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
      },
    ],
  })
  .meta({ ref: 'planFromShipmentId' })

export type PlanFromShipmentId = z.infer<typeof PlanFromShipmentIdSchema>

export const PolygonSchema = z
  .object({
    floor: z
      .object({
        id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
        level: z
          .number()
          .min(-999)
          .max(999)
          .meta({ description: 'The floor of the geofence in integer format' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'The building name' }),
      })
      .meta({ description: 'The building associated with the geofence' })
      .exactOptional(),
    points: z
      .array(
        z.object({
          lat: z
            .number()
            .min(-90)
            .max(90)
            .meta({
              description:
                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
            }),
          lng: z
            .number()
            .min(-180)
            .max(180)
            .meta({
              description:
                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
            }),
        }),
      )
      .min(3)
      .max(10)
      .meta({
        description:
          'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
      }),
  })
  .meta({ description: 'An object that defines the area of a polygonal geofence.' })
  .meta({ ref: 'polygon' })

export type Polygon = z.infer<typeof PolygonSchema>

export const PostRequestBodySchema = z
  .object({
    end: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'End date of the report period. The end date should be greater than the start date.',
      }),
    ruleId: z.uuid().meta({ description: 'Rule ID of a dwelling or detention rule.' }),
    start: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Start date and time of the report period. When getting reports per interval, this timestamp\ndefines the start of the interval day, week or month.\n\nFor example, to make the report week start on Monday midnight 1st March 2021 in timezone UTC+1:00,\nset the `start` parameter to be `2021-02-28T23:00:00.000Z` (GMT). Now when getting interval reports,\nthe first week would contain data between `2021-02-28T23:00:00.000Z` and `2021-03-07T23:00:00.000Z` (GMT).\n',
      }),
  })
  .meta({ ref: 'postRequestBody' })

export type PostRequestBody = z.infer<typeof PostRequestBodySchema>

export const PostResponseBodySchema = z
  .object({
    reportId: z
      .string()
      .regex(/^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .min(1)
      .max(50)
      .meta({ description: 'Report ID' }),
  })
  .meta({ ref: 'postResponseBody' })

export type PostResponseBody = z.infer<typeof PostResponseBodySchema>

export const ProgressSchema = z
  .number()
  .min(0)
  .max(100)
  .meta({ description: 'The percentage of the job that was completed at the time of the request.' })
  .meta({ ref: 'progress' })

export type Progress = z.infer<typeof ProgressSchema>

export const ProjectIdsSchema = z
  .array(
    z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
  )
  .min(1)
  .max(20)
  .refine((val) => new Set(val).size === val.length)
  .meta({ description: 'Project id list' })
  .meta({ ref: 'projectIds' })

export type ProjectIds = z.infer<typeof ProjectIdsSchema>

export const ProjectTypeSchema = z
  .enum(['indoor', 'tracking', 'trackingAzure', 'lastmile'])
  .meta({ description: 'Project type' })
  .meta({ ref: 'projectType' })

export type ProjectType = z.infer<typeof ProjectTypeSchema>

export const ProjectTypesSchema = z
  .array(
    z
      .enum(['indoor', 'tracking', 'trackingAzure', 'lastmile'])
      .meta({ description: 'Project type' }),
  )
  .min(1)
  .max(4)
  .refine((val) => new Set(val).size === val.length)
  .meta({ description: 'Project types array' })
  .meta({ ref: 'projectTypes' })

export type ProjectTypes = z.infer<typeof ProjectTypesSchema>

export const ProviderMediatekSchema = z
  .literal('mediatek')
  .meta({ description: 'Assistance data provider MediaTek' })
  .meta({ ref: 'providerMediatek' })

export type ProviderMediatek = z.infer<typeof ProviderMediatekSchema>

export const ProvisionedAndClaimedDeviceSchema = z
  .strictObject({
    deviceId: z.string().meta({ description: 'A newly created device ID.' }),
    deviceSecret: z
      .string()
      .meta({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      })
      .exactOptional(),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A JSON object containing the newly created device credentials',
    examples: [
      {
        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
        trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
      },
    ],
  })
  .meta({ ref: 'provisionedAndClaimedDevice' })

export type ProvisionedAndClaimedDevice = z.infer<typeof ProvisionedAndClaimedDeviceSchema>

export const ProvisionedDeviceSchema = z
  .strictObject({
    deviceId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'A newly created device ID. A physical device license is a pair of `deviceId` and `deviceSecret` credentials.',
      }),
    deviceSecret: z
      .string()
      .meta({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      }),
  })
  .meta({
    description: 'A JSON object containing the newly created device credentials',
    examples: [
      {
        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
      },
    ],
  })
  .meta({ ref: 'provisionedDevice' })

export type ProvisionedDevice = z.infer<typeof ProvisionedDeviceSchema>

export const ProvisionedDevicesResultsSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z.array(
        z.strictObject({
          appId: z
            .string()
            .meta({
              description: 'Virtual device application ID, only present when the device is virtual',
            })
            .exactOptional(),
          deviceId: z.string().meta({ description: 'The provisioned device ID' }),
          externalId: z
            .string()
            .meta({
              description: 'Virtual device external ID, only present when the device is virtual',
            })
            .exactOptional(),
          timestamp: z
            .int()
            .meta({
              description:
                'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
            }),
        }),
      ),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'provisionedDevicesResults' })

export type ProvisionedDevicesResults = z.infer<typeof ProvisionedDevicesResultsSchema>

export const RangeCountSchema = z
  .intersection(
    z.object({
      ABOVE_RANGE: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      BELOW_RANGE: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      IN_RANGE: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: z.enum(['battery', 'humidity', 'pressure', 'temperature']),
    }),
    z.object({
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
      total: z
        .number()
        .meta({ description: 'Number of devices associated to the respective rule or rules.' }),
    }),
  )
  .meta({ ref: 'rangeCount' })

export type RangeCount = z.infer<typeof RangeCountSchema>

export const RegisterRequestBodyV3Schema = z
  .object({
    channelType: z
      .enum(['webhook', 'email', 'browserPull'])
      .meta({ description: 'The type of notification channel.' }),
    eventSource: z
      .enum([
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
      ])
      .meta({ description: 'The event source rule type.\n' })
      .exactOptional(),
    eventType: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
      })
      .exactOptional(),
    initialState: z
      .boolean()
      .meta({
        description:
          'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
      })
      .exactOptional(),
    ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
    url: z
      .string()
      .meta({ description: 'A webhook URL that will receive notifications POST requests.\n' })
      .exactOptional(),
  })
  .meta({ ref: 'registerRequestBodyV3' })

export type RegisterRequestBodyV3 = z.infer<typeof RegisterRequestBodyV3Schema>

export const RegisterResponseBodyV3Schema = z
  .object({
    registration: z
      .xor([
        z.object({
          channelId: z.uuid().meta({ description: 'channel ID\n' }),
          channelType: z.literal('webhook'),
          eventSource: z
            .enum([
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
            ])
            .meta({ description: 'The event source rule type.\n' })
            .exactOptional(),
          eventType: z
            .enum([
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
            ])
            .meta({
              description:
                'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
            })
            .exactOptional(),
          initialState: z
            .boolean()
            .meta({
              description:
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            })
            .exactOptional(),
          ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
          url: z
            .string()
            .meta({
              description: 'A URL for webhook notifications capable of receiving POST requests.\n',
            }),
        }),
        z.object({
          channelId: z.uuid().meta({ description: 'channel ID\n' }),
          channelType: z.literal('email'),
          emailBounce: z
            .boolean()
            .meta({
              description:
                "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
            })
            .exactOptional(),
          eventSource: z
            .enum([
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
            ])
            .meta({ description: 'The event source rule type.\n' })
            .exactOptional(),
          eventType: z
            .enum([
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
            ])
            .meta({
              description:
                'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
            })
            .exactOptional(),
          initialState: z
            .boolean()
            .meta({
              description:
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            })
            .exactOptional(),
          ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
          userId: z
            .string()
            .regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'User Id.\n' }),
        }),
        z.object({
          channelId: z.uuid().meta({ description: 'channel ID\n' }),
          channelType: z.literal('browserPull'),
          eventSource: z
            .enum([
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
            ])
            .meta({ description: 'The event source rule type.\n' })
            .exactOptional(),
          eventType: z
            .enum([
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
            ])
            .meta({
              description:
                'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
            })
            .exactOptional(),
          initialState: z
            .boolean()
            .meta({
              description:
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            })
            .exactOptional(),
          ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
          userId: z
            .string()
            .regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'User Id.\n' }),
        }),
      ])
      .exactOptional(),
  })
  .meta({ ref: 'registerResponseBodyV3' })

export type RegisterResponseBodyV3 = z.infer<typeof RegisterResponseBodyV3Schema>

export const RegistrationInfoSchema = z
  .xor([
    z.object({
      channelId: z.uuid().meta({ description: 'channel ID\n' }),
      channelType: z.literal('webhook'),
      eventSource: z
        .enum([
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
        ])
        .meta({ description: 'The event source rule type.\n' })
        .exactOptional(),
      eventType: z
        .enum([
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
        ])
        .meta({
          description:
            'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
        })
        .exactOptional(),
      initialState: z
        .boolean()
        .meta({
          description:
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        })
        .exactOptional(),
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
      url: z
        .string()
        .meta({
          description: 'A URL for webhook notifications capable of receiving POST requests.\n',
        }),
    }),
    z.object({
      channelId: z.uuid().meta({ description: 'channel ID\n' }),
      channelType: z.literal('email'),
      emailBounce: z
        .boolean()
        .meta({
          description:
            "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
        })
        .exactOptional(),
      eventSource: z
        .enum([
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
        ])
        .meta({ description: 'The event source rule type.\n' })
        .exactOptional(),
      eventType: z
        .enum([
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
        ])
        .meta({
          description:
            'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
        })
        .exactOptional(),
      initialState: z
        .boolean()
        .meta({
          description:
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        })
        .exactOptional(),
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
      userId: z
        .string()
        .regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'User Id.\n' }),
    }),
    z.object({
      channelId: z.uuid().meta({ description: 'channel ID\n' }),
      channelType: z.literal('browserPull'),
      eventSource: z
        .enum([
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
        ])
        .meta({ description: 'The event source rule type.\n' })
        .exactOptional(),
      eventType: z
        .enum([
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
        ])
        .meta({
          description:
            'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
        })
        .exactOptional(),
      initialState: z
        .boolean()
        .meta({
          description:
            'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        })
        .exactOptional(),
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
      userId: z
        .string()
        .regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'User Id.\n' }),
    }),
  ])
  .meta({ ref: 'registrationInfo' })

export type RegistrationInfo = z.infer<typeof RegistrationInfoSchema>

export const RemoveExternalDeviceBatchSchema = z
  .object({
    externalDeviceIds: z
      .array(
        z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Identifier of the device on the external cloud.' }),
      )
      .min(1)
      .max(100)
      .exactOptional(),
  })
  .meta({ ref: 'removeExternalDeviceBatch' })

export type RemoveExternalDeviceBatch = z.infer<typeof RemoveExternalDeviceBatchSchema>

export const RemoveFromConnectorOnlySchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
  })
  .meta({ ref: 'removeFromConnectorOnly' })

export type RemoveFromConnectorOnly = z.infer<typeof RemoveFromConnectorOnlySchema>

export const ReportIdSchema = z
  .string()
  .regex(/^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .min(1)
  .max(50)
  .meta({ description: 'Report ID' })
  .meta({ ref: 'reportId' })

export type ReportId = z.infer<typeof ReportIdSchema>

export const ReportItemsSchema = z
  .xor([
    z.object({
      timestamp: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Timestamp of the beginning of the interval\n' }),
      value: z
        .number()
        .meta({
          description:
            'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
        }),
    }),
    z.object({
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({ description: 'Tracking ID on which the `value` is calculated\n' }),
      value: z
        .number()
        .meta({
          description:
            'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
        }),
    }),
    z.object({
      geofenceId: z
        .uuid()
        .meta({ description: 'Geofence ID on which the `value` is calculated\n' }),
      value: z
        .number()
        .meta({
          description:
            'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
        }),
    }),
    z.object({
      timestamp: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Timestamp of the beginning of the event\n' }),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      value: z.number().meta({ description: 'Duration of the event in seconds' }),
    }),
  ])
  .meta({ ref: 'reportItems' })

export type ReportItems = z.infer<typeof ReportItemsSchema>

export const RequestBodyProjectFeaturesSchema = z
  .xor([
    z.object({
      data: z
        .object({})
        .meta({ description: 'Object describing project features' })
        .exactOptional(),
    }),
    z.object({
      indoorPositioning: z
        .boolean()
        .meta({
          description:
            'Flag telling if indoor positioning is enabled. Can be updated only by a HITA user.',
        })
        .exactOptional(),
    }),
  ])
  .meta({ ref: 'requestBodyProjectFeatures' })

export type RequestBodyProjectFeatures = z.infer<typeof RequestBodyProjectFeaturesSchema>

export const RequestBodyResourcesSchema = z
  .strictObject({
    filters: z
      .array(
        z.xor([
          z.strictObject({ key: z.enum(['onlyShipments', 'onlyShipmentPlans']) }),
          z.strictObject({
            key: z.string().min(1).meta({ description: 'aliasType|labelKey' }),
            storage: z.enum(['aliases', 'labels']),
            value: z.string().min(1).meta({ description: 'value with wildcards' }),
          }),
        ]),
      )
      .min(1)
      .max(10),
  })
  .meta({ ref: 'requestBodyResources' })

export type RequestBodyResources = z.infer<typeof RequestBodyResourcesSchema>

export const RequestLoginSchema = z
  .object({
    email: z.string().min(1).meta({ description: 'The email address of the user' }),
    password: z.string().min(1).meta({ description: 'The password of the user' }),
    realm: z
      .string()
      .min(1)
      .meta({ description: 'A case-insensitive requested realm ID' })
      .exactOptional(),
  })
  .meta({
    description:
      "An object containing user's email address, password and (optionally) requested realm ID.",
  })
  .meta({ ref: 'requestLogin' })

export type RequestLogin = z.infer<typeof RequestLoginSchema>

export const RequestRefreshSchema = z
  .object({
    accessToken: z
      .string()
      .min(1)
      .meta({ description: 'The access token obtained in a previous login' }),
    refreshToken: z
      .string()
      .min(1)
      .meta({ description: 'The refresh token obtained in a previous login' }),
  })
  .meta({ description: 'An object containing an accessToken and a refreshToken' })
  .meta({ ref: 'requestRefresh' })

export type RequestRefresh = z.infer<typeof RequestRefreshSchema>

export const RequestRetrieveBatchSchema = z
  .array(
    z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
  )
  .min(1)
  .max(100)
  .meta({
    description: 'An array of trackingIds of devices',
    examples: [
      ['HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6', 'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85'],
    ],
  })
  .meta({ ref: 'requestRetrieveBatch' })

export type RequestRetrieveBatch = z.infer<typeof RequestRetrieveBatchSchema>

export const RequestTokenExchangeSchema = z
  .object({
    accessToken: z
      .string()
      .min(1)
      .meta({ description: 'HERE Account user access token, obtained from login endpoint.' }),
    scope: z
      .string()
      .min(1)
      .meta({
        description:
          'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
      }),
  })
  .meta({
    description: 'An object containing user access token and requested scope of the access token.',
    examples: [
      {
        accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
        scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
      },
    ],
  })
  .meta({ ref: 'requestTokenExchange' })

export type RequestTokenExchange = z.infer<typeof RequestTokenExchangeSchema>

export const ResourceIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({
    description: 'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
  })
  .meta({ ref: 'resourceId' })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ResourceTypeSchema = z
  .enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'])
  .meta({ description: 'The resource type, for example "device", "geofence".' })
  .meta({ ref: 'resourceType' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ResponseAliasesSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z
        .object({})
        .meta({
          description:
            'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
        })
        .exactOptional(),
    }),
  )
  .meta({
    examples: [
      {
        data: {
          cargoId: ['123-456'],
          engines: ['de7a0e9a-2e86-11e8-b20f-6c400892e894', 'dfee3968-2e86-11e8-b4e0-6c400892e894'],
        },
      },
    ],
  })
  .meta({ ref: 'responseAliases' })

export type ResponseAliases = z.infer<typeof ResponseAliasesSchema>

export const ResponseAllAliasesSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z
        .array(
          z.object({
            aliases: z
              .object({})
              .meta({
                description:
                  'A map of key-value pairs where the key is the type of the alias\nand the value is an array of externalIds.\n',
              }),
            trackingId: z.string(),
          }),
        )
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'responseAllAliases' })

export type ResponseAllAliases = z.infer<typeof ResponseAllAliasesSchema>

export const ResponseAllLocationsSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z
        .strictObject({
          address: z
            .object({
              city: z.string().max(100).meta({ description: 'City' }).exactOptional(),
              country: z.string().max(100).meta({ description: 'Country' }).exactOptional(),
              postalCode: z.string().max(10).meta({ description: 'Postal code' }).exactOptional(),
              state: z.string().max(100).meta({ description: 'State' }).exactOptional(),
              street: z.string().max(100).meta({ description: 'Street address' }).exactOptional(),
            })
            .meta({ description: 'Location address.' })
            .exactOptional(),
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Description of the location.' })
            .exactOptional(),
          externalLocationId: z
            .string()
            .min(1)
            .max(100)
            .meta({ description: 'External location id in external cloud' })
            .exactOptional(),
          geofenceId: z
            .uuid()
            .meta({
              description:
                'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
            })
            .exactOptional(),
          location: z
            .object({
              lat: z
                .number()
                .min(-90)
                .max(90)
                .meta({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
              lng: z
                .number()
                .min(-180)
                .max(180)
                .meta({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
            })
            .meta({ description: 'Location coordinates.' })
            .exactOptional(),
          locationId: z
            .string()
            .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Location ID' }),
          name: z.string().max(50).meta({ description: 'Name of the location.' }).exactOptional(),
        })
        .meta({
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
        }),
    ),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
    total: z.int().meta({ description: 'Total number of locations for query' }).exactOptional(),
  })
  .meta({ ref: 'responseAllLocations' })

export type ResponseAllLocations = z.infer<typeof ResponseAllLocationsSchema>

export const ResponseAllShadowsV4Schema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(1000)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z.object({
        appId: z
          .string()
          .min(8)
          .meta({
            description: 'Virtual device application ID, only present when the device is virtual',
          })
          .exactOptional(),
        externalId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description: 'Virtual device external ID, only present when the device is virtual',
          })
          .exactOptional(),
        shadow: z.object({
          desired: z
            .object({
              payload: z
                .object({})
                .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
                .exactOptional(),
              system: z
                .object({
                  detectOutliers: z
                    .boolean()
                    .meta({ description: 'A boolean value that sets outlier detection on or off' })
                    .exactOptional(),
                  disableTracking: z
                    .object({
                      periods: z
                        .array(
                          z.object({
                            begin: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                              })
                              .exactOptional(),
                            end: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                              })
                              .exactOptional(),
                          }),
                        )
                        .min(0)
                        .max(1)
                        .meta({
                          description:
                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                        })
                        .exactOptional(),
                      position: z
                        .xor([
                          z
                            .literal('all')
                            .meta({
                              description:
                                'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                            }),
                          z
                            .array(
                              z
                                .enum([
                                  'bt',
                                  'country',
                                  'gsm',
                                  'wcdma',
                                  'tdscdma',
                                  'lte',
                                  'cdma',
                                  'wlan',
                                  'gps',
                                ])
                                .meta({
                                  description:
                                    'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                }),
                            )
                            .min(1),
                          z
                            .literal('')
                            .meta({
                              description:
                                'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                            }),
                        ])
                        .meta({ description: 'Define position methods to be disabled' })
                        .exactOptional(),
                      sensors: z
                        .xor([
                          z
                            .literal('all')
                            .meta({
                              description:
                                'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                            }),
                          z
                            .array(
                              z
                                .enum([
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
                                ])
                                .meta({
                                  description:
                                    'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                }),
                            )
                            .min(1),
                          z
                            .literal('')
                            .meta({
                              description:
                                'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                            }),
                        ])
                        .meta({ description: 'Define sensors to be disabled' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                    })
                    .exactOptional(),
                  lastModifiedGeofenceTimestamp: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                    }),
                  rate: z
                    .object({
                      distanceM: z
                        .number()
                        .min(0)
                        .meta({
                          description:
                            'Send an update if the device has moved farther than the specified distance in meters',
                        })
                        .exactOptional(),
                      sampleMs: z
                        .number()
                        .min(0)
                        .meta({
                          description: 'The rate at which to sample signals in milliseconds',
                        })
                        .exactOptional(),
                      sendMs: z
                        .number()
                        .min(0)
                        .meta({
                          description: 'The rate at which to send sample results in milliseconds',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'This can be used to specify the rates at which the device performs certain tasks.',
                    })
                    .exactOptional(),
                  sensorAlarmConfig: z
                    .object({
                      alertAccelerationGMax: z
                        .number()
                        .meta({
                          description: 'An upper threshold value for acceleration in g-forces.',
                        })
                        .exactOptional(),
                      alertAccelerationGMin: z
                        .number()
                        .meta({
                          description: 'A lower threshold value for acceleration in g-forces.',
                        })
                        .exactOptional(),
                      alertBatteryLevelPMax: z
                        .number()
                        .meta({
                          description: 'An upper threshold value for battery level percentage.',
                        })
                        .exactOptional(),
                      alertBatteryLevelPMin: z
                        .number()
                        .meta({
                          description: 'A lower threshold value for battery level percentage.',
                        })
                        .exactOptional(),
                      alertPressureHpaMax: z
                        .number()
                        .meta({
                          description: 'An upper threshold value for pressure in hectopascals.',
                        })
                        .exactOptional(),
                      alertPressureHpaMin: z
                        .number()
                        .meta({
                          description: 'A lower threshold value for pressure in hectopascals.',
                        })
                        .exactOptional(),
                      alertRelativeHumidityMax: z
                        .number()
                        .meta({
                          description: 'An upper threshold value for relative humidity percentage.',
                        })
                        .exactOptional(),
                      alertRelativeHumidityMin: z
                        .number()
                        .meta({
                          description: 'A lower threshold value for relative humidity percentage.',
                        })
                        .exactOptional(),
                      alertTemperatureCMax: z
                        .number()
                        .meta({
                          description:
                            'An upper threshold value for temperature in degrees Celsius.',
                        })
                        .exactOptional(),
                      alertTemperatureCMin: z
                        .number()
                        .meta({
                          description:
                            'A lower threshold value for temperature in degrees Celsius.',
                        })
                        .exactOptional(),
                      alertTiltDegreeMax: z
                        .number()
                        .meta({ description: 'An upper threshold value for tilt in degrees.' })
                        .exactOptional(),
                      alertTiltDegreeMin: z
                        .number()
                        .meta({ description: 'A lower threshold value for tilt in degrees.' })
                        .exactOptional(),
                      isAttachAlertEnabled: z
                        .boolean()
                        .default(false)
                        .meta({ description: 'True if attach sensor alert in device is enabled.' })
                        .exactOptional(),
                      isTamperAlertEnabled: z
                        .boolean()
                        .default(false)
                        .meta({ description: 'True if tamper sensor alert in device is enabled.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The device sensors alarm configuration.\n' })
                    .exactOptional(),
                  sensorLoggingConfigurations: z
                    .array(
                      z.strictObject({
                        samplingFrequency: z
                          .number()
                          .min(1)
                          .meta({
                            description:
                              'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                          })
                          .exactOptional(),
                        type: z
                          .enum(['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'])
                          .meta({ description: 'Type of single sensor logging configuration' }),
                      }),
                    )
                    .min(0)
                    .max(5)
                    .meta({
                      description: 'An array of objects that holds sensor logging configurations',
                    })
                    .exactOptional(),
                  sensorLoggingEnabled: z
                    .boolean()
                    .meta({ description: 'Flag that sets sensor logging on or off' })
                    .exactOptional(),
                  stateVersion: z
                    .int()
                    .min(0)
                    .meta({
                      description:
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    }),
                  syncGeofences: z
                    .boolean()
                    .meta({
                      description: 'A boolean value that sets efficient geofencing on or off',
                    })
                    .exactOptional(),
                  wlanConfigurations: z
                    .array(
                      z.strictObject({
                        password: z
                          .string()
                          .min(8)
                          .max(63)
                          .meta({
                            description:
                              "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                          })
                          .exactOptional(),
                        securityMode: z
                          .enum(['none', 'wpa2psk'])
                          .meta({ description: 'Selected security mode' }),
                        ssid: z
                          .string()
                          .min(1)
                          .max(32)
                          .meta({
                            description:
                              'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                          }),
                        ssidIsHidden: z
                          .boolean()
                          .meta({ description: 'Flag that informs if SSID is hidden' })
                          .exactOptional(),
                      }),
                    )
                    .min(0)
                    .max(10)
                    .meta({ description: 'An array of objects that holds wlan configurations' })
                    .exactOptional(),
                  wlanConnectivityEnabled: z
                    .boolean()
                    .meta({ description: 'A boolean value that sets wlan connectivity on or off' })
                    .exactOptional(),
                })
                .meta({ description: 'Contains device configuration settings.\n' })
                .exactOptional(),
              timestamp: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time of the last update to the desired shadow.\n' })
                .exactOptional(),
            })
            .meta({ description: 'The desired shadow of the device.\n' }),
          reported: z
            .object({
              payload: z
                .object({})
                .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
                .exactOptional(),
              position: z
                .object({
                  accuracy: z
                    .number()
                    .min(0)
                    .meta({
                      description:
                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                  alt: z
                    .number()
                    .meta({
                      description:
                        'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                    })
                    .exactOptional(),
                  altaccuracy: z
                    .number()
                    .min(0)
                    .meta({
                      description:
                        "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                    })
                    .exactOptional(),
                  confidence: z
                    .int()
                    .min(50)
                    .max(95)
                    .meta({
                      description:
                        'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                    })
                    .exactOptional(),
                  floor: z
                    .object({
                      id: z.string().meta({ description: 'The building id' }),
                      level: z
                        .number()
                        .min(-999)
                        .max(999)
                        .meta({ description: 'The floor in the building in integer format' }),
                      name: z.string().meta({ description: 'The building name' }),
                    })
                    .meta({ description: 'The building where the measurements were taken' })
                    .exactOptional(),
                  heading: z
                    .int()
                    .min(0)
                    .max(359)
                    .meta({
                      description:
                        'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                    })
                    .exactOptional(),
                  lat: z
                    .number()
                    .min(-90)
                    .max(90)
                    .meta({
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                  lng: z
                    .number()
                    .min(-180)
                    .max(180)
                    .meta({
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                  satellitecount: z
                    .int()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                    })
                    .exactOptional(),
                  speed: z
                    .int()
                    .min(0)
                    .meta({
                      description:
                        'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                    })
                    .exactOptional(),
                  timestamp: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp of the position' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                    })
                    .exactOptional(),
                  wlancount: z
                    .int()
                    .min(1)
                    .max(254)
                    .meta({
                      description:
                        "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The device location' })
                .exactOptional(),
              system: z
                .object({
                  client: z
                    .object({
                      accelerometerSensorRange: z
                        .array(z.int().min(-1000).max(1000))
                        .max(5)
                        .meta({
                          description:
                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                        })
                        .exactOptional(),
                      diagnosticscode: z
                        .number()
                        .meta({ description: 'Device diagnostics code.' })
                        .exactOptional(),
                      diskquota: z
                        .number()
                        .min(0)
                        .meta({ description: 'Available disk quota in kilobytes.' })
                        .exactOptional(),
                      firmware: z
                        .string()
                        .min(1)
                        .max(150)
                        .meta({ description: 'Device firmware version information' })
                        .exactOptional(),
                      hasAccelerometerSensor: z
                        .boolean()
                        .meta({
                          description: 'True if a device has a sensor to measure acceleration.',
                        })
                        .exactOptional(),
                      hasAttachSensor: z
                        .boolean()
                        .meta({
                          description:
                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                        })
                        .exactOptional(),
                      hasHumiditySensor: z
                        .boolean()
                        .meta({ description: 'True if a device has a sensor to measure humidity.' })
                        .exactOptional(),
                      hasNoBattery: z
                        .boolean()
                        .meta({ description: 'False if a device has a battery.' })
                        .exactOptional(),
                      hasPressureSensor: z
                        .boolean()
                        .meta({ description: 'True if a device has a sensor to measure pressure.' })
                        .exactOptional(),
                      hasTamperSensor: z
                        .boolean()
                        .meta({
                          description:
                            'True if a device has a sensor to detect if device is disassembled.',
                        })
                        .exactOptional(),
                      hasTemperatureSensor: z
                        .boolean()
                        .meta({
                          description: 'True if a device has a sensor to measure temperature.',
                        })
                        .exactOptional(),
                      homenetwork: z
                        .array(
                          z
                            .object({
                              mcc: z
                                .int()
                                .min(200)
                                .max(999)
                                .meta({ description: 'Mobile Country Code' })
                                .exactOptional(),
                              mnc: z
                                .int()
                                .min(0)
                                .max(999)
                                .meta({ description: 'Mobile Network Code' })
                                .exactOptional(),
                              nid: z
                                .int()
                                .min(0)
                                .max(65535)
                                .meta({ description: 'Network Id, NID' })
                                .exactOptional(),
                              sid: z
                                .int()
                                .min(1)
                                .max(32767)
                                .meta({ description: 'System Id, SID' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                            }),
                        )
                        .max(2)
                        .meta({
                          description:
                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                        })
                        .exactOptional(),
                      manufacturer: z
                        .string()
                        .min(2)
                        .max(50)
                        .meta({ description: 'Manufacturer of the device (hardware)' })
                        .exactOptional(),
                      model: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({ description: 'Model of the device (hardware)' })
                        .exactOptional(),
                      modules: z
                        .array(
                          z
                            .object({
                              firmwareVersion: z
                                .string()
                                .min(3)
                                .max(60)
                                .meta({ description: 'Installed firmware version' })
                                .exactOptional(),
                              manufacturer: z
                                .string()
                                .min(2)
                                .max(50)
                                .meta({ description: 'Manufacturer name' })
                                .exactOptional(),
                              model: z
                                .string()
                                .min(1)
                                .max(50)
                                .meta({ description: 'Model or chip name' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Software information of an updateable chip.' }),
                        )
                        .max(10)
                        .meta({ description: 'Software information of all updateable chips.' })
                        .exactOptional(),
                      name: z
                        .string()
                        .min(3)
                        .max(50)
                        .meta({ description: 'Name of the client software accessing the HERE API' })
                        .exactOptional(),
                      platform: z
                        .string()
                        .min(3)
                        .max(50)
                        .meta({
                          description:
                            'Software platform information of the device, for example operating system name and version.',
                        })
                        .exactOptional(),
                      version: z
                        .string()
                        .min(3)
                        .max(60)
                        .meta({
                          description:
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                        })
                        .exactOptional(),
                    })
                    .meta({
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
                    })
                    .exactOptional(),
                  computed: z
                    .object({
                      lastMovedTimestamp: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        })
                        .exactOptional(),
                      moving: z
                        .boolean()
                        .meta({
                          description:
                            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        })
                        .exactOptional(),
                      online: z
                        .boolean()
                        .meta({
                          description:
                            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                        })
                        .exactOptional(),
                      outlier: z
                        .object({
                          correctedPosition: z
                            .object({
                              accuracy: z
                                .number()
                                .min(0)
                                .meta({
                                  description:
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                }),
                              lat: z
                                .number()
                                .min(-90)
                                .max(90)
                                .meta({
                                  description:
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                }),
                              lng: z
                                .number()
                                .min(-180)
                                .max(180)
                                .meta({
                                  description:
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                }),
                              timestamp: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Timestamp for the corrected position' })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'HERE Tracking estimate of more correct position.',
                            })
                            .exactOptional(),
                          reason: z
                            .string()
                            .meta({
                              description: 'Reason why position was considered to be an outlier.',
                            }),
                        })
                        .meta({
                          description:
                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Values computed by HERE Tracking based on other data available.',
                    })
                    .exactOptional(),
                  iccid: z
                    .string()
                    .min(18)
                    .max(22)
                    .meta({ description: 'SIM card integrated circuit card identifier (ICCID)' })
                    .exactOptional(),
                  imsi: z
                    .string()
                    .regex(/^[0-9]{1,15}$/)
                    .meta({
                      description: "The IMSI of the device's SIM card.\n",
                      examples: ['123456789012345'],
                    })
                    .exactOptional(),
                  mode: z
                    .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                    .meta({
                      description:
                        "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                    })
                    .exactOptional(),
                  phoneNumber: z
                    .string()
                    .regex(/^\+[1-9]\d{1,14}$/)
                    .meta({
                      description:
                        'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                      examples: ['+491234567890'],
                    })
                    .exactOptional(),
                  reportedSensorData: z
                    .object({
                      accelerationG: z
                        .number()
                        .min(-100)
                        .max(100)
                        .meta({ description: 'A g-force value of acceleration.' })
                        .exactOptional(),
                      batteryIsCharging: z
                        .boolean()
                        .meta({ description: 'True if device battery is charging.' })
                        .exactOptional(),
                      batteryLevel: z
                        .int()
                        .min(0)
                        .max(100)
                        .meta({ description: 'A value of percentage battery level.' })
                        .exactOptional(),
                      deviceIsAttached: z
                        .boolean()
                        .meta({ description: 'True if device is attached to an object.' })
                        .exactOptional(),
                      deviceIsStationary: z
                        .boolean()
                        .meta({ description: "True if device hasn't detected movement." })
                        .exactOptional(),
                      deviceIsTampered: z
                        .boolean()
                        .meta({ description: 'True if device is tampered.' })
                        .exactOptional(),
                      pressureHpa: z
                        .number()
                        .min(300)
                        .max(1500)
                        .meta({ description: 'A value of pressure in hectopascal.' })
                        .exactOptional(),
                      relativeHumidity: z
                        .number()
                        .min(0)
                        .max(100)
                        .meta({ description: 'A value of relative humidity in percent.' })
                        .exactOptional(),
                      temperatureC: z
                        .number()
                        .min(-70)
                        .max(100)
                        .meta({ description: 'A value of temperature in celcius.' })
                        .exactOptional(),
                      tiltDegree: z
                        .number()
                        .meta({ description: 'A value of tilt in degrees.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'The last known device sensor data reported by the device.\n',
                    })
                    .exactOptional(),
                  stateVersion: z
                    .int()
                    .min(0)
                    .meta({
                      description:
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                })
                .exactOptional(),
              timestamp: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'This describes when the reported measurements were taken.\n',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
            }),
        }),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          })
          .exactOptional(),
      }),
    ),
    limit: z
      .int()
      .min(1)
      .max(1000)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
  })
  .meta({ ref: 'responseAllShadowsV4' })

export type ResponseAllShadowsV4 = z.infer<typeof ResponseAllShadowsV4Schema>

export const ResponseAllShipmentPlansSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z
        .strictObject({
          autoStart: z
            .boolean()
            .default(true)
            .meta({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            })
            .exactOptional(),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp indicating when the shipment plan has been created' })
            .exactOptional(),
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Description of the shipment' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
          ruleIds: z
            .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
            .max(10)
            .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
            .exactOptional(),
          segments: z
            .array(
              z
                .strictObject({
                  description: z
                    .string()
                    .max(1000)
                    .meta({ description: 'Description of the segment' })
                    .exactOptional(),
                  destination: z
                    .string()
                    .regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .meta({ description: 'Destination location of this segment' })
                    .exactOptional(),
                  durationS: z
                    .int()
                    .min(0)
                    .meta({ description: 'Segment duration in seconds.' })
                    .exactOptional(),
                  name: z
                    .string()
                    .max(50)
                    .meta({ description: 'Name of the segment' })
                    .exactOptional(),
                  origin: z
                    .string()
                    .regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .meta({ description: 'Origin location of this segment' })
                    .exactOptional(),
                  segmentPlanId: z
                    .string()
                    .regex(
                      /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .meta({ description: 'Segment plan ID' })
                    .exactOptional(),
                  trackingId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    })
                    .exactOptional(),
                  transportMode: z
                    .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                    .meta({ description: 'Transport mode of the segment' })
                    .exactOptional(),
                })
                .meta({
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
                }),
            )
            .min(1)
            .max(20)
            .meta({
              description:
                'Array of objects each defining the origin and destination of the segment',
            }),
          shipmentPlanId: z
            .string()
            .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Shipment plan ID' }),
          subShipment: z
            .boolean()
            .default(false)
            .meta({ description: 'Flag telling if shipment is a subShipment.' })
            .exactOptional(),
        })
        .meta({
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
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
    total: z.int().min(0).meta({ description: 'Total count of matching results' }),
  })
  .meta({ ref: 'responseAllShipmentPlans' })

export type ResponseAllShipmentPlans = z.infer<typeof ResponseAllShipmentPlansSchema>

export const ResponseAllShipmentsSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z
        .strictObject({
          autoStart: z
            .boolean()
            .meta({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            }),
          calculatedEta: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Calculated  ETA for the shipment' })
            .exactOptional(),
          calculatedEtd: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Calculated ETD for the shipment' })
            .exactOptional(),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp indicating when the shipment has been created' })
            .exactOptional(),
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Description of the shipment' })
            .exactOptional(),
          endedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp indicating when the shipment ended' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
          providedEta: z.iso
            .datetime({ offset: true })
            .meta({ description: 'User provided ETA for the shipment' })
            .exactOptional(),
          providedEtd: z.iso
            .datetime({ offset: true })
            .meta({ description: 'User provided ETD for the shipment' })
            .exactOptional(),
          ruleIds: z
            .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
            .max(10)
            .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
            .exactOptional(),
          segments: z
            .array(
              z
                .strictObject({
                  calculatedEta: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Calculated  ETA for the segment' })
                    .exactOptional(),
                  calculatedEtd: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Calculated ETD for the segment' })
                    .exactOptional(),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp indicating when this segment created' })
                    .exactOptional(),
                  description: z
                    .string()
                    .max(1000)
                    .meta({ description: 'Description of the segment' })
                    .exactOptional(),
                  destination: z
                    .string()
                    .regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .meta({ description: 'Destination location of this segment' })
                    .exactOptional(),
                  endedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp indicating when this segment ended' })
                    .exactOptional(),
                  name: z
                    .string()
                    .max(50)
                    .meta({ description: 'Name of the segment' })
                    .exactOptional(),
                  origin: z
                    .string()
                    .regex(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .meta({ description: 'Origin location of this segment' })
                    .exactOptional(),
                  providedEta: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'User provided ETA for the segment' })
                    .exactOptional(),
                  providedEtd: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'User provided ETD for the segment' })
                    .exactOptional(),
                  segmentId: z
                    .string()
                    .regex(
                      /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .meta({ description: 'Segment ID' })
                    .exactOptional(),
                  startedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp indicating when this segment started' })
                    .exactOptional(),
                  status: z
                    .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                    .meta({ description: 'Status of the segment' })
                    .exactOptional(),
                  trackingId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                    })
                    .exactOptional(),
                  transportMode: z
                    .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                    .meta({ description: 'Transport mode of the segment' })
                    .exactOptional(),
                })
                .meta({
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
                }),
            )
            .meta({ description: 'Array containing the segment details' }),
          shipmentId: z
            .string()
            .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Shipment ID' }),
          shipmentPlanId: z
            .string()
            .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: "A shipment plan's id that the shipment was generated from." })
            .exactOptional(),
          startedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp indicating when the shipment started' })
            .exactOptional(),
          status: z
            .enum(['pending', 'ongoing', 'completed', 'cancelled'])
            .meta({ description: 'Status of the shipment' }),
          subShipment: z
            .boolean()
            .meta({ description: 'Flag telling if shipment is a subShipment.' })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
    total: z.int().meta({ description: 'Total number of shipments for query' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'responseAllShipments' })

export type ResponseAllShipments = z.infer<typeof ResponseAllShipmentsSchema>

export const ResponseAssociationRuleSchema = z
  .object({
    rule: z.xor([
      z.strictObject({
        description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
        name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
        threshold: z
          .strictObject({
            durationS: z.int().min(0).max(2147483647).meta({ description: 'Duration in seconds' }),
          })
          .meta({
            description:
              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
          }),
        type: z.literal('detention').meta({ description: 'The rule type' }),
      }),
      z.strictObject({
        description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
        name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
        threshold: z
          .strictObject({
            durationS: z.int().min(0).max(2147483647).meta({ description: 'Duration in seconds' }),
          })
          .meta({
            description:
              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
          }),
        type: z.literal('dwelling').meta({ description: 'The rule type' }),
      }),
      z.strictObject({
        description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
        name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
        threshold: z
          .strictObject({
            durationS: z.int().min(0).max(2147483647).meta({ description: 'Duration in seconds' }),
          })
          .meta({
            description:
              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
          }),
        type: z.literal('utilization').meta({ description: 'The rule type' }),
      }),
      z.strictObject({
        description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
        name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
        type: z.literal('online').meta({ description: 'The rule type' }),
      }),
    ]),
    ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
  })
  .meta({ ref: 'responseAssociationRule' })

export type ResponseAssociationRule = z.infer<typeof ResponseAssociationRuleSchema>

export const ResponseCountSchema = z
  .strictObject({
    count: z
      .number()
      .min(0)
      .meta({ description: 'The number of created device licenses for given `appId`' }),
    updatedAt: z.string().meta({ description: 'Timestamp of the last `count` update' }),
  })
  .meta({ examples: [{ count: 1337, updatedAt: '2018-04-03T12:08:56.501Z' }] })
  .meta({ ref: 'responseCount' })

export type ResponseCount = z.infer<typeof ResponseCountSchema>

export const ResponseCreateDeviceLicensesSchema = z
  .strictObject({
    jobId: z
      .uuid()
      .meta({
        description: 'The batch job ID, needed for subsequent requests. Valid for 24 hours.',
      }),
  })
  .meta({ examples: [{ jobId: '344a17a4-1b19-4420-bb6f-8400b87071fd' }] })
  .meta({ ref: 'responseCreateDeviceLicenses' })

export type ResponseCreateDeviceLicenses = z.infer<typeof ResponseCreateDeviceLicensesSchema>

export const ResponseCreateGeofenceSchema = z
  .object({
    id: z.uuid().meta({ description: 'Geofence ID' }),
    message: z.string().exactOptional(),
  })
  .meta({ ref: 'responseCreateGeofence' })

export type ResponseCreateGeofence = z.infer<typeof ResponseCreateGeofenceSchema>

export const ResponseCreateLocationSchema = z
  .object({
    locationId: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Location ID' }),
  })
  .meta({ ref: 'responseCreateLocation' })

export type ResponseCreateLocation = z.infer<typeof ResponseCreateLocationSchema>

export const ResponseCreateRuleSchema = z
  .object({
    id: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
    message: z
      .string()
      .meta({ description: 'Set to `created` if the sensor rule creation was successful.' })
      .exactOptional(),
  })
  .meta({ ref: 'responseCreateRule' })

export type ResponseCreateRule = z.infer<typeof ResponseCreateRuleSchema>

export const ResponseCreateShipmentSchema = z
  .strictObject({
    shipmentId: z
      .string()
      .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment ID' }),
  })
  .meta({ examples: [{ shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001' }] })
  .meta({ ref: 'responseCreateShipment' })

export type ResponseCreateShipment = z.infer<typeof ResponseCreateShipmentSchema>

export const ResponseCreateShipmentPlanSchema = z
  .strictObject({
    shipmentPlanId: z
      .string()
      .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment plan ID' }),
  })
  .meta({ examples: [{ shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a' }] })
  .meta({ ref: 'responseCreateShipmentPlan' })

export type ResponseCreateShipmentPlan = z.infer<typeof ResponseCreateShipmentPlanSchema>

export const ResponseDevicesAssociatedWithRuleSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z
        .array(
          z
            .object({
              appId: z
                .string()
                .min(8)
                .meta({
                  description:
                    'Virtual device application ID, only present when the device is virtual',
                })
                .exactOptional(),
              externalId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'Virtual device external ID, only present when the device is virtual',
                })
                .exactOptional(),
              trackingId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                }),
            })
            .meta({ description: 'Response body contains a single device object.\n' }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
  })
  .meta({ ref: 'responseDevicesAssociatedWithRule' })

export type ResponseDevicesAssociatedWithRule = z.infer<
  typeof ResponseDevicesAssociatedWithRuleSchema
>

export const ResponseGetMetadataBatchDevicesSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z.array(
        z.strictObject({
          data: z
            .object({})
            .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
          id: z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            }),
        }),
      ),
    }),
  )
  .meta({ ref: 'responseGetMetadataBatchDevices' })

export type ResponseGetMetadataBatchDevices = z.infer<typeof ResponseGetMetadataBatchDevicesSchema>

export const ResponseGetMetadataBatchGeofencesSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z.array(
        z.strictObject({
          data: z
            .object({})
            .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
          id: z.uuid().meta({ description: 'Geofence ID' }),
        }),
      ),
    }),
  )
  .meta({ ref: 'responseGetMetadataBatchGeofences' })

export type ResponseGetMetadataBatchGeofences = z.infer<
  typeof ResponseGetMetadataBatchGeofencesSchema
>

export const ResponseGetMetadataBatchSensorRulesSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z.array(
        z.strictObject({
          data: z
            .object({})
            .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
          id: z.uuid().meta({ description: 'Sensor rule ID' }),
        }),
      ),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'responseGetMetadataBatchSensorRules' })

export type ResponseGetMetadataBatchSensorRules = z.infer<
  typeof ResponseGetMetadataBatchSensorRulesSchema
>

export const ResponseGetMetadataDevicesSchema = z
  .strictObject({
    data: z
      .object({})
      .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
    id: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      }),
  })
  .meta({ ref: 'responseGetMetadataDevices' })

export type ResponseGetMetadataDevices = z.infer<typeof ResponseGetMetadataDevicesSchema>

export const ResponseGetMetadataGeofencesSchema = z
  .strictObject({
    data: z
      .object({})
      .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
    id: z.uuid().meta({ description: 'Geofence ID' }),
  })
  .meta({ ref: 'responseGetMetadataGeofences' })

export type ResponseGetMetadataGeofences = z.infer<typeof ResponseGetMetadataGeofencesSchema>

export const ResponseGetMetadataSensorRulesSchema = z
  .strictObject({
    data: z
      .object({})
      .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
    id: z.uuid().meta({ description: 'Sensor rule ID' }),
  })
  .meta({ ref: 'responseGetMetadataSensorRules' })

export type ResponseGetMetadataSensorRules = z.infer<typeof ResponseGetMetadataSensorRulesSchema>

export const ResponseGetMetadataUserSchema = z
  .object({
    data: z
      .object({})
      .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
    id: z
      .string()
      .regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'The HERE Account ID of a user.' }),
  })
  .meta({ ref: 'responseGetMetadataUser' })

export type ResponseGetMetadataUser = z.infer<typeof ResponseGetMetadataUserSchema>

export const ResponseGetconnectorsSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.object({
                connectorId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({ description: 'Identifier of the connector.' })
                  .exactOptional(),
                projectId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                  })
                  .exactOptional(),
              }),
              z
                .object({
                  description: z
                    .string()
                    .max(200)
                    .meta({ description: 'Brief description of the connector.' })
                    .exactOptional(),
                  driverId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description: 'Identifier of the driver to be used with this connector.',
                    }),
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
                    }),
                  externalCloudInfo: z
                    .object({})
                    .meta({
                      description:
                        "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                    }),
                  name: z.string().min(1).max(100).meta({ description: 'Name of the connector.' }),
                  refreshIntervalS: z
                    .int()
                    .min(60)
                    .meta({
                      description:
                        "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                    })
                    .exactOptional(),
                })
                .meta({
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
            z.object({
              lastExecTs: z
                .string()
                .max(50)
                .meta({ description: 'Timestamp of the last connection execution.' })
                .exactOptional(),
            }),
          ),
          z.object({
            totalAddedDevices: z
              .int()
              .min(0)
              .meta({ description: 'Number of external devices added to the connector.' }),
          }),
        ),
        z.object({
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp of the connector creation.' }),
        }),
      ),
    ),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
  })
  .meta({ ref: 'responseGetconnectors' })

export type ResponseGetconnectors = z.infer<typeof ResponseGetconnectorsSchema>

export const ResponseJobResultsSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z
        .array(
          z
            .strictObject({
              deviceId: z
                .string()
                .meta({
                  description:
                    'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                }),
              deviceSecret: z
                .string()
                .meta({
                  description:
                    'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                })
                .exactOptional(),
              externalId: z
                .string()
                .meta({
                  description:
                    'Virtual device external ID, only present when provisioning virtual devices.',
                })
                .exactOptional(),
              trackingId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                })
                .exactOptional(),
            })
            .meta({
              description: 'A JSON object containing the newly created device credentials',
              examples: [
                {
                  deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
                  deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
                  trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
                },
              ],
            }),
        )
        .exactOptional(),
      errors: z
        .array(
          z.object({
            error: z
              .object({
                code: z.int().meta({ description: 'An HTTP status code' }),
                details: z
                  .any()
                  .meta({
                    description: 'An optional object containing more information about the error',
                  })
                  .exactOptional(),
                error: z.string().meta({ description: 'An HTTP error description' }),
                id: z
                  .uuid()
                  .meta({ description: 'An error ID that allows you to trace the error details' }),
                message: z
                  .string()
                  .meta({ description: 'Descriptive text that explains the error' })
                  .exactOptional(),
              })
              .meta({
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
              })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'ID for the device to which error occurred' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'responseJobResults' })

export type ResponseJobResults = z.infer<typeof ResponseJobResultsSchema>

export const ResponseJobStatusSchema = z
  .strictObject({
    percent: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description: 'The percentage of the job that was completed at the time of the request.',
      }),
    status: z
      .enum(['started', 'complete'])
      .meta({
        description:
          'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
      }),
  })
  .meta({ examples: [{ percent: 10, status: 'started' }] })
  .meta({ ref: 'responseJobStatus' })

export type ResponseJobStatus = z.infer<typeof ResponseJobStatusSchema>

export const ResponseLabelByJsonSchema = z
  .object({
    labels: z
      .object({})
      .meta({ description: 'An object containing label key-value pairs.' })
      .exactOptional(),
    resourceId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
      }),
    resourceType: z
      .enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'])
      .meta({ description: 'The resource type, for example "device", "geofence".' })
      .exactOptional(),
  })
  .meta({ ref: 'responseLabelByJson' })

export type ResponseLabelByJson = z.infer<typeof ResponseLabelByJsonSchema>

export const ResponseLabelsByJsonSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z.object({
        labels: z
          .object({})
          .meta({ description: 'An object containing label key-value pairs.' })
          .exactOptional(),
        resourceId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          }),
        resourceType: z
          .enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'])
          .meta({ description: 'The resource type, for example "device", "geofence".' })
          .exactOptional(),
      }),
    ),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
  })
  .meta({ ref: 'responseLabelsByJson' })

export type ResponseLabelsByJson = z.infer<typeof ResponseLabelsByJsonSchema>

export const ResponseListDevicesSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z
        .array(
          z.object({
            appId: z
              .string()
              .min(8)
              .meta({
                description:
                  'Virtual device application ID, only present when the device is virtual',
              })
              .exactOptional(),
            externalId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description: 'Virtual device external ID, only present when the device is virtual',
              })
              .exactOptional(),
            shadow: z
              .object({
                desired: z
                  .object({
                    payload: z
                      .object({})
                      .meta({
                        description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                      })
                      .exactOptional(),
                    system: z
                      .object({
                        detectOutliers: z
                          .boolean()
                          .meta({
                            description: 'A boolean value that sets outlier detection on or off',
                          })
                          .exactOptional(),
                        disableTracking: z
                          .object({
                            periods: z
                              .array(
                                z.object({
                                  begin: z
                                    .int()
                                    .min(2)
                                    .max(4102448400000)
                                    .meta({
                                      description:
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                    })
                                    .exactOptional(),
                                  end: z
                                    .int()
                                    .min(2)
                                    .max(4102448400000)
                                    .meta({
                                      description:
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                    })
                                    .exactOptional(),
                                }),
                              )
                              .min(0)
                              .max(1)
                              .meta({
                                description:
                                  'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                              })
                              .exactOptional(),
                            position: z
                              .xor([
                                z
                                  .literal('all')
                                  .meta({
                                    description:
                                      'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                  }),
                                z
                                  .array(
                                    z
                                      .enum([
                                        'bt',
                                        'country',
                                        'gsm',
                                        'wcdma',
                                        'tdscdma',
                                        'lte',
                                        'cdma',
                                        'wlan',
                                        'gps',
                                      ])
                                      .meta({
                                        description:
                                          'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                      }),
                                  )
                                  .min(1),
                                z
                                  .literal('')
                                  .meta({
                                    description:
                                      'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                  }),
                              ])
                              .meta({ description: 'Define position methods to be disabled' })
                              .exactOptional(),
                            sensors: z
                              .xor([
                                z
                                  .literal('all')
                                  .meta({
                                    description:
                                      'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                  }),
                                z
                                  .array(
                                    z
                                      .enum([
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
                                      ])
                                      .meta({
                                        description:
                                          'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                      }),
                                  )
                                  .min(1),
                                z
                                  .literal('')
                                  .meta({
                                    description:
                                      'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                  }),
                              ])
                              .meta({ description: 'Define sensors to be disabled' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                          })
                          .exactOptional(),
                        lastModifiedGeofenceTimestamp: z
                          .int()
                          .min(0)
                          .max(4102448400000)
                          .meta({
                            description:
                              "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                          }),
                        rate: z
                          .object({
                            distanceM: z
                              .number()
                              .min(0)
                              .meta({
                                description:
                                  'Send an update if the device has moved farther than the specified distance in meters',
                              })
                              .exactOptional(),
                            sampleMs: z
                              .number()
                              .min(0)
                              .meta({
                                description: 'The rate at which to sample signals in milliseconds',
                              })
                              .exactOptional(),
                            sendMs: z
                              .number()
                              .min(0)
                              .meta({
                                description:
                                  'The rate at which to send sample results in milliseconds',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'This can be used to specify the rates at which the device performs certain tasks.',
                          })
                          .exactOptional(),
                        sensorAlarmConfig: z
                          .object({
                            alertAccelerationGMax: z
                              .number()
                              .meta({
                                description:
                                  'An upper threshold value for acceleration in g-forces.',
                              })
                              .exactOptional(),
                            alertAccelerationGMin: z
                              .number()
                              .meta({
                                description:
                                  'A lower threshold value for acceleration in g-forces.',
                              })
                              .exactOptional(),
                            alertBatteryLevelPMax: z
                              .number()
                              .meta({
                                description:
                                  'An upper threshold value for battery level percentage.',
                              })
                              .exactOptional(),
                            alertBatteryLevelPMin: z
                              .number()
                              .meta({
                                description:
                                  'A lower threshold value for battery level percentage.',
                              })
                              .exactOptional(),
                            alertPressureHpaMax: z
                              .number()
                              .meta({
                                description:
                                  'An upper threshold value for pressure in hectopascals.',
                              })
                              .exactOptional(),
                            alertPressureHpaMin: z
                              .number()
                              .meta({
                                description:
                                  'A lower threshold value for pressure in hectopascals.',
                              })
                              .exactOptional(),
                            alertRelativeHumidityMax: z
                              .number()
                              .meta({
                                description:
                                  'An upper threshold value for relative humidity percentage.',
                              })
                              .exactOptional(),
                            alertRelativeHumidityMin: z
                              .number()
                              .meta({
                                description:
                                  'A lower threshold value for relative humidity percentage.',
                              })
                              .exactOptional(),
                            alertTemperatureCMax: z
                              .number()
                              .meta({
                                description:
                                  'An upper threshold value for temperature in degrees Celsius.',
                              })
                              .exactOptional(),
                            alertTemperatureCMin: z
                              .number()
                              .meta({
                                description:
                                  'A lower threshold value for temperature in degrees Celsius.',
                              })
                              .exactOptional(),
                            alertTiltDegreeMax: z
                              .number()
                              .meta({
                                description: 'An upper threshold value for tilt in degrees.',
                              })
                              .exactOptional(),
                            alertTiltDegreeMin: z
                              .number()
                              .meta({ description: 'A lower threshold value for tilt in degrees.' })
                              .exactOptional(),
                            isAttachAlertEnabled: z
                              .boolean()
                              .default(false)
                              .meta({
                                description: 'True if attach sensor alert in device is enabled.',
                              })
                              .exactOptional(),
                            isTamperAlertEnabled: z
                              .boolean()
                              .default(false)
                              .meta({
                                description: 'True if tamper sensor alert in device is enabled.',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'The device sensors alarm configuration.\n' })
                          .exactOptional(),
                        sensorLoggingConfigurations: z
                          .array(
                            z.strictObject({
                              samplingFrequency: z
                                .number()
                                .min(1)
                                .meta({
                                  description:
                                    'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                })
                                .exactOptional(),
                              type: z
                                .enum([
                                  'acceleration',
                                  'pressure',
                                  'temperature',
                                  'humidity',
                                  'gnss',
                                ])
                                .meta({
                                  description: 'Type of single sensor logging configuration',
                                }),
                            }),
                          )
                          .min(0)
                          .max(5)
                          .meta({
                            description:
                              'An array of objects that holds sensor logging configurations',
                          })
                          .exactOptional(),
                        sensorLoggingEnabled: z
                          .boolean()
                          .meta({ description: 'Flag that sets sensor logging on or off' })
                          .exactOptional(),
                        stateVersion: z
                          .int()
                          .min(0)
                          .meta({
                            description:
                              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                          }),
                        syncGeofences: z
                          .boolean()
                          .meta({
                            description: 'A boolean value that sets efficient geofencing on or off',
                          })
                          .exactOptional(),
                        wlanConfigurations: z
                          .array(
                            z.strictObject({
                              password: z
                                .string()
                                .min(8)
                                .max(63)
                                .meta({
                                  description:
                                    "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                })
                                .exactOptional(),
                              securityMode: z
                                .enum(['none', 'wpa2psk'])
                                .meta({ description: 'Selected security mode' }),
                              ssid: z
                                .string()
                                .min(1)
                                .max(32)
                                .meta({
                                  description:
                                    'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                }),
                              ssidIsHidden: z
                                .boolean()
                                .meta({ description: 'Flag that informs if SSID is hidden' })
                                .exactOptional(),
                            }),
                          )
                          .min(0)
                          .max(10)
                          .meta({
                            description: 'An array of objects that holds wlan configurations',
                          })
                          .exactOptional(),
                        wlanConnectivityEnabled: z
                          .boolean()
                          .meta({
                            description: 'A boolean value that sets wlan connectivity on or off',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Contains device configuration settings.\n' })
                      .exactOptional(),
                    timestamp: z
                      .int()
                      .min(2)
                      .max(4102448400000)
                      .meta({
                        description:
                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'The desired shadow of the device.\n' })
                  .exactOptional(),
                reported: z
                  .object({
                    payload: z
                      .object({})
                      .meta({
                        description: 'A free format JSON object.\nThe maximum size is 1000B.\n',
                      })
                      .exactOptional(),
                    position: z
                      .object({
                        accuracy: z
                          .number()
                          .min(0)
                          .meta({
                            description:
                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                          }),
                        alt: z
                          .number()
                          .meta({
                            description:
                              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                          })
                          .exactOptional(),
                        altaccuracy: z
                          .number()
                          .min(0)
                          .meta({
                            description:
                              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                          })
                          .exactOptional(),
                        confidence: z
                          .int()
                          .min(50)
                          .max(95)
                          .meta({
                            description:
                              'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                          })
                          .exactOptional(),
                        floor: z
                          .object({
                            id: z.string().meta({ description: 'The building id' }),
                            level: z
                              .number()
                              .min(-999)
                              .max(999)
                              .meta({ description: 'The floor in the building in integer format' }),
                            name: z.string().meta({ description: 'The building name' }),
                          })
                          .meta({ description: 'The building where the measurements were taken' })
                          .exactOptional(),
                        heading: z
                          .int()
                          .min(0)
                          .max(359)
                          .meta({
                            description:
                              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                          })
                          .exactOptional(),
                        lat: z
                          .number()
                          .min(-90)
                          .max(90)
                          .meta({
                            description:
                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                          }),
                        lng: z
                          .number()
                          .min(-180)
                          .max(180)
                          .meta({
                            description:
                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                          }),
                        satellitecount: z
                          .int()
                          .min(1)
                          .max(50)
                          .meta({
                            description:
                              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                          })
                          .exactOptional(),
                        speed: z
                          .int()
                          .min(0)
                          .meta({
                            description:
                              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                          })
                          .exactOptional(),
                        timestamp: z
                          .int()
                          .min(2)
                          .max(4102448400000)
                          .meta({ description: 'Timestamp of the position' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                          })
                          .exactOptional(),
                        wlancount: z
                          .int()
                          .min(1)
                          .max(254)
                          .meta({
                            description:
                              "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The device location' })
                      .exactOptional(),
                    system: z
                      .object({
                        client: z
                          .object({
                            accelerometerSensorRange: z
                              .array(z.int().min(-1000).max(1000))
                              .max(5)
                              .meta({
                                description:
                                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                              })
                              .exactOptional(),
                            diagnosticscode: z
                              .number()
                              .meta({ description: 'Device diagnostics code.' })
                              .exactOptional(),
                            diskquota: z
                              .number()
                              .min(0)
                              .meta({ description: 'Available disk quota in kilobytes.' })
                              .exactOptional(),
                            firmware: z
                              .string()
                              .min(1)
                              .max(150)
                              .meta({ description: 'Device firmware version information' })
                              .exactOptional(),
                            hasAccelerometerSensor: z
                              .boolean()
                              .meta({
                                description:
                                  'True if a device has a sensor to measure acceleration.',
                              })
                              .exactOptional(),
                            hasAttachSensor: z
                              .boolean()
                              .meta({
                                description:
                                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                              })
                              .exactOptional(),
                            hasHumiditySensor: z
                              .boolean()
                              .meta({
                                description: 'True if a device has a sensor to measure humidity.',
                              })
                              .exactOptional(),
                            hasNoBattery: z
                              .boolean()
                              .meta({ description: 'False if a device has a battery.' })
                              .exactOptional(),
                            hasPressureSensor: z
                              .boolean()
                              .meta({
                                description: 'True if a device has a sensor to measure pressure.',
                              })
                              .exactOptional(),
                            hasTamperSensor: z
                              .boolean()
                              .meta({
                                description:
                                  'True if a device has a sensor to detect if device is disassembled.',
                              })
                              .exactOptional(),
                            hasTemperatureSensor: z
                              .boolean()
                              .meta({
                                description:
                                  'True if a device has a sensor to measure temperature.',
                              })
                              .exactOptional(),
                            homenetwork: z
                              .array(
                                z
                                  .object({
                                    mcc: z
                                      .int()
                                      .min(200)
                                      .max(999)
                                      .meta({ description: 'Mobile Country Code' })
                                      .exactOptional(),
                                    mnc: z
                                      .int()
                                      .min(0)
                                      .max(999)
                                      .meta({ description: 'Mobile Network Code' })
                                      .exactOptional(),
                                    nid: z
                                      .int()
                                      .min(0)
                                      .max(65535)
                                      .meta({ description: 'Network Id, NID' })
                                      .exactOptional(),
                                    sid: z
                                      .int()
                                      .min(1)
                                      .max(32767)
                                      .meta({ description: 'System Id, SID' })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                  }),
                              )
                              .max(2)
                              .meta({
                                description:
                                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                              })
                              .exactOptional(),
                            manufacturer: z
                              .string()
                              .min(2)
                              .max(50)
                              .meta({ description: 'Manufacturer of the device (hardware)' })
                              .exactOptional(),
                            model: z
                              .string()
                              .min(1)
                              .max(50)
                              .meta({ description: 'Model of the device (hardware)' })
                              .exactOptional(),
                            modules: z
                              .array(
                                z
                                  .object({
                                    firmwareVersion: z
                                      .string()
                                      .min(3)
                                      .max(60)
                                      .meta({ description: 'Installed firmware version' })
                                      .exactOptional(),
                                    manufacturer: z
                                      .string()
                                      .min(2)
                                      .max(50)
                                      .meta({ description: 'Manufacturer name' })
                                      .exactOptional(),
                                    model: z
                                      .string()
                                      .min(1)
                                      .max(50)
                                      .meta({ description: 'Model or chip name' })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description: 'Software information of an updateable chip.',
                                  }),
                              )
                              .max(10)
                              .meta({
                                description: 'Software information of all updateable chips.',
                              })
                              .exactOptional(),
                            name: z
                              .string()
                              .min(3)
                              .max(50)
                              .meta({
                                description: 'Name of the client software accessing the HERE API',
                              })
                              .exactOptional(),
                            platform: z
                              .string()
                              .min(3)
                              .max(50)
                              .meta({
                                description:
                                  'Software platform information of the device, for example operating system name and version.',
                              })
                              .exactOptional(),
                            version: z
                              .string()
                              .min(3)
                              .max(60)
                              .meta({
                                description:
                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                              })
                              .exactOptional(),
                          })
                          .meta({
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
                          })
                          .exactOptional(),
                        computed: z
                          .object({
                            lastMovedTimestamp: z
                              .int()
                              .meta({
                                description:
                                  'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              })
                              .exactOptional(),
                            moving: z
                              .boolean()
                              .meta({
                                description:
                                  'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              })
                              .exactOptional(),
                            online: z
                              .boolean()
                              .meta({
                                description:
                                  "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                              })
                              .exactOptional(),
                            outlier: z
                              .object({
                                correctedPosition: z
                                  .object({
                                    accuracy: z
                                      .number()
                                      .min(0)
                                      .meta({
                                        description:
                                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                      }),
                                    lat: z
                                      .number()
                                      .min(-90)
                                      .max(90)
                                      .meta({
                                        description:
                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                      }),
                                    lng: z
                                      .number()
                                      .min(-180)
                                      .max(180)
                                      .meta({
                                        description:
                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                      }),
                                    timestamp: z
                                      .int()
                                      .min(2)
                                      .max(4102448400000)
                                      .meta({
                                        description:
                                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description: 'HERE Tracking estimate of more correct position.',
                                  })
                                  .exactOptional(),
                                reason: z
                                  .string()
                                  .meta({
                                    description:
                                      'Reason why position was considered to be an outlier.',
                                  }),
                              })
                              .meta({
                                description:
                                  'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Values computed by HERE Tracking based on other data available.',
                          })
                          .exactOptional(),
                        iccid: z
                          .string()
                          .min(18)
                          .max(22)
                          .meta({
                            description: 'SIM card integrated circuit card identifier (ICCID)',
                          })
                          .exactOptional(),
                        imsi: z
                          .string()
                          .regex(/^[0-9]{1,15}$/)
                          .meta({
                            description: "The IMSI of the device's SIM card.\n",
                            examples: ['123456789012345'],
                          })
                          .exactOptional(),
                        mode: z
                          .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                          .meta({
                            description:
                              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                          })
                          .exactOptional(),
                        phoneNumber: z
                          .string()
                          .regex(/^\+[1-9]\d{1,14}$/)
                          .meta({
                            description:
                              'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                            examples: ['+491234567890'],
                          })
                          .exactOptional(),
                        reportedSensorData: z
                          .object({
                            accelerationG: z
                              .number()
                              .min(-100)
                              .max(100)
                              .meta({ description: 'A g-force value of acceleration.' })
                              .exactOptional(),
                            batteryIsCharging: z
                              .boolean()
                              .meta({ description: 'True if device battery is charging.' })
                              .exactOptional(),
                            batteryLevel: z
                              .int()
                              .min(0)
                              .max(100)
                              .meta({ description: 'A value of percentage battery level.' })
                              .exactOptional(),
                            deviceIsAttached: z
                              .boolean()
                              .meta({ description: 'True if device is attached to an object.' })
                              .exactOptional(),
                            deviceIsStationary: z
                              .boolean()
                              .meta({ description: "True if device hasn't detected movement." })
                              .exactOptional(),
                            deviceIsTampered: z
                              .boolean()
                              .meta({ description: 'True if device is tampered.' })
                              .exactOptional(),
                            pressureHpa: z
                              .number()
                              .min(300)
                              .max(1500)
                              .meta({ description: 'A value of pressure in hectopascal.' })
                              .exactOptional(),
                            relativeHumidity: z
                              .number()
                              .min(0)
                              .max(100)
                              .meta({ description: 'A value of relative humidity in percent.' })
                              .exactOptional(),
                            temperatureC: z
                              .number()
                              .min(-70)
                              .max(100)
                              .meta({ description: 'A value of temperature in celcius.' })
                              .exactOptional(),
                            tiltDegree: z
                              .number()
                              .meta({ description: 'A value of tilt in degrees.' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'The last known device sensor data reported by the device.\n',
                          })
                          .exactOptional(),
                        stateVersion: z
                          .int()
                          .min(0)
                          .meta({
                            description:
                              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                      })
                      .exactOptional(),
                    timestamp: z
                      .int()
                      .min(2)
                      .max(4102448400000)
                      .meta({
                        description:
                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The data that Shadows persists for each device.\n' })
              .exactOptional(),
            trackingId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'responseListDevices' })

export type ResponseListDevices = z.infer<typeof ResponseListDevicesSchema>

export const ResponseLocationBodySchema = z
  .strictObject({
    address: z
      .object({
        city: z.string().max(100).meta({ description: 'City' }).exactOptional(),
        country: z.string().max(100).meta({ description: 'Country' }).exactOptional(),
        postalCode: z.string().max(10).meta({ description: 'Postal code' }).exactOptional(),
        state: z.string().max(100).meta({ description: 'State' }).exactOptional(),
        street: z.string().max(100).meta({ description: 'Street address' }).exactOptional(),
      })
      .meta({ description: 'Location address.' })
      .exactOptional(),
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the location.' })
      .exactOptional(),
    externalLocationId: z
      .string()
      .min(1)
      .max(100)
      .meta({ description: 'External location id in external cloud' })
      .exactOptional(),
    geofenceId: z
      .uuid()
      .meta({
        description:
          'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
      })
      .exactOptional(),
    location: z
      .object({
        lat: z
          .number()
          .min(-90)
          .max(90)
          .meta({
            description:
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          }),
        lng: z
          .number()
          .min(-180)
          .max(180)
          .meta({
            description:
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          }),
      })
      .meta({ description: 'Location coordinates.' })
      .exactOptional(),
    locationId: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Location ID' }),
    name: z.string().max(50).meta({ description: 'Name of the location.' }).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'responseLocationBody' })

export type ResponseLocationBody = z.infer<typeof ResponseLocationBodySchema>

export const ResponseLoginSchema = z
  .object({
    accessToken: z.string().exactOptional(),
    expiresIn: z
      .int()
      .meta({
        description:
          'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
      })
      .exactOptional(),
    realm: z.string().meta({ description: 'Current realm ID' }).exactOptional(),
    refreshToken: z.string().exactOptional(),
    tokenType: z.string().meta({ description: 'The token type is bearer' }).exactOptional(),
    userId: z
      .string()
      .regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'The HERE Account ID of a user.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
        expiresIn: 86400,
        realm: 'here',
        refreshToken: '5qlkthf8mgl5lsrn8br5vdisco',
        userId: 'HERE-12345678-9abc-4def-0123-456789abcdef',
      },
    ],
  })
  .meta({ ref: 'responseLogin' })

export type ResponseLogin = z.infer<typeof ResponseLoginSchema>

export const ResponseProjectFeaturesSchema = z
  .strictObject({
    data: z
      .object({})
      .meta({ description: 'Project specific data that can be set by a project admin' })
      .exactOptional(),
    indoorPositioning: z
      .boolean()
      .meta({ description: 'Flag telling if indoor positioning is enabled for the project.' }),
    licenseStatus: z
      .object({
        expired: z.boolean().meta({ description: 'True if a license has expired.' }),
        expiryDate: z.string().meta({ description: 'A license expiration date.' }).exactOptional(),
      })
      .meta({ description: 'License status of the project' }),
    licenseType: z.string().meta({ description: 'License type of the project' }),
  })
  .meta({ ref: 'responseProjectFeatures' })

export type ResponseProjectFeatures = z.infer<typeof ResponseProjectFeaturesSchema>

export const ResponseRegistrationsSchema = z
  .object({ count: z.number().exactOptional(), data: z.array(z.string()).exactOptional() })
  .meta({ examples: [{ count: 1, data: ['webhook'] }] })
  .meta({ ref: 'responseRegistrations' })

export type ResponseRegistrations = z.infer<typeof ResponseRegistrationsSchema>

export const ResponseRegistrationsV3Schema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z
        .array(
          z.xor([
            z.object({
              channelId: z.uuid().meta({ description: 'channel ID\n' }),
              channelType: z.literal('webhook'),
              eventSource: z
                .enum([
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
                ])
                .meta({ description: 'The event source rule type.\n' })
                .exactOptional(),
              eventType: z
                .enum([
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
                ])
                .meta({
                  description:
                    'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                })
                .exactOptional(),
              initialState: z
                .boolean()
                .meta({
                  description:
                    'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                })
                .exactOptional(),
              ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
              url: z
                .string()
                .meta({
                  description:
                    'A URL for webhook notifications capable of receiving POST requests.\n',
                }),
            }),
            z.object({
              channelId: z.uuid().meta({ description: 'channel ID\n' }),
              channelType: z.literal('email'),
              emailBounce: z
                .boolean()
                .meta({
                  description:
                    "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
                })
                .exactOptional(),
              eventSource: z
                .enum([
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
                ])
                .meta({ description: 'The event source rule type.\n' })
                .exactOptional(),
              eventType: z
                .enum([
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
                ])
                .meta({
                  description:
                    'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                })
                .exactOptional(),
              initialState: z
                .boolean()
                .meta({
                  description:
                    'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                })
                .exactOptional(),
              ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
              userId: z
                .string()
                .regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'User Id.\n' }),
            }),
            z.object({
              channelId: z.uuid().meta({ description: 'channel ID\n' }),
              channelType: z.literal('browserPull'),
              eventSource: z
                .enum([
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
                ])
                .meta({ description: 'The event source rule type.\n' })
                .exactOptional(),
              eventType: z
                .enum([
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
                ])
                .meta({
                  description:
                    'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                })
                .exactOptional(),
              initialState: z
                .boolean()
                .meta({
                  description:
                    'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
                })
                .exactOptional(),
              ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
              userId: z
                .string()
                .regex(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'User Id.\n' }),
            }),
          ]),
        )
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'responseRegistrationsV3' })

export type ResponseRegistrationsV3 = z.infer<typeof ResponseRegistrationsV3Schema>

export const ResponseRelevantShipmentsSchema = z
  .strictObject({
    items: z
      .array(
        z.strictObject({
          currentSegmentCalculatedEta: z.iso.datetime({ offset: true }).exactOptional(),
          currentSegmentCalculatedEtd: z.iso.datetime({ offset: true }).exactOptional(),
          currentSegmentId: z
            .string()
            .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Segment ID' })
            .exactOptional(),
          currentSegmentProvidedEta: z.iso.datetime({ offset: true }).exactOptional(),
          currentSegmentProvidedEtd: z.iso.datetime({ offset: true }).exactOptional(),
          currentSegmentStartedAt: z.iso.datetime({ offset: true }).exactOptional(),
          currentSegmentStatus: z
            .enum(['pending', 'ongoing', 'completed', 'cancelled'])
            .meta({ description: 'Status of the segment' })
            .exactOptional(),
          shipmentId: z
            .string()
            .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Shipment ID' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'responseRelevantShipments' })

export type ResponseRelevantShipments = z.infer<typeof ResponseRelevantShipmentsSchema>

export const ResponseReportsByJsonSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z.xor([
        z.object({
          timestamp: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp of the beginning of the interval\n' }),
          value: z
            .number()
            .meta({
              description:
                'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
            }),
        }),
        z.object({
          trackingId: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'Tracking ID on which the `value` is calculated\n' }),
          value: z
            .number()
            .meta({
              description:
                'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
            }),
        }),
        z.object({
          geofenceId: z
            .uuid()
            .meta({ description: 'Geofence ID on which the `value` is calculated\n' }),
          value: z
            .number()
            .meta({
              description:
                'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
            }),
        }),
        z.object({
          timestamp: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Timestamp of the beginning of the event\n' }),
          trackingId: z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
          value: z.number().meta({ description: 'Duration of the event in seconds' }),
        }),
      ]),
    ),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
    status: z
      .enum(['pending', 'started', 'completed', 'failed'])
      .meta({
        description:
          "Status of the report creation. \nWhen the status is `pending` or `started`, re-check the status later again. \nThe actual reports can be queried only when the report creation status is 'completed'.\n",
      }),
  })
  .meta({ ref: 'responseReportsByJson' })

export type ResponseReportsByJson = z.infer<typeof ResponseReportsByJsonSchema>

export const ResponseResourcesSchema = z
  .strictObject({
    count: z.int().meta({ description: 'number of items returned in the response' }),
    items: z
      .array(z.object({ resourceId: z.string() }).meta({ description: 'matching resource id' }))
      .meta({ description: 'Array of matching resource ids' }),
    limit: z.int().meta({ description: 'number of items as specified in request' }),
    nextPageToken: z.string().meta({ description: 'token to fetch the next page' }).exactOptional(),
    total: z
      .int()
      .meta({
        description: 'total number of items at the moment when the first page was requested',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'responseResources' })

export type ResponseResources = z.infer<typeof ResponseResourcesSchema>

export const ResponseRetrieveBatchSchema = z
  .array(
    z.object({
      appId: z
        .string()
        .min(8)
        .meta({
          description: 'Virtual device application ID, only present when the device is virtual',
        })
        .exactOptional(),
      body: z
        .object({
          desired: z
            .object({
              payload: z
                .object({})
                .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
                .exactOptional(),
              system: z
                .object({
                  detectOutliers: z
                    .boolean()
                    .meta({ description: 'A boolean value that sets outlier detection on or off' })
                    .exactOptional(),
                  disableTracking: z
                    .object({
                      periods: z
                        .array(
                          z.object({
                            begin: z
                              .int()
                              .min(2)
                              .max(4102448400000)
                              .meta({
                                description:
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                              })
                              .exactOptional(),
                            end: z
                              .int()
                              .min(2)
                              .max(4102448400000)
                              .meta({
                                description:
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                              })
                              .exactOptional(),
                          }),
                        )
                        .min(0)
                        .max(1)
                        .meta({
                          description:
                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                        })
                        .exactOptional(),
                      position: z
                        .xor([
                          z
                            .literal('all')
                            .meta({
                              description:
                                'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                            }),
                          z
                            .array(
                              z
                                .enum([
                                  'bt',
                                  'country',
                                  'gsm',
                                  'wcdma',
                                  'tdscdma',
                                  'lte',
                                  'cdma',
                                  'wlan',
                                  'gps',
                                ])
                                .meta({
                                  description:
                                    'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                }),
                            )
                            .min(1),
                          z
                            .literal('')
                            .meta({
                              description:
                                'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                            }),
                        ])
                        .meta({ description: 'Define position methods to be disabled' })
                        .exactOptional(),
                      sensors: z
                        .xor([
                          z
                            .literal('all')
                            .meta({
                              description:
                                'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                            }),
                          z
                            .array(
                              z
                                .enum([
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
                                ])
                                .meta({
                                  description:
                                    'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                }),
                            )
                            .min(1),
                          z
                            .literal('')
                            .meta({
                              description:
                                'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                            }),
                        ])
                        .meta({ description: 'Define sensors to be disabled' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                    })
                    .exactOptional(),
                  lastModifiedGeofenceTimestamp: z
                    .int()
                    .min(0)
                    .max(4102448400000)
                    .meta({
                      description:
                        "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                    }),
                  rate: z
                    .object({
                      distanceM: z
                        .number()
                        .min(0)
                        .meta({
                          description:
                            'Send an update if the device has moved farther than the specified distance in meters',
                        })
                        .exactOptional(),
                      sampleMs: z
                        .number()
                        .min(0)
                        .meta({
                          description: 'The rate at which to sample signals in milliseconds',
                        })
                        .exactOptional(),
                      sendMs: z
                        .number()
                        .min(0)
                        .meta({
                          description: 'The rate at which to send sample results in milliseconds',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'This can be used to specify the rates at which the device performs certain tasks.',
                    })
                    .exactOptional(),
                  sensorAlarmConfig: z
                    .object({
                      alertAccelerationGMax: z
                        .number()
                        .meta({
                          description: 'An upper threshold value for acceleration in g-forces.',
                        })
                        .exactOptional(),
                      alertAccelerationGMin: z
                        .number()
                        .meta({
                          description: 'A lower threshold value for acceleration in g-forces.',
                        })
                        .exactOptional(),
                      alertBatteryLevelPMax: z
                        .number()
                        .meta({
                          description: 'An upper threshold value for battery level percentage.',
                        })
                        .exactOptional(),
                      alertBatteryLevelPMin: z
                        .number()
                        .meta({
                          description: 'A lower threshold value for battery level percentage.',
                        })
                        .exactOptional(),
                      alertPressureHpaMax: z
                        .number()
                        .meta({
                          description: 'An upper threshold value for pressure in hectopascals.',
                        })
                        .exactOptional(),
                      alertPressureHpaMin: z
                        .number()
                        .meta({
                          description: 'A lower threshold value for pressure in hectopascals.',
                        })
                        .exactOptional(),
                      alertRelativeHumidityMax: z
                        .number()
                        .meta({
                          description: 'An upper threshold value for relative humidity percentage.',
                        })
                        .exactOptional(),
                      alertRelativeHumidityMin: z
                        .number()
                        .meta({
                          description: 'A lower threshold value for relative humidity percentage.',
                        })
                        .exactOptional(),
                      alertTemperatureCMax: z
                        .number()
                        .meta({
                          description:
                            'An upper threshold value for temperature in degrees Celsius.',
                        })
                        .exactOptional(),
                      alertTemperatureCMin: z
                        .number()
                        .meta({
                          description:
                            'A lower threshold value for temperature in degrees Celsius.',
                        })
                        .exactOptional(),
                      alertTiltDegreeMax: z
                        .number()
                        .meta({ description: 'An upper threshold value for tilt in degrees.' })
                        .exactOptional(),
                      alertTiltDegreeMin: z
                        .number()
                        .meta({ description: 'A lower threshold value for tilt in degrees.' })
                        .exactOptional(),
                      isAttachAlertEnabled: z
                        .boolean()
                        .default(false)
                        .meta({ description: 'True if attach sensor alert in device is enabled.' })
                        .exactOptional(),
                      isTamperAlertEnabled: z
                        .boolean()
                        .default(false)
                        .meta({ description: 'True if tamper sensor alert in device is enabled.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The device sensors alarm configuration.\n' })
                    .exactOptional(),
                  sensorLoggingConfigurations: z
                    .array(
                      z.strictObject({
                        samplingFrequency: z
                          .number()
                          .min(1)
                          .meta({
                            description:
                              'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                          })
                          .exactOptional(),
                        type: z
                          .enum(['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'])
                          .meta({ description: 'Type of single sensor logging configuration' }),
                      }),
                    )
                    .min(0)
                    .max(5)
                    .meta({
                      description: 'An array of objects that holds sensor logging configurations',
                    })
                    .exactOptional(),
                  sensorLoggingEnabled: z
                    .boolean()
                    .meta({ description: 'Flag that sets sensor logging on or off' })
                    .exactOptional(),
                  stateVersion: z
                    .int()
                    .min(0)
                    .meta({
                      description:
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    }),
                  syncGeofences: z
                    .boolean()
                    .meta({
                      description: 'A boolean value that sets efficient geofencing on or off',
                    })
                    .exactOptional(),
                  wlanConfigurations: z
                    .array(
                      z.strictObject({
                        password: z
                          .string()
                          .min(8)
                          .max(63)
                          .meta({
                            description:
                              "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                          })
                          .exactOptional(),
                        securityMode: z
                          .enum(['none', 'wpa2psk'])
                          .meta({ description: 'Selected security mode' }),
                        ssid: z
                          .string()
                          .min(1)
                          .max(32)
                          .meta({
                            description:
                              'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                          }),
                        ssidIsHidden: z
                          .boolean()
                          .meta({ description: 'Flag that informs if SSID is hidden' })
                          .exactOptional(),
                      }),
                    )
                    .min(0)
                    .max(10)
                    .meta({ description: 'An array of objects that holds wlan configurations' })
                    .exactOptional(),
                  wlanConnectivityEnabled: z
                    .boolean()
                    .meta({ description: 'A boolean value that sets wlan connectivity on or off' })
                    .exactOptional(),
                })
                .meta({ description: 'Contains device configuration settings.\n' })
                .exactOptional(),
              timestamp: z
                .int()
                .min(2)
                .max(4102448400000)
                .meta({
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                })
                .exactOptional(),
            })
            .meta({ description: 'The desired shadow of the device.\n' })
            .exactOptional(),
          reported: z
            .object({
              payload: z
                .object({})
                .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
                .exactOptional(),
              position: z
                .object({
                  accuracy: z
                    .number()
                    .min(0)
                    .meta({
                      description:
                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                  alt: z
                    .number()
                    .meta({
                      description:
                        'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                    })
                    .exactOptional(),
                  altaccuracy: z
                    .number()
                    .min(0)
                    .meta({
                      description:
                        "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                    })
                    .exactOptional(),
                  confidence: z
                    .int()
                    .min(50)
                    .max(95)
                    .meta({
                      description:
                        'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                    })
                    .exactOptional(),
                  floor: z
                    .object({
                      id: z.string().meta({ description: 'The building id' }),
                      level: z
                        .number()
                        .min(-999)
                        .max(999)
                        .meta({ description: 'The floor in the building in integer format' }),
                      name: z.string().meta({ description: 'The building name' }),
                    })
                    .meta({ description: 'The building where the measurements were taken' })
                    .exactOptional(),
                  heading: z
                    .int()
                    .min(0)
                    .max(359)
                    .meta({
                      description:
                        'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                    })
                    .exactOptional(),
                  lat: z
                    .number()
                    .min(-90)
                    .max(90)
                    .meta({
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                  lng: z
                    .number()
                    .min(-180)
                    .max(180)
                    .meta({
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                  satellitecount: z
                    .int()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                    })
                    .exactOptional(),
                  speed: z
                    .int()
                    .min(0)
                    .meta({
                      description:
                        'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                    })
                    .exactOptional(),
                  timestamp: z
                    .int()
                    .min(2)
                    .max(4102448400000)
                    .meta({ description: 'Timestamp of the position' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                    })
                    .exactOptional(),
                  wlancount: z
                    .int()
                    .min(1)
                    .max(254)
                    .meta({
                      description:
                        "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The device location' })
                .exactOptional(),
              system: z
                .object({
                  client: z
                    .object({
                      accelerometerSensorRange: z
                        .array(z.int().min(-1000).max(1000))
                        .max(5)
                        .meta({
                          description:
                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                        })
                        .exactOptional(),
                      diagnosticscode: z
                        .number()
                        .meta({ description: 'Device diagnostics code.' })
                        .exactOptional(),
                      diskquota: z
                        .number()
                        .min(0)
                        .meta({ description: 'Available disk quota in kilobytes.' })
                        .exactOptional(),
                      firmware: z
                        .string()
                        .min(1)
                        .max(150)
                        .meta({ description: 'Device firmware version information' })
                        .exactOptional(),
                      hasAccelerometerSensor: z
                        .boolean()
                        .meta({
                          description: 'True if a device has a sensor to measure acceleration.',
                        })
                        .exactOptional(),
                      hasAttachSensor: z
                        .boolean()
                        .meta({
                          description:
                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                        })
                        .exactOptional(),
                      hasHumiditySensor: z
                        .boolean()
                        .meta({ description: 'True if a device has a sensor to measure humidity.' })
                        .exactOptional(),
                      hasNoBattery: z
                        .boolean()
                        .meta({ description: 'False if a device has a battery.' })
                        .exactOptional(),
                      hasPressureSensor: z
                        .boolean()
                        .meta({ description: 'True if a device has a sensor to measure pressure.' })
                        .exactOptional(),
                      hasTamperSensor: z
                        .boolean()
                        .meta({
                          description:
                            'True if a device has a sensor to detect if device is disassembled.',
                        })
                        .exactOptional(),
                      hasTemperatureSensor: z
                        .boolean()
                        .meta({
                          description: 'True if a device has a sensor to measure temperature.',
                        })
                        .exactOptional(),
                      homenetwork: z
                        .array(
                          z
                            .object({
                              mcc: z
                                .int()
                                .min(200)
                                .max(999)
                                .meta({ description: 'Mobile Country Code' })
                                .exactOptional(),
                              mnc: z
                                .int()
                                .min(0)
                                .max(999)
                                .meta({ description: 'Mobile Network Code' })
                                .exactOptional(),
                              nid: z
                                .int()
                                .min(0)
                                .max(65535)
                                .meta({ description: 'Network Id, NID' })
                                .exactOptional(),
                              sid: z
                                .int()
                                .min(1)
                                .max(32767)
                                .meta({ description: 'System Id, SID' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                            }),
                        )
                        .max(2)
                        .meta({
                          description:
                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                        })
                        .exactOptional(),
                      manufacturer: z
                        .string()
                        .min(2)
                        .max(50)
                        .meta({ description: 'Manufacturer of the device (hardware)' })
                        .exactOptional(),
                      model: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({ description: 'Model of the device (hardware)' })
                        .exactOptional(),
                      modules: z
                        .array(
                          z
                            .object({
                              firmwareVersion: z
                                .string()
                                .min(3)
                                .max(60)
                                .meta({ description: 'Installed firmware version' })
                                .exactOptional(),
                              manufacturer: z
                                .string()
                                .min(2)
                                .max(50)
                                .meta({ description: 'Manufacturer name' })
                                .exactOptional(),
                              model: z
                                .string()
                                .min(1)
                                .max(50)
                                .meta({ description: 'Model or chip name' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Software information of an updateable chip.' }),
                        )
                        .max(10)
                        .meta({ description: 'Software information of all updateable chips.' })
                        .exactOptional(),
                      name: z
                        .string()
                        .min(3)
                        .max(50)
                        .meta({ description: 'Name of the client software accessing the HERE API' })
                        .exactOptional(),
                      platform: z
                        .string()
                        .min(3)
                        .max(50)
                        .meta({
                          description:
                            'Software platform information of the device, for example operating system name and version.',
                        })
                        .exactOptional(),
                      version: z
                        .string()
                        .min(3)
                        .max(60)
                        .meta({
                          description:
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                        })
                        .exactOptional(),
                    })
                    .meta({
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
                    })
                    .exactOptional(),
                  computed: z
                    .object({
                      lastMovedTimestamp: z
                        .int()
                        .meta({
                          description:
                            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        })
                        .exactOptional(),
                      moving: z
                        .boolean()
                        .meta({
                          description:
                            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        })
                        .exactOptional(),
                      online: z
                        .boolean()
                        .meta({
                          description:
                            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                        })
                        .exactOptional(),
                      outlier: z
                        .object({
                          correctedPosition: z
                            .object({
                              accuracy: z
                                .number()
                                .min(0)
                                .meta({
                                  description:
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                }),
                              lat: z
                                .number()
                                .min(-90)
                                .max(90)
                                .meta({
                                  description:
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                }),
                              lng: z
                                .number()
                                .min(-180)
                                .max(180)
                                .meta({
                                  description:
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                }),
                              timestamp: z
                                .int()
                                .min(2)
                                .max(4102448400000)
                                .meta({
                                  description:
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'HERE Tracking estimate of more correct position.',
                            })
                            .exactOptional(),
                          reason: z
                            .string()
                            .meta({
                              description: 'Reason why position was considered to be an outlier.',
                            }),
                        })
                        .meta({
                          description:
                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Values computed by HERE Tracking based on other data available.',
                    })
                    .exactOptional(),
                  iccid: z
                    .string()
                    .min(18)
                    .max(22)
                    .meta({ description: 'SIM card integrated circuit card identifier (ICCID)' })
                    .exactOptional(),
                  imsi: z
                    .string()
                    .regex(/^[0-9]{1,15}$/)
                    .meta({
                      description: "The IMSI of the device's SIM card.\n",
                      examples: ['123456789012345'],
                    })
                    .exactOptional(),
                  mode: z
                    .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                    .meta({
                      description:
                        "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                    })
                    .exactOptional(),
                  phoneNumber: z
                    .string()
                    .regex(/^\+[1-9]\d{1,14}$/)
                    .meta({
                      description:
                        'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                      examples: ['+491234567890'],
                    })
                    .exactOptional(),
                  reportedSensorData: z
                    .object({
                      accelerationG: z
                        .number()
                        .min(-100)
                        .max(100)
                        .meta({ description: 'A g-force value of acceleration.' })
                        .exactOptional(),
                      batteryIsCharging: z
                        .boolean()
                        .meta({ description: 'True if device battery is charging.' })
                        .exactOptional(),
                      batteryLevel: z
                        .int()
                        .min(0)
                        .max(100)
                        .meta({ description: 'A value of percentage battery level.' })
                        .exactOptional(),
                      deviceIsAttached: z
                        .boolean()
                        .meta({ description: 'True if device is attached to an object.' })
                        .exactOptional(),
                      deviceIsStationary: z
                        .boolean()
                        .meta({ description: "True if device hasn't detected movement." })
                        .exactOptional(),
                      deviceIsTampered: z
                        .boolean()
                        .meta({ description: 'True if device is tampered.' })
                        .exactOptional(),
                      pressureHpa: z
                        .number()
                        .min(300)
                        .max(1500)
                        .meta({ description: 'A value of pressure in hectopascal.' })
                        .exactOptional(),
                      relativeHumidity: z
                        .number()
                        .min(0)
                        .max(100)
                        .meta({ description: 'A value of relative humidity in percent.' })
                        .exactOptional(),
                      temperatureC: z
                        .number()
                        .min(-70)
                        .max(100)
                        .meta({ description: 'A value of temperature in celcius.' })
                        .exactOptional(),
                      tiltDegree: z
                        .number()
                        .meta({ description: 'A value of tilt in degrees.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'The last known device sensor data reported by the device.\n',
                    })
                    .exactOptional(),
                  stateVersion: z
                    .int()
                    .min(0)
                    .meta({
                      description:
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                })
                .exactOptional(),
              timestamp: z
                .int()
                .min(2)
                .max(4102448400000)
                .meta({
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
            })
            .exactOptional(),
        })
        .meta({ description: 'The data that Shadows persists for each device.\n' })
        .exactOptional(),
      externalId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description: 'Virtual device external ID, only present when the device is virtual',
        })
        .exactOptional(),
      statusCode: z.int().exactOptional(),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'responseRetrieveBatch' })

export type ResponseRetrieveBatch = z.infer<typeof ResponseRetrieveBatchSchema>

export const ResponseRuleByJsonSchema = z
  .object({
    rule: z.xor([
      z.strictObject({
        description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
        name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
        threshold: z
          .strictObject({
            durationS: z.int().min(0).max(2147483647).meta({ description: 'Duration in seconds' }),
          })
          .meta({
            description:
              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
          }),
        type: z.literal('utilization').meta({ description: 'The rule type' }),
      }),
      z.strictObject({
        description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
        name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
        threshold: z
          .strictObject({
            durationS: z.int().min(0).max(2147483647).meta({ description: 'Duration in seconds' }),
          })
          .meta({
            description:
              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
          }),
        type: z.literal('detention').meta({ description: 'The rule type' }),
      }),
      z.strictObject({
        description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
        name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
        threshold: z
          .strictObject({
            durationS: z.int().min(0).max(2147483647).meta({ description: 'Duration in seconds' }),
          })
          .meta({
            description:
              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
          }),
        type: z.literal('dwelling').meta({ description: 'The rule type' }),
      }),
      z.strictObject({
        description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
        geofenceId: z.uuid().meta({ description: 'Geofence ID' }),
        name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
        threshold: z.strictObject({
          maxVolume: z
            .int()
            .min(0)
            .meta({ description: 'A maximum volume of stock' })
            .exactOptional(),
          minVolume: z
            .int()
            .min(0)
            .meta({ description: 'A minimum volume of stock' })
            .exactOptional(),
        }),
        type: z.literal('stock').meta({ description: 'The rule type' }),
      }),
      z.strictObject({
        description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
        name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
        type: z.literal('online').meta({ description: 'The rule type' }),
      }),
      z.strictObject({
        description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
        name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
        threshold: z.strictObject({
          after: z
            .int()
            .min(0)
            .max(2147483647)
            .meta({
              description:
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
            })
            .exactOptional(),
          before: z
            .int()
            .min(0)
            .max(2147483647)
            .meta({
              description:
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
            })
            .exactOptional(),
        }),
        type: z.literal('shipmentSchedule').meta({ description: 'The rule type' }),
      }),
    ]),
    ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
  })
  .meta({ ref: 'responseRuleByJson' })

export type ResponseRuleByJson = z.infer<typeof ResponseRuleByJsonSchema>

export const ResponseRulesByJsonSchema = z
  .strictObject({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' }),
    items: z.array(
      z.object({
        rule: z.xor([
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
            threshold: z
              .strictObject({
                durationS: z
                  .int()
                  .min(0)
                  .max(2147483647)
                  .meta({ description: 'Duration in seconds' }),
              })
              .meta({
                description:
                  'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
              }),
            type: z.literal('utilization').meta({ description: 'The rule type' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
            threshold: z
              .strictObject({
                durationS: z
                  .int()
                  .min(0)
                  .max(2147483647)
                  .meta({ description: 'Duration in seconds' }),
              })
              .meta({
                description:
                  'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
              }),
            type: z.literal('detention').meta({ description: 'The rule type' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
            threshold: z
              .strictObject({
                durationS: z
                  .int()
                  .min(0)
                  .max(2147483647)
                  .meta({ description: 'Duration in seconds' }),
              })
              .meta({
                description:
                  'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
              }),
            type: z.literal('dwelling').meta({ description: 'The rule type' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Rule description' })
              .exactOptional(),
            geofenceId: z.uuid().meta({ description: 'Geofence ID' }),
            name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
            threshold: z.strictObject({
              maxVolume: z
                .int()
                .min(0)
                .meta({ description: 'A maximum volume of stock' })
                .exactOptional(),
              minVolume: z
                .int()
                .min(0)
                .meta({ description: 'A minimum volume of stock' })
                .exactOptional(),
            }),
            type: z.literal('stock').meta({ description: 'The rule type' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
            type: z.literal('online').meta({ description: 'The rule type' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
            threshold: z.strictObject({
              after: z
                .int()
                .min(0)
                .max(2147483647)
                .meta({
                  description:
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                })
                .exactOptional(),
              before: z
                .int()
                .min(0)
                .max(2147483647)
                .meta({
                  description:
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                })
                .exactOptional(),
            }),
            type: z.literal('shipmentSchedule').meta({ description: 'The rule type' }),
          }),
        ]),
        ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
      }),
    ),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' }),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
  })
  .meta({ ref: 'responseRulesByJson' })

export type ResponseRulesByJson = z.infer<typeof ResponseRulesByJsonSchema>

export const ResponseSegmentBodySchema = z
  .strictObject({
    calculatedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Calculated  ETA for the segment' })
      .exactOptional(),
    calculatedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Calculated ETD for the segment' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when this segment created' })
      .exactOptional(),
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the segment' })
      .exactOptional(),
    destination: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Destination location of this segment' })
      .exactOptional(),
    endedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when this segment ended' })
      .exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
    origin: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Origin location of this segment' })
      .exactOptional(),
    providedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User provided ETA for the segment' })
      .exactOptional(),
    providedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User provided ETD for the segment' })
      .exactOptional(),
    segmentId: z
      .string()
      .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Segment ID' })
      .exactOptional(),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when this segment started' })
      .exactOptional(),
    status: z
      .enum(['pending', 'ongoing', 'completed', 'cancelled'])
      .meta({ description: 'Status of the segment' })
      .exactOptional(),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      })
      .exactOptional(),
    transportMode: z
      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
      .meta({ description: 'Transport mode of the segment' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'responseSegmentBody' })

export type ResponseSegmentBody = z.infer<typeof ResponseSegmentBodySchema>

export const ResponseSegmentPlanBodySchema = z
  .strictObject({
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the segment' })
      .exactOptional(),
    destination: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Destination location of this segment' })
      .exactOptional(),
    durationS: z.int().min(0).meta({ description: 'Segment duration in seconds.' }).exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
    origin: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Origin location of this segment' })
      .exactOptional(),
    segmentPlanId: z
      .string()
      .regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Segment plan ID' })
      .exactOptional(),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      })
      .exactOptional(),
    transportMode: z
      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
      .meta({ description: 'Transport mode of the segment' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'responseSegmentPlanBody' })

export type ResponseSegmentPlanBody = z.infer<typeof ResponseSegmentPlanBodySchema>

export const ResponseSegmentsWithShipmentIdSchema = z
  .object({
    count: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Number of items returned in the response' })
      .exactOptional(),
    items: z
      .array(
        z
          .object({
            calculatedEta: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Calculated  ETA for the segment' })
              .exactOptional(),
            calculatedEtd: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Calculated ETD for the segment' })
              .exactOptional(),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp indicating when this segment created' })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Description of the segment' })
              .exactOptional(),
            destination: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Destination location of this segment' })
              .exactOptional(),
            endedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp indicating when this segment ended' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
            origin: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Origin location of this segment' })
              .exactOptional(),
            providedEta: z.iso
              .datetime({ offset: true })
              .meta({ description: 'User provided ETA for the segment' })
              .exactOptional(),
            providedEtd: z.iso
              .datetime({ offset: true })
              .meta({ description: 'User provided ETD for the segment' })
              .exactOptional(),
            segmentId: z
              .string()
              .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Segment ID' })
              .exactOptional(),
            shipmentId: z
              .string()
              .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Shipment ID' })
              .exactOptional(),
            startedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp indicating when this segment started' })
              .exactOptional(),
            status: z
              .enum(['pending', 'ongoing', 'completed', 'cancelled'])
              .meta({ description: 'Status of the segment' })
              .exactOptional(),
            trackingId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              })
              .exactOptional(),
            transportMode: z
              .enum(['car', 'truck', 'sea', 'air', 'undefined'])
              .meta({ description: 'Transport mode of the segment' })
              .exactOptional(),
          })
          .meta({ description: 'Segment details with shipmentId' }),
      )
      .exactOptional(),
    limit: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of items as specified in request' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to fetch the next page (if exists)' })
      .exactOptional(),
  })
  .meta({ ref: 'responseSegmentsWithShipmentId' })

export type ResponseSegmentsWithShipmentId = z.infer<typeof ResponseSegmentsWithShipmentIdSchema>

export const ResponseSensorRuleByJsonSchema = z
  .object({
    description: z.string().exactOptional(),
    id: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
    name: z.string().exactOptional(),
    range: z
      .object({
        begin: z.number().meta({ description: 'The lower threshold value.' }),
        end: z.number().meta({ description: 'The upper threshold value.' }),
      })
      .exactOptional(),
    threshold: z
      .object({ value: z.number().meta({ description: 'Threshold value' }) })
      .exactOptional(),
    type: z
      .enum(['attach', 'battery', 'humidity', 'pressure', 'tamper', 'temperature', 'acceleration'])
      .meta({ description: 'The sensor type.' }),
  })
  .meta({ description: 'Response body contains a single sensor rule object' })
  .meta({ ref: 'responseSensorRuleByJson' })

export type ResponseSensorRuleByJson = z.infer<typeof ResponseSensorRuleByJsonSchema>

export const ResponseSensorRulesByJsonSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z
        .array(
          z
            .object({
              description: z.string().exactOptional(),
              id: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
              name: z.string().exactOptional(),
              range: z
                .object({
                  begin: z.number().meta({ description: 'The lower threshold value.' }),
                  end: z.number().meta({ description: 'The upper threshold value.' }),
                })
                .exactOptional(),
              threshold: z
                .object({ value: z.number().meta({ description: 'Threshold value' }) })
                .exactOptional(),
              type: z
                .enum([
                  'attach',
                  'battery',
                  'humidity',
                  'pressure',
                  'tamper',
                  'temperature',
                  'acceleration',
                ])
                .meta({ description: 'The sensor type.' }),
            })
            .meta({ description: 'Response body contains a single sensor rule object' }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
  })
  .meta({ ref: 'responseSensorRulesByJson' })

export type ResponseSensorRulesByJson = z.infer<typeof ResponseSensorRulesByJsonSchema>

export const ResponseShipmentBodySchema = z
  .strictObject({
    autoStart: z
      .boolean()
      .meta({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      }),
    calculatedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Calculated  ETA for the shipment' })
      .exactOptional(),
    calculatedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Calculated ETD for the shipment' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when the shipment has been created' })
      .exactOptional(),
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the shipment' })
      .exactOptional(),
    endedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when the shipment ended' })
      .exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
    providedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User provided ETA for the shipment' })
      .exactOptional(),
    providedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User provided ETD for the shipment' })
      .exactOptional(),
    ruleIds: z
      .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
      .max(10)
      .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
      .exactOptional(),
    segments: z
      .array(
        z
          .strictObject({
            calculatedEta: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Calculated  ETA for the segment' })
              .exactOptional(),
            calculatedEtd: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Calculated ETD for the segment' })
              .exactOptional(),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp indicating when this segment created' })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Description of the segment' })
              .exactOptional(),
            destination: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Destination location of this segment' })
              .exactOptional(),
            endedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp indicating when this segment ended' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
            origin: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Origin location of this segment' })
              .exactOptional(),
            providedEta: z.iso
              .datetime({ offset: true })
              .meta({ description: 'User provided ETA for the segment' })
              .exactOptional(),
            providedEtd: z.iso
              .datetime({ offset: true })
              .meta({ description: 'User provided ETD for the segment' })
              .exactOptional(),
            segmentId: z
              .string()
              .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Segment ID' })
              .exactOptional(),
            startedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp indicating when this segment started' })
              .exactOptional(),
            status: z
              .enum(['pending', 'ongoing', 'completed', 'cancelled'])
              .meta({ description: 'Status of the segment' })
              .exactOptional(),
            trackingId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              })
              .exactOptional(),
            transportMode: z
              .enum(['car', 'truck', 'sea', 'air', 'undefined'])
              .meta({ description: 'Transport mode of the segment' })
              .exactOptional(),
          })
          .meta({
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
          }),
      )
      .meta({ description: 'Array containing the segment details' }),
    shipmentId: z
      .string()
      .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment ID' }),
    shipmentPlanId: z
      .string()
      .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: "A shipment plan's id that the shipment was generated from." })
      .exactOptional(),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when the shipment started' })
      .exactOptional(),
    status: z
      .enum(['pending', 'ongoing', 'completed', 'cancelled'])
      .meta({ description: 'Status of the shipment' }),
    subShipment: z
      .boolean()
      .meta({ description: 'Flag telling if shipment is a subShipment.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'responseShipmentBody' })

export type ResponseShipmentBody = z.infer<typeof ResponseShipmentBodySchema>

export const ResponseShipmentPlanSchema = z
  .strictObject({
    autoStart: z
      .boolean()
      .default(true)
      .meta({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when the shipment plan has been created' })
      .exactOptional(),
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the shipment' })
      .exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
    ruleIds: z
      .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
      .max(10)
      .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
      .exactOptional(),
    segments: z
      .array(
        z
          .strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Description of the segment' })
              .exactOptional(),
            destination: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Destination location of this segment' })
              .exactOptional(),
            durationS: z
              .int()
              .min(0)
              .meta({ description: 'Segment duration in seconds.' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
            origin: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Origin location of this segment' })
              .exactOptional(),
            segmentPlanId: z
              .string()
              .regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Segment plan ID' })
              .exactOptional(),
            trackingId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              })
              .exactOptional(),
            transportMode: z
              .enum(['car', 'truck', 'sea', 'air', 'undefined'])
              .meta({ description: 'Transport mode of the segment' })
              .exactOptional(),
          })
          .meta({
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
          }),
      )
      .min(1)
      .max(20)
      .meta({
        description: 'Array of objects each defining the origin and destination of the segment',
      }),
    shipmentPlanId: z
      .string()
      .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment plan ID' }),
    subShipment: z
      .boolean()
      .default(false)
      .meta({ description: 'Flag telling if shipment is a subShipment.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'responseShipmentPlan' })

export type ResponseShipmentPlan = z.infer<typeof ResponseShipmentPlanSchema>

export const ResponseShipmentsAssociatedWithRuleSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z
        .array(
          z
            .string()
            .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Shipment ID' }),
        )
        .meta({ description: 'Array of shipment IDs' })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Response body contains an array of shipment IDs, count indicating the number of returned devices,\nand pageToken if available. If no shipments are found, an object with empty data array is returned.\n',
  })
  .meta({ ref: 'responseShipmentsAssociatedWithRule' })

export type ResponseShipmentsAssociatedWithRule = z.infer<
  typeof ResponseShipmentsAssociatedWithRuleSchema
>

export const ResponseTelemetrySchema = z
  .object({
    payload: z
      .object({})
      .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
      .exactOptional(),
    system: z
      .object({
        detectOutliers: z
          .boolean()
          .meta({ description: 'A boolean value that sets outlier detection on or off' })
          .exactOptional(),
        disableTracking: z
          .object({
            periods: z
              .array(
                z.object({
                  begin: z
                    .int()
                    .min(2)
                    .max(4102448400000)
                    .meta({
                      description:
                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                    })
                    .exactOptional(),
                  end: z
                    .int()
                    .min(2)
                    .max(4102448400000)
                    .meta({
                      description:
                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                    })
                    .exactOptional(),
                }),
              )
              .min(0)
              .max(1)
              .meta({
                description:
                  'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
              })
              .exactOptional(),
            position: z
              .xor([
                z
                  .literal('all')
                  .meta({
                    description:
                      'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                  }),
                z
                  .array(
                    z
                      .enum([
                        'bt',
                        'country',
                        'gsm',
                        'wcdma',
                        'tdscdma',
                        'lte',
                        'cdma',
                        'wlan',
                        'gps',
                      ])
                      .meta({
                        description:
                          'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                      }),
                  )
                  .min(1),
                z
                  .literal('')
                  .meta({
                    description:
                      'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                  }),
              ])
              .meta({ description: 'Define position methods to be disabled' })
              .exactOptional(),
            sensors: z
              .xor([
                z
                  .literal('all')
                  .meta({
                    description:
                      'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                  }),
                z
                  .array(
                    z
                      .enum([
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
                      ])
                      .meta({
                        description:
                          'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                      }),
                  )
                  .min(1),
                z
                  .literal('')
                  .meta({
                    description:
                      'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                  }),
              ])
              .meta({ description: 'Define sensors to be disabled' })
              .exactOptional(),
          })
          .meta({
            description:
              'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
          })
          .exactOptional(),
        lastModifiedGeofenceTimestamp: z
          .int()
          .min(0)
          .max(4102448400000)
          .meta({
            description:
              "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
          }),
        rate: z
          .object({
            distanceM: z
              .number()
              .min(0)
              .meta({
                description:
                  'Send an update if the device has moved farther than the specified distance in meters',
              })
              .exactOptional(),
            sampleMs: z
              .number()
              .min(0)
              .meta({ description: 'The rate at which to sample signals in milliseconds' })
              .exactOptional(),
            sendMs: z
              .number()
              .min(0)
              .meta({ description: 'The rate at which to send sample results in milliseconds' })
              .exactOptional(),
          })
          .meta({
            description:
              'This can be used to specify the rates at which the device performs certain tasks.',
          })
          .exactOptional(),
        sensorAlarmConfig: z
          .object({
            alertAccelerationGMax: z
              .number()
              .meta({ description: 'An upper threshold value for acceleration in g-forces.' })
              .exactOptional(),
            alertAccelerationGMin: z
              .number()
              .meta({ description: 'A lower threshold value for acceleration in g-forces.' })
              .exactOptional(),
            alertBatteryLevelPMax: z
              .number()
              .meta({ description: 'An upper threshold value for battery level percentage.' })
              .exactOptional(),
            alertBatteryLevelPMin: z
              .number()
              .meta({ description: 'A lower threshold value for battery level percentage.' })
              .exactOptional(),
            alertPressureHpaMax: z
              .number()
              .meta({ description: 'An upper threshold value for pressure in hectopascals.' })
              .exactOptional(),
            alertPressureHpaMin: z
              .number()
              .meta({ description: 'A lower threshold value for pressure in hectopascals.' })
              .exactOptional(),
            alertRelativeHumidityMax: z
              .number()
              .meta({ description: 'An upper threshold value for relative humidity percentage.' })
              .exactOptional(),
            alertRelativeHumidityMin: z
              .number()
              .meta({ description: 'A lower threshold value for relative humidity percentage.' })
              .exactOptional(),
            alertTemperatureCMax: z
              .number()
              .meta({ description: 'An upper threshold value for temperature in degrees Celsius.' })
              .exactOptional(),
            alertTemperatureCMin: z
              .number()
              .meta({ description: 'A lower threshold value for temperature in degrees Celsius.' })
              .exactOptional(),
            alertTiltDegreeMax: z
              .number()
              .meta({ description: 'An upper threshold value for tilt in degrees.' })
              .exactOptional(),
            alertTiltDegreeMin: z
              .number()
              .meta({ description: 'A lower threshold value for tilt in degrees.' })
              .exactOptional(),
            isAttachAlertEnabled: z
              .boolean()
              .default(false)
              .meta({ description: 'True if attach sensor alert in device is enabled.' })
              .exactOptional(),
            isTamperAlertEnabled: z
              .boolean()
              .default(false)
              .meta({ description: 'True if tamper sensor alert in device is enabled.' })
              .exactOptional(),
          })
          .meta({ description: 'The device sensors alarm configuration.\n' })
          .exactOptional(),
        sensorLoggingConfigurations: z
          .array(
            z.strictObject({
              samplingFrequency: z
                .number()
                .min(1)
                .meta({
                  description:
                    'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                })
                .exactOptional(),
              type: z
                .enum(['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'])
                .meta({ description: 'Type of single sensor logging configuration' }),
            }),
          )
          .min(0)
          .max(5)
          .meta({ description: 'An array of objects that holds sensor logging configurations' })
          .exactOptional(),
        sensorLoggingEnabled: z
          .boolean()
          .meta({ description: 'Flag that sets sensor logging on or off' })
          .exactOptional(),
        stateVersion: z
          .int()
          .min(0)
          .meta({
            description:
              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
          }),
        syncGeofences: z
          .boolean()
          .meta({ description: 'A boolean value that sets efficient geofencing on or off' })
          .exactOptional(),
        wlanConfigurations: z
          .array(
            z.strictObject({
              password: z
                .string()
                .min(8)
                .max(63)
                .meta({
                  description:
                    "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                })
                .exactOptional(),
              securityMode: z
                .enum(['none', 'wpa2psk'])
                .meta({ description: 'Selected security mode' }),
              ssid: z
                .string()
                .min(1)
                .max(32)
                .meta({
                  description:
                    'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                }),
              ssidIsHidden: z
                .boolean()
                .meta({ description: 'Flag that informs if SSID is hidden' })
                .exactOptional(),
            }),
          )
          .min(0)
          .max(10)
          .meta({ description: 'An array of objects that holds wlan configurations' })
          .exactOptional(),
        wlanConnectivityEnabled: z
          .boolean()
          .meta({ description: 'A boolean value that sets wlan connectivity on or off' })
          .exactOptional(),
      })
      .meta({ description: 'Contains device configuration settings.\n' })
      .exactOptional(),
    timestamp: z
      .int()
      .min(2)
      .max(4102448400000)
      .meta({
        description:
          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'The desired shadow of the device.\n' })
  .meta({ ref: 'responseTelemetry' })

export type ResponseTelemetry = z.infer<typeof ResponseTelemetrySchema>

export const ResponseTokenSchema = z
  .object({ accessToken: z.string().exactOptional(), expiresIn: z.int().exactOptional() })
  .meta({
    examples: [
      {
        accessToken:
          'h1.ySDEpBjW2fXM0Nk1IyBohA.6YOv1MfQUd1K7MCg9elZrrVTT5fKfqYECYUrD7Y77d-p9KqIZrVfjpIrkMqVC9MmfUILOm7xk7VuhCH59o0oLJCl6M8Q8cGHTKVrPcpqiEzUQKs7pSZXxVbIui0O5caUgJ3GHrS1X4aZQuB1KSsngvWMcIz0M0a4g4x8bICUHNRbISbQOWNTc7CcxRIJegIlj24dUawrhtnuQh50JUUY2pHYpSh_t8R0AVkm8JO-WEtWW3SZiLa30IR0gz2121vlRjdNolnJYsuJzHoaEKEkrMj9ffybtcBVWo9dkY1qmDQ-DRg_loVenJK45kjHJijkQ902r_vhH8jtoXTrZ1RBFHuZtwLW8xXBw70BCWPu4OYGgthjaq61mpE8iP1s7MG7gbAiW_S249aaoWMUxQN6djw8cNoTP6YPM-ivSieRMxwPl56mhRQ5GRjQa8AYkuOvoCFg-LCMIxTYhrDZM4HFWQ.duHFPjvWUQbdArCL5CU7bTowK5fD07ro83r6CRWjuB_1TK2VyO1lvfNFZIZePWLyTlN0y9uqD7Uro6t87h_a0zfpeU8_529KrB9vgpcBARF5LGBo8Rh7y2islYxCGJ2pAxHADtxkfiZ8TCoEatg0F3jkeggOl8YUFkeaI2g7WtnhZwrXBwW9QizQH3EM_Djnu66-kv_aM-uddpzZJJ7CmrJiwhucaEJeYRDSpuzzZWT6_NwBg6_xLjyseCv5AGs8EmsuStCFP0Ey7UDIqo9V2RA9uDP64Q0mvEw3EUTHmJGHF_8E2s4iIpjKJCvUGsGYAy8XrjeW10EBAMkfrn6cwA',
        expiresIn: 86399,
      },
    ],
  })
  .meta({ ref: 'responseToken' })

export type ResponseToken = z.infer<typeof ResponseTokenSchema>

export const ResponseTokenExchangeSchema = z
  .object({
    accessToken: z.string().meta({ description: 'Project-scoped access token.' }).exactOptional(),
    expiresIn: z
      .int()
      .meta({
        description:
          'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
      })
      .exactOptional(),
    issuedTokenType: z
      .string()
      .meta({
        description:
          'The type of token issued when grantType is "urn:ietf:params:oauth:grant-type:token-exchange".',
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
      })
      .exactOptional(),
    tokenType: z.string().meta({ description: "The token type is 'Bearer'." }).exactOptional(),
  })
  .meta({
    examples: [
      {
        accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
        expiresIn: 86400,
        issuedTokenType: 'urn:ietf:params:oauth:token-type:access_token',
        scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
        tokenType: 'Bearer',
      },
    ],
  })
  .meta({ ref: 'responseTokenExchange' })

export type ResponseTokenExchange = z.infer<typeof ResponseTokenExchangeSchema>

export const ResponseTracesSchema = z
  .intersection(
    z.intersection(
      z.object({
        count: z
          .int()
          .min(0)
          .max(1000)
          .default(1000)
          .meta({ description: 'The number of items in the response.' })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description: 'A token that can be used to retrieve the next page of the response.',
          })
          .exactOptional(),
      }),
      z.object({}),
    ),
    z.object({
      data: z
        .array(
          z
            .object({
              payload: z
                .object({})
                .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
                .exactOptional(),
              position: z
                .object({
                  accuracy: z
                    .number()
                    .min(0)
                    .meta({
                      description:
                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                    }),
                  alt: z
                    .number()
                    .meta({
                      description:
                        'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                    })
                    .exactOptional(),
                  altaccuracy: z
                    .number()
                    .min(0)
                    .meta({
                      description:
                        "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                    })
                    .exactOptional(),
                  confidence: z
                    .int()
                    .min(50)
                    .max(95)
                    .meta({
                      description:
                        'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                    })
                    .exactOptional(),
                  floor: z
                    .object({
                      id: z.string().meta({ description: 'The building id' }),
                      level: z
                        .number()
                        .min(-999)
                        .max(999)
                        .meta({ description: 'The floor in the building in integer format' }),
                      name: z.string().meta({ description: 'The building name' }),
                    })
                    .meta({ description: 'The building where the measurements were taken' })
                    .exactOptional(),
                  heading: z
                    .int()
                    .min(0)
                    .max(359)
                    .meta({
                      description:
                        'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                    })
                    .exactOptional(),
                  lat: z
                    .number()
                    .min(-90)
                    .max(90)
                    .meta({
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                  lng: z
                    .number()
                    .min(-180)
                    .max(180)
                    .meta({
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                  satellitecount: z
                    .int()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                    })
                    .exactOptional(),
                  speed: z
                    .int()
                    .min(0)
                    .meta({
                      description:
                        'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                    })
                    .exactOptional(),
                  timestamp: z
                    .int()
                    .min(2)
                    .max(4102448400000)
                    .meta({ description: 'Timestamp of the position' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                    })
                    .exactOptional(),
                  wlancount: z
                    .int()
                    .min(1)
                    .max(254)
                    .meta({
                      description:
                        "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The device location' })
                .exactOptional(),
              serverTimestamp: z
                .int()
                .min(2)
                .max(4102448400000)
                .meta({
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThis describes when the measurements were processed by the backend.\n',
                })
                .exactOptional(),
              system: z
                .object({
                  client: z
                    .object({
                      accelerometerSensorRange: z
                        .array(z.int().min(-1000).max(1000))
                        .max(5)
                        .meta({
                          description:
                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                        })
                        .exactOptional(),
                      diagnosticscode: z
                        .number()
                        .meta({ description: 'Device diagnostics code.' })
                        .exactOptional(),
                      diskquota: z
                        .number()
                        .min(0)
                        .meta({ description: 'Available disk quota in kilobytes.' })
                        .exactOptional(),
                      firmware: z
                        .string()
                        .min(1)
                        .max(150)
                        .meta({ description: 'Device firmware version information' })
                        .exactOptional(),
                      hasAccelerometerSensor: z
                        .boolean()
                        .meta({
                          description: 'True if a device has a sensor to measure acceleration.',
                        })
                        .exactOptional(),
                      hasAttachSensor: z
                        .boolean()
                        .meta({
                          description:
                            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                        })
                        .exactOptional(),
                      hasHumiditySensor: z
                        .boolean()
                        .meta({ description: 'True if a device has a sensor to measure humidity.' })
                        .exactOptional(),
                      hasNoBattery: z
                        .boolean()
                        .meta({ description: 'False if a device has a battery.' })
                        .exactOptional(),
                      hasPressureSensor: z
                        .boolean()
                        .meta({ description: 'True if a device has a sensor to measure pressure.' })
                        .exactOptional(),
                      hasTamperSensor: z
                        .boolean()
                        .meta({
                          description:
                            'True if a device has a sensor to detect if device is disassembled.',
                        })
                        .exactOptional(),
                      hasTemperatureSensor: z
                        .boolean()
                        .meta({
                          description: 'True if a device has a sensor to measure temperature.',
                        })
                        .exactOptional(),
                      homenetwork: z
                        .array(
                          z
                            .object({
                              mcc: z
                                .int()
                                .min(200)
                                .max(999)
                                .meta({ description: 'Mobile Country Code' })
                                .exactOptional(),
                              mnc: z
                                .int()
                                .min(0)
                                .max(999)
                                .meta({ description: 'Mobile Network Code' })
                                .exactOptional(),
                              nid: z
                                .int()
                                .min(0)
                                .max(65535)
                                .meta({ description: 'Network Id, NID' })
                                .exactOptional(),
                              sid: z
                                .int()
                                .min(1)
                                .max(32767)
                                .meta({ description: 'System Id, SID' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                            }),
                        )
                        .max(2)
                        .meta({
                          description:
                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                        })
                        .exactOptional(),
                      manufacturer: z
                        .string()
                        .min(2)
                        .max(50)
                        .meta({ description: 'Manufacturer of the device (hardware)' })
                        .exactOptional(),
                      model: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({ description: 'Model of the device (hardware)' })
                        .exactOptional(),
                      modules: z
                        .array(
                          z
                            .object({
                              firmwareVersion: z
                                .string()
                                .min(3)
                                .max(60)
                                .meta({ description: 'Installed firmware version' })
                                .exactOptional(),
                              manufacturer: z
                                .string()
                                .min(2)
                                .max(50)
                                .meta({ description: 'Manufacturer name' })
                                .exactOptional(),
                              model: z
                                .string()
                                .min(1)
                                .max(50)
                                .meta({ description: 'Model or chip name' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Software information of an updateable chip.' }),
                        )
                        .max(10)
                        .meta({ description: 'Software information of all updateable chips.' })
                        .exactOptional(),
                      name: z
                        .string()
                        .min(3)
                        .max(50)
                        .meta({ description: 'Name of the client software accessing the HERE API' })
                        .exactOptional(),
                      platform: z
                        .string()
                        .min(3)
                        .max(50)
                        .meta({
                          description:
                            'Software platform information of the device, for example operating system name and version.',
                        })
                        .exactOptional(),
                      version: z
                        .string()
                        .min(3)
                        .max(60)
                        .meta({
                          description:
                            'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                        })
                        .exactOptional(),
                    })
                    .meta({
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
                    })
                    .exactOptional(),
                  computed: z
                    .object({
                      moving: z
                        .boolean()
                        .meta({
                          description:
                            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                        })
                        .exactOptional(),
                      outlier: z
                        .object({
                          correctedPosition: z
                            .object({
                              accuracy: z
                                .number()
                                .min(0)
                                .meta({
                                  description:
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                }),
                              lat: z
                                .number()
                                .min(-90)
                                .max(90)
                                .meta({
                                  description:
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                }),
                              lng: z
                                .number()
                                .min(-180)
                                .max(180)
                                .meta({
                                  description:
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                }),
                              timestamp: z
                                .int()
                                .min(2)
                                .max(4102448400000)
                                .meta({
                                  description:
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'HERE Tracking estimate of more correct position.',
                            })
                            .exactOptional(),
                          reason: z
                            .string()
                            .meta({
                              description: 'Reason why position was considered to be an outlier.',
                            }),
                        })
                        .meta({
                          description:
                            'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Values computed by HERE Tracking based on other data available.',
                    })
                    .exactOptional(),
                  iccid: z
                    .string()
                    .min(18)
                    .max(22)
                    .meta({ description: 'SIM card integrated circuit card identifier (ICCID)' })
                    .exactOptional(),
                  imsi: z
                    .string()
                    .regex(/^[0-9]{1,15}$/)
                    .meta({
                      description: "The IMSI of the device's SIM card.\n",
                      examples: ['123456789012345'],
                    })
                    .exactOptional(),
                  mode: z
                    .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                    .meta({
                      description:
                        "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                    })
                    .exactOptional(),
                  phoneNumber: z
                    .string()
                    .regex(/^\+[1-9]\d{1,14}$/)
                    .meta({
                      description:
                        'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                      examples: ['+491234567890'],
                    })
                    .exactOptional(),
                  reportedSensorData: z
                    .object({
                      accelerationG: z
                        .number()
                        .min(-100)
                        .max(100)
                        .meta({ description: 'A g-force value of acceleration.' })
                        .exactOptional(),
                      batteryIsCharging: z
                        .boolean()
                        .meta({ description: 'True if device battery is charging.' })
                        .exactOptional(),
                      batteryLevel: z
                        .int()
                        .min(0)
                        .max(100)
                        .meta({ description: 'A value of percentage battery level.' })
                        .exactOptional(),
                      deviceIsAttached: z
                        .boolean()
                        .meta({ description: 'True if device is attached to an object.' })
                        .exactOptional(),
                      deviceIsStationary: z
                        .boolean()
                        .meta({ description: "True if device hasn't detected movement." })
                        .exactOptional(),
                      deviceIsTampered: z
                        .boolean()
                        .meta({ description: 'True if device is tampered.' })
                        .exactOptional(),
                      pressureHpa: z
                        .number()
                        .min(300)
                        .max(1500)
                        .meta({ description: 'A value of pressure in hectopascal.' })
                        .exactOptional(),
                      relativeHumidity: z
                        .number()
                        .min(0)
                        .max(100)
                        .meta({ description: 'A value of relative humidity in percent.' })
                        .exactOptional(),
                      temperatureC: z
                        .number()
                        .min(-70)
                        .max(100)
                        .meta({ description: 'A value of temperature in celcius.' })
                        .exactOptional(),
                      tiltDegree: z
                        .number()
                        .meta({ description: 'A value of tilt in degrees.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'The last known device sensor data reported by the device.\n',
                    })
                    .exactOptional(),
                  stateVersion: z
                    .int()
                    .min(0)
                    .meta({
                      description:
                        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                })
                .exactOptional(),
              timestamp: z
                .int()
                .min(2)
                .max(4102448400000)
                .meta({
                  description:
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                })
                .exactOptional(),
              trackingDisabled: z
                .array(
                  z.enum([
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
                )
                .meta({
                  description:
                    'Array containing the properties that were removed from the original device data as per disableTracking property in the device shadow. `position` refers to all positioning data and `sensors` to all reported sensor data.\n',
                })
                .exactOptional(),
            })
            .meta({ description: 'A trace sample reported by the device.' }),
        )
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'responseTraces' })

export type ResponseTraces = z.infer<typeof ResponseTracesSchema>

export const ResponseTrackingIdSchema = z
  .strictObject({
    appId: z
      .string()
      .min(8)
      .meta({
        description: 'Virtual device application ID, only present when the device is virtual',
      })
      .exactOptional(),
    externalId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Virtual device external ID, only present when the device is virtual' })
      .exactOptional(),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      }),
  })
  .meta({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] })
  .meta({ ref: 'responseTrackingId' })

export type ResponseTrackingId = z.infer<typeof ResponseTrackingIdSchema>

export const ResponseTransitionsSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .default(100)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z
        .array(
          z
            .strictObject({
              geofence: z
                .xor([
                  z.object({
                    definition: z
                      .object({
                        center: z
                          .object({
                            lat: z
                              .number()
                              .min(-90)
                              .max(90)
                              .meta({
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                            lng: z
                              .number()
                              .min(-180)
                              .max(180)
                              .meta({
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                          })
                          .meta({
                            description: 'The coordinates of the center point of the circle.',
                          }),
                        floor: z
                          .object({
                            id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                            level: z
                              .number()
                              .min(-999)
                              .max(999)
                              .meta({ description: 'The floor of the geofence in integer format' })
                              .exactOptional(),
                            name: z
                              .string()
                              .min(1)
                              .max(255)
                              .meta({ description: 'The building name' }),
                          })
                          .meta({ description: 'The building associated with the geofence' })
                          .exactOptional(),
                        radius: z
                          .number()
                          .min(0)
                          .meta({ description: 'The radius of the circle in meters.' }),
                      })
                      .meta({
                        description: 'An object that defines the area of a circular geofence',
                      }),
                    description: z
                      .string()
                      .max(1000)
                      .meta({
                        description:
                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .max(50)
                      .meta({ description: 'A human-readable name of the geofence.' })
                      .exactOptional(),
                    type: z.literal('circle').meta({ description: 'The geofence type.' }),
                  }),
                  z.object({
                    definition: z
                      .object({
                        floor: z
                          .object({
                            id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                            level: z
                              .number()
                              .min(-999)
                              .max(999)
                              .meta({ description: 'The floor of the geofence in integer format' })
                              .exactOptional(),
                            name: z
                              .string()
                              .min(1)
                              .max(255)
                              .meta({ description: 'The building name' }),
                          })
                          .meta({ description: 'The building associated with the geofence' })
                          .exactOptional(),
                        points: z
                          .array(
                            z.object({
                              lat: z
                                .number()
                                .min(-90)
                                .max(90)
                                .meta({
                                  description:
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                }),
                              lng: z
                                .number()
                                .min(-180)
                                .max(180)
                                .meta({
                                  description:
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                }),
                            }),
                          )
                          .min(3)
                          .max(10)
                          .meta({
                            description:
                              'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                          }),
                      })
                      .meta({
                        description: 'An object that defines the area of a polygonal geofence.',
                      }),
                    description: z
                      .string()
                      .max(1000)
                      .meta({
                        description:
                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .max(50)
                      .meta({ description: 'A human-readable name of the geofence.' })
                      .exactOptional(),
                    type: z.literal('polygon').meta({ description: 'The geofence type.' }),
                  }),
                  z.object({
                    definition: z
                      .object({
                        floor: z
                          .object({
                            id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                            level: z
                              .number()
                              .min(-999)
                              .max(999)
                              .meta({ description: 'The floor of the geofence in integer format' })
                              .exactOptional(),
                            name: z
                              .string()
                              .min(1)
                              .max(255)
                              .meta({ description: 'The building name' }),
                          })
                          .meta({ description: 'The building associated with the geofence' })
                          .exactOptional(),
                        location: z
                          .object({
                            address: z
                              .string()
                              .min(1)
                              .max(255)
                              .meta({ description: 'Address' })
                              .exactOptional(),
                            country: z
                              .string()
                              .min(1)
                              .max(255)
                              .meta({ description: 'Country' })
                              .exactOptional(),
                            position: z
                              .object({
                                lat: z
                                  .number()
                                  .min(-90)
                                  .max(90)
                                  .meta({
                                    description:
                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  }),
                                lng: z
                                  .number()
                                  .min(-180)
                                  .max(180)
                                  .meta({
                                    description:
                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  }),
                              })
                              .meta({ description: 'Coordinates for visualization purposes' })
                              .exactOptional(),
                            room: z
                              .string()
                              .min(1)
                              .max(100)
                              .meta({ description: 'The room ID' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Details of the geofence location' })
                          .exactOptional(),
                      })
                      .meta({ description: 'An object that defines the area of a POI geofence.' })
                      .exactOptional(),
                    description: z
                      .string()
                      .max(1000)
                      .meta({
                        description:
                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .max(50)
                      .meta({ description: 'A human-readable name of the geofence.' })
                      .exactOptional(),
                    type: z.literal('poi').meta({ description: 'The geofence type.' }),
                  }),
                ])
                .exactOptional(),
              geofenceId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
              inOut: z.enum(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE']),
              notificationStatus: z.enum(['SENT', 'NOT_SENT']),
              timestamp: z
                .int()
                .min(2)
                .max(4102448400000)
                .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
              trackingId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                }),
            })
            .meta({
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
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'responseTransitions' })

export type ResponseTransitions = z.infer<typeof ResponseTransitionsSchema>

export const ResponseUpdateRuleSchema = z
  .intersection(
    z.object({
      message: z
        .string()
        .meta({
          description: 'The message text is "updated" if the sensor rule update was successful.',
        })
        .exactOptional(),
    }),
    z
      .object({
        description: z.string().exactOptional(),
        id: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
        name: z.string().exactOptional(),
        range: z
          .object({
            begin: z.number().meta({ description: 'The lower threshold value.' }),
            end: z.number().meta({ description: 'The upper threshold value.' }),
          })
          .exactOptional(),
        threshold: z
          .object({ value: z.number().meta({ description: 'Threshold value' }) })
          .exactOptional(),
        type: z
          .enum([
            'attach',
            'battery',
            'humidity',
            'pressure',
            'tamper',
            'temperature',
            'acceleration',
          ])
          .meta({ description: 'The sensor type.' }),
      })
      .meta({ description: 'Response body contains a single sensor rule object' }),
  )
  .meta({ ref: 'responseUpdateRule' })

export type ResponseUpdateRule = z.infer<typeof ResponseUpdateRuleSchema>

export const ResultObjectSchema = z
  .strictObject({
    connectorId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Identifier of the connector.' })
      .exactOptional(),
    deviceId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Device ID of a provisioned device' })
      .exactOptional(),
    deviceSecret: z
      .string()
      .meta({
        description:
          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      })
      .exactOptional(),
    errors: z
      .array(
        z.strictObject({
          code: z.int().meta({ description: 'Error code' }).exactOptional(),
          details: z.string().meta({ description: 'Error details' }).exactOptional(),
          message: z.string().meta({ description: 'Error description' }).exactOptional(),
        }),
      )
      .exactOptional(),
    externalDeviceId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Identifier of the device on the external cloud.' })
      .exactOptional(),
    externalId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Virtual device external ID, only present when the device is virtual' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'The name of the device. Must be unique within a project.' })
      .exactOptional(),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'resultObject' })

export type ResultObject = z.infer<typeof ResultObjectSchema>

export const RuleSchema = z
  .xor([
    z.strictObject({
      description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
      name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
      threshold: z
        .strictObject({
          durationS: z.int().min(0).max(2147483647).meta({ description: 'Duration in seconds' }),
        })
        .meta({
          description:
            'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
        }),
      type: z.literal('utilization').meta({ description: 'The rule type' }),
    }),
    z.strictObject({
      description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
      name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
      threshold: z
        .strictObject({
          durationS: z.int().min(0).max(2147483647).meta({ description: 'Duration in seconds' }),
        })
        .meta({
          description:
            'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
        }),
      type: z.literal('detention').meta({ description: 'The rule type' }),
    }),
    z.strictObject({
      description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
      name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
      threshold: z
        .strictObject({
          durationS: z.int().min(0).max(2147483647).meta({ description: 'Duration in seconds' }),
        })
        .meta({
          description:
            'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
        }),
      type: z.literal('dwelling').meta({ description: 'The rule type' }),
    }),
    z.strictObject({
      description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
      geofenceId: z.uuid().meta({ description: 'Geofence ID' }),
      name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
      threshold: z.strictObject({
        maxVolume: z
          .int()
          .min(0)
          .meta({ description: 'A maximum volume of stock' })
          .exactOptional(),
        minVolume: z
          .int()
          .min(0)
          .meta({ description: 'A minimum volume of stock' })
          .exactOptional(),
      }),
      type: z.literal('stock').meta({ description: 'The rule type' }),
    }),
    z.strictObject({
      description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
      name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
      type: z.literal('online').meta({ description: 'The rule type' }),
    }),
    z.strictObject({
      description: z.string().max(1000).meta({ description: 'Rule description' }).exactOptional(),
      name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
      threshold: z.strictObject({
        after: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
          })
          .exactOptional(),
        before: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
          })
          .exactOptional(),
      }),
      type: z.literal('shipmentSchedule').meta({ description: 'The rule type' }),
    }),
  ])
  .meta({ ref: 'rule' })

export type Rule = z.infer<typeof RuleSchema>

export const RuleIdSchema = z
  .uuid()
  .meta({ description: 'Must be a valid UUIDv4.\n' })
  .meta({ ref: 'ruleId' })

export type RuleId = z.infer<typeof RuleIdSchema>

export const RuleIdsSchema = z
  .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
  .max(10)
  .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
  .meta({ ref: 'ruleIds' })

export type RuleIds = z.infer<typeof RuleIdsSchema>

export const RulesSchema = z
  .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
  .max(10)
  .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
  .meta({ ref: 'rules' })

export type Rules = z.infer<typeof RulesSchema>

export const SampleMsSchema = z
  .number()
  .min(0)
  .meta({ description: 'The rate at which to sample signals in milliseconds' })
  .meta({ ref: 'sampleMs' })

export type SampleMs = z.infer<typeof SampleMsSchema>

export const ScanSchema = z
  .object({
    bt: z
      .array(
        z
          .object({
            eddystoneId: z
              .string()
              .length(24)
              .meta({
                description:
                  'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
              })
              .exactOptional(),
            iBeaconId: z
              .string()
              .length(28)
              .meta({
                description:
                  'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
              })
              .exactOptional(),
            mac: z
              .string()
              .regex(/^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/)
              .meta({
                description:
                  'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
              })
              .exactOptional(),
            rss: z
              .int()
              .min(-128)
              .max(0)
              .meta({ description: 'Received signal strength (dBm) at the terminal' }),
            timestamp: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Time of the measurement (UTC)' })
              .exactOptional(),
          })
          .meta({
            description:
              'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
          }),
      )
      .max(128)
      .meta({ description: 'Bluetooth access points' })
      .exactOptional(),
    cdma: z
      .array(
        z
          .object({
            baselat: z
              .number()
              .min(-90)
              .max(90)
              .meta({ description: 'Base station latitude (Optional)' })
              .exactOptional(),
            baselng: z
              .number()
              .min(-180)
              .max(180)
              .meta({ description: 'Base station longitude (Optional)' })
              .exactOptional(),
            bsid: z.int().min(0).max(65535).meta({ description: 'Base Station ID, BID' }),
            channel: z
              .int()
              .min(0)
              .max(2047)
              .meta({
                description:
                  'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
              })
              .exactOptional(),
            nid: z.int().min(0).max(65535).meta({ description: 'Network Id, NID' }),
            nmr: z
              .array(
                z
                  .object({
                    bsid: z
                      .int()
                      .min(0)
                      .max(65535)
                      .meta({ description: 'Base Station ID (Optional)' })
                      .exactOptional(),
                    channel: z
                      .int()
                      .min(0)
                      .max(2047)
                      .meta({ description: 'CDMA channel frequency' }),
                    frequency: z
                      .int()
                      .min(0)
                      .max(2047)
                      .meta({ description: "Deprecated. Use 'channel' instead." })
                      .exactOptional(),
                    pilotpower: z
                      .int()
                      .min(-142)
                      .max(-49)
                      .meta({
                        description:
                          'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                      })
                      .exactOptional(),
                    pnoffset: z.int().min(0).max(511).meta({ description: 'Pseudonoise offset' }),
                  })
                  .meta({ description: 'CDMA Network measurement' }),
              )
              .max(32)
              .meta({ description: 'CDMA Network measurements (Optional)' })
              .exactOptional(),
            pilotpower: z
              .int()
              .min(-142)
              .max(-49)
              .meta({
                description:
                  'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
              })
              .exactOptional(),
            pnoffset: z
              .int()
              .min(0)
              .max(511)
              .meta({
                description:
                  'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
              })
              .exactOptional(),
            rz: z
              .int()
              .min(0)
              .max(4095)
              .meta({ description: 'Registration zone (Optional)' })
              .exactOptional(),
            sid: z.int().min(1).max(32767).meta({ description: 'System Id, SID' }),
            timestamp: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
              .exactOptional(),
          })
          .meta({ description: 'CDMA measurement' }),
      )
      .max(16)
      .meta({ description: 'CDMA cells' })
      .exactOptional(),
    country: z
      .object({ mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }) })
      .meta({
        description:
          'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
      })
      .exactOptional(),
    gps: z
      .object({
        accuracy: z
          .number()
          .min(0)
          .meta({
            description:
              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
          }),
        alt: z
          .number()
          .meta({
            description:
              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
          })
          .exactOptional(),
        altaccuracy: z
          .number()
          .min(0)
          .meta({
            description:
              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
          })
          .exactOptional(),
        heading: z
          .int()
          .min(0)
          .max(359)
          .meta({
            description:
              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
          })
          .exactOptional(),
        lat: z
          .number()
          .min(-90)
          .max(90)
          .meta({
            description:
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          }),
        lng: z
          .number()
          .min(-180)
          .max(180)
          .meta({
            description:
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          }),
        satellitecount: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
          })
          .exactOptional(),
        speed: z
          .int()
          .min(0)
          .meta({
            description:
              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
          })
          .exactOptional(),
        timestamp: z
          .int()
          .min(2)
          .max(4102448400000)
          .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' })
          .exactOptional(),
      })
      .meta({
        description:
          "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
      })
      .exactOptional(),
    gsm: z
      .array(
        z
          .object({
            bcch: z
              .int()
              .min(0)
              .max(1023)
              .meta({
                description:
                  'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
              })
              .exactOptional(),
            bsic: z
              .int()
              .min(0)
              .max(63)
              .meta({
                description:
                  'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
              })
              .exactOptional(),
            cid: z
              .int()
              .min(0)
              .max(65535)
              .meta({
                description:
                  'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
              }),
            lac: z.int().min(1).max(65535).meta({ description: 'Location Area Code' }),
            mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
            mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
            nmr: z
              .array(
                z
                  .object({
                    bcch: z
                      .int()
                      .min(0)
                      .max(1023)
                      .meta({
                        description:
                          'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                      }),
                    bsic: z
                      .int()
                      .min(0)
                      .max(63)
                      .meta({
                        description: 'Base Station Identity Code (for instance, color code)',
                      }),
                    cid: z
                      .int()
                      .min(0)
                      .max(65535)
                      .meta({ description: 'Cell Identifier (Optional)' })
                      .exactOptional(),
                    lac: z
                      .int()
                      .min(1)
                      .max(65535)
                      .meta({ description: 'Location Area Code (Optional)' })
                      .exactOptional(),
                    rxlevel: z
                      .int()
                      .min(-110)
                      .max(-25)
                      .meta({
                        description:
                          'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'GSM Network measurement' }),
              )
              .max(16)
              .meta({ description: 'Network measurements (Optional)' })
              .exactOptional(),
            rxlevel: z
              .int()
              .min(-110)
              .max(-25)
              .meta({
                description:
                  'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
              })
              .exactOptional(),
            ta: z
              .int()
              .min(0)
              .max(63)
              .meta({
                description:
                  'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
              })
              .exactOptional(),
            timestamp: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
              .exactOptional(),
          })
          .meta({ description: 'GSM measurement' }),
      )
      .max(16)
      .meta({ description: 'GSM cells (GERAN)' })
      .exactOptional(),
    lte: z
      .array(
        z
          .object({
            cid: z
              .int()
              .min(0)
              .max(268435455)
              .meta({
                description:
                  'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
              }),
            earfcn: z
              .int()
              .min(0)
              .max(65535)
              .meta({
                description:
                  'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
              })
              .exactOptional(),
            mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
            mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
            nmr: z
              .array(
                z
                  .object({
                    cid: z
                      .int()
                      .min(0)
                      .max(268435455)
                      .meta({ description: 'E-UTRA Cell Identifier (Optional)' })
                      .exactOptional(),
                    earfcn: z
                      .int()
                      .min(0)
                      .max(65535)
                      .meta({ description: 'Evolved Absolute Radio Frequency Channel' }),
                    pci: z.int().min(0).max(503).meta({ description: 'Physical Cell Identity' }),
                    rsrp: z
                      .int()
                      .min(-140)
                      .max(-44)
                      .meta({
                        description:
                          'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                      })
                      .exactOptional(),
                    rsrq: z
                      .number()
                      .min(-19.5)
                      .max(-3)
                      .meta({
                        description:
                          'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'LTE Network measurement' }),
              )
              .max(16)
              .meta({ description: 'Network measurements (Optional)' })
              .exactOptional(),
            pci: z
              .int()
              .min(0)
              .max(503)
              .meta({
                description:
                  'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
              })
              .exactOptional(),
            rsrp: z
              .int()
              .min(-140)
              .max(-44)
              .meta({
                description:
                  'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
              })
              .exactOptional(),
            rsrq: z
              .number()
              .min(-19.5)
              .max(-3)
              .meta({
                description:
                  'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
              })
              .exactOptional(),
            ta: z
              .int()
              .min(0)
              .max(1282)
              .meta({
                description:
                  'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
              })
              .exactOptional(),
            tac: z
              .int()
              .min(0)
              .max(65535)
              .meta({ description: 'Tracking Area Code (Optional)' })
              .exactOptional(),
            timestamp: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
              .exactOptional(),
          })
          .meta({ description: 'LTE measurement' }),
      )
      .max(16)
      .meta({ description: 'LTE cells (E-UTRA, 4G)' })
      .exactOptional(),
    tdscdma: z
      .array(
        z
          .object({
            cellparams: z
              .int()
              .min(0)
              .max(127)
              .meta({
                description:
                  'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
              })
              .exactOptional(),
            cid: z
              .int()
              .min(0)
              .max(268435455)
              .meta({
                description:
                  'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
              }),
            lac: z
              .int()
              .min(1)
              .max(65535)
              .meta({ description: 'Location Area Code (Optional)' })
              .exactOptional(),
            mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
            mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
            nmr: z
              .array(
                z
                  .object({
                    cellparams: z
                      .int()
                      .min(0)
                      .max(127)
                      .meta({ description: 'Cell Parameters ID (CDMA Spreading Code ID)' }),
                    cid: z
                      .int()
                      .min(0)
                      .max(268435455)
                      .meta({ description: 'Cell Identifier (uc-id) (Optional)' })
                      .exactOptional(),
                    pathloss: z
                      .int()
                      .min(46)
                      .max(158)
                      .meta({
                        description:
                          'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                      })
                      .exactOptional(),
                    rscp: z
                      .int()
                      .min(-120)
                      .max(-25)
                      .meta({
                        description:
                          'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                      })
                      .exactOptional(),
                    uarfcn: z
                      .int()
                      .min(0)
                      .max(16383)
                      .meta({ description: 'Carrier frequency of a UTRA-TDD Serving Cell' }),
                  })
                  .meta({ description: 'TD-SCDMA Network measurement' }),
              )
              .max(256)
              .meta({
                description:
                  'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
              })
              .exactOptional(),
            pathloss: z
              .int()
              .min(46)
              .max(158)
              .meta({
                description:
                  'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
              })
              .exactOptional(),
            rscp: z
              .int()
              .min(-120)
              .max(-25)
              .meta({
                description:
                  'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
              })
              .exactOptional(),
            ta: z
              .int()
              .min(0)
              .max(1530)
              .meta({
                description:
                  'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
              })
              .exactOptional(),
            timestamp: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
              .exactOptional(),
            uarfcn: z
              .int()
              .min(0)
              .max(16383)
              .meta({
                description:
                  'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
              })
              .exactOptional(),
          })
          .meta({ description: 'TD-SCDMA measurement' }),
      )
      .max(16)
      .meta({ description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' })
      .exactOptional(),
    wcdma: z
      .array(
        z
          .object({
            cid: z
              .int()
              .min(0)
              .max(268435455)
              .meta({
                description:
                  'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
              }),
            lac: z
              .int()
              .min(1)
              .max(65535)
              .meta({ description: 'Location Area Code (Optional)' })
              .exactOptional(),
            mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
            mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
            nmr: z
              .array(
                z
                  .object({
                    cid: z
                      .int()
                      .min(0)
                      .max(268435455)
                      .meta({ description: 'UTRAN Cell Identifier (uc-id) (Optional)' })
                      .exactOptional(),
                    pathloss: z
                      .int()
                      .min(46)
                      .max(158)
                      .meta({ description: 'UTRAN path loss (dB) (Optional).' })
                      .exactOptional(),
                    psc: z
                      .int()
                      .min(0)
                      .max(511)
                      .meta({
                        description:
                          'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                      }),
                    rscp: z
                      .int()
                      .min(-120)
                      .max(-25)
                      .meta({
                        description:
                          'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                      })
                      .exactOptional(),
                    uarfcndl: z
                      .int()
                      .min(0)
                      .max(16383)
                      .meta({ description: 'Downlink frequency of a UTRA-FDD Serving Cell' }),
                  })
                  .meta({ description: 'WCDMA Network measurement' }),
              )
              .max(256)
              .meta({
                description:
                  'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
              })
              .exactOptional(),
            pathloss: z
              .int()
              .min(46)
              .max(158)
              .meta({ description: 'UTRAN path loss (dB) (Optional).' })
              .exactOptional(),
            psc: z
              .int()
              .min(0)
              .max(511)
              .meta({
                description:
                  'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
              })
              .exactOptional(),
            rscp: z
              .int()
              .min(-120)
              .max(-25)
              .meta({
                description:
                  'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
              })
              .exactOptional(),
            timestamp: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
              .exactOptional(),
            uarfcndl: z
              .int()
              .min(0)
              .max(16383)
              .meta({
                description:
                  'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
              })
              .exactOptional(),
          })
          .meta({ description: 'WCDMA measurement' }),
      )
      .max(16)
      .meta({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' })
      .exactOptional(),
    wlan: z
      .array(
        z
          .object({
            band: z
              .union([z.literal(2.4), z.literal(3.65), z.literal(5)])
              .meta({
                description:
                  'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
              })
              .exactOptional(),
            mac: z
              .string()
              .regex(/^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/)
              .meta({
                description:
                  "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
              }),
            powrx: z
              .int()
              .min(-128)
              .max(0)
              .meta({ description: 'Received signal level (dBm) at the terminal (Optional)' })
              .exactOptional(),
            timestamp: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Time of the wlan measurement (UTC) (Optional)' })
              .exactOptional(),
          })
          .meta({ description: 'WLAN measurement' }),
      )
      .max(128)
      .meta({ description: 'WLAN access points' })
      .exactOptional(),
  })
  .meta({ description: 'Radio measurements used for positioning or radio map contribution.\n' })
  .meta({ ref: 'scan' })

export type Scan = z.infer<typeof ScanSchema>

export const SegmentDescriptionSchema = z
  .string()
  .max(1000)
  .meta({ description: 'Description of the segment' })
  .meta({ ref: 'segmentDescription' })

export type SegmentDescription = z.infer<typeof SegmentDescriptionSchema>

export const SegmentNameSchema = z
  .string()
  .max(50)
  .meta({ description: 'Name of the segment' })
  .meta({ ref: 'segmentName' })

export type SegmentName = z.infer<typeof SegmentNameSchema>

export const SegmentStatusSchema = z
  .enum(['pending', 'ongoing', 'completed', 'cancelled'])
  .meta({ description: 'Status of the segment' })
  .meta({ ref: 'segmentStatus' })

export type SegmentStatus = z.infer<typeof SegmentStatusSchema>

export const SegmentsWithShipmentIdSchema = z
  .object({
    calculatedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Calculated  ETA for the segment' })
      .exactOptional(),
    calculatedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Calculated ETD for the segment' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when this segment created' })
      .exactOptional(),
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the segment' })
      .exactOptional(),
    destination: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Destination location of this segment' })
      .exactOptional(),
    endedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when this segment ended' })
      .exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
    origin: z
      .string()
      .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Origin location of this segment' })
      .exactOptional(),
    providedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User provided ETA for the segment' })
      .exactOptional(),
    providedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User provided ETD for the segment' })
      .exactOptional(),
    segmentId: z
      .string()
      .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Segment ID' })
      .exactOptional(),
    shipmentId: z
      .string()
      .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment ID' })
      .exactOptional(),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp indicating when this segment started' })
      .exactOptional(),
    status: z
      .enum(['pending', 'ongoing', 'completed', 'cancelled'])
      .meta({ description: 'Status of the segment' })
      .exactOptional(),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      })
      .exactOptional(),
    transportMode: z
      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
      .meta({ description: 'Transport mode of the segment' })
      .exactOptional(),
  })
  .meta({ description: 'Segment details with shipmentId' })
  .meta({ ref: 'segmentsWithShipmentId' })

export type SegmentsWithShipmentId = z.infer<typeof SegmentsWithShipmentIdSchema>

export const SendMsSchema = z
  .number()
  .min(0)
  .meta({ description: 'The rate at which to send sample results in milliseconds' })
  .meta({ ref: 'sendMs' })

export type SendMs = z.infer<typeof SendMsSchema>

export const SensorRuleSchema = z
  .xor([
    z.strictObject({
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Sensor rule description' })
        .exactOptional(),
      name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
      range: z.strictObject({
        begin: z
          .number()
          .min(0)
          .max(100)
          .meta({
            description: 'A minimum battery sensor alarm threshold value. Must be less than end.',
          }),
        end: z
          .number()
          .min(0)
          .max(100)
          .meta({
            description:
              'A maximum battery sensor alarm threshold value. Must be greater than begin.',
          }),
      }),
      type: z.literal('battery').meta({ description: 'The sensor type.' }),
    }),
    z.strictObject({
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Sensor rule description' })
        .exactOptional(),
      name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
      range: z.strictObject({
        begin: z
          .number()
          .min(0)
          .max(100)
          .meta({
            description: 'A minimum humidity sensor alarm threshold value. Must be less than end.',
          }),
        end: z
          .number()
          .min(0)
          .max(100)
          .meta({
            description:
              'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
          }),
      }),
      type: z.literal('humidity').meta({ description: 'The sensor type.' }),
    }),
    z.strictObject({
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Sensor rule description' })
        .exactOptional(),
      name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
      range: z.strictObject({
        begin: z
          .number()
          .min(300)
          .max(1500)
          .meta({
            description: 'A minimum pressure sensor alarm threshold value. Must be less than end.',
          }),
        end: z
          .number()
          .min(300)
          .max(1500)
          .meta({
            description:
              'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
          }),
      }),
      type: z.literal('pressure').meta({ description: 'The sensor type.' }),
    }),
    z.strictObject({
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Sensor rule description' })
        .exactOptional(),
      name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
      range: z.strictObject({
        begin: z
          .number()
          .min(-70)
          .max(100)
          .meta({
            description:
              'A minimum temperature sensor alarm threshold value. Must be less than end.',
          }),
        end: z
          .number()
          .min(-70)
          .max(100)
          .meta({
            description:
              'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
          }),
      }),
      type: z.literal('temperature').meta({ description: 'The sensor type.' }),
    }),
    z.strictObject({
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Sensor rule description' })
        .exactOptional(),
      name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
      type: z.enum(['attach', 'tamper']).meta({ description: 'The sensor type.' }),
    }),
    z.strictObject({
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Sensor rule description' })
        .exactOptional(),
      name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
      threshold: z.strictObject({
        value: z
          .number()
          .min(2)
          .max(100)
          .meta({ description: 'An acceleration sensor alarm threshold value.' }),
      }),
      type: z.literal('acceleration').meta({ description: 'The sensor type.' }),
    }),
  ])
  .meta({ ref: 'sensorRule' })

export type SensorRule = z.infer<typeof SensorRuleSchema>

export const SensorRuleIdSchema = z
  .uuid()
  .meta({ description: 'Must be a valid UUIDv4.\n' })
  .meta({ ref: 'sensorRuleId' })

export type SensorRuleId = z.infer<typeof SensorRuleIdSchema>

export const SensorThresholdRangeSchema = z
  .object({
    begin: z.number().meta({ description: 'The lower threshold value.' }),
    end: z.number().meta({ description: 'The upper threshold value.' }),
  })
  .meta({ ref: 'sensorThresholdRange' })

export type SensorThresholdRange = z.infer<typeof SensorThresholdRangeSchema>

export const SensorThresholdValueSchema = z
  .object({ value: z.number().meta({ description: 'Threshold value' }) })
  .meta({ ref: 'sensorThresholdValue' })

export type SensorThresholdValue = z.infer<typeof SensorThresholdValueSchema>

export const SensorTypeSchema = z
  .enum(['attach', 'battery', 'humidity', 'pressure', 'tamper', 'temperature', 'acceleration'])
  .meta({ description: 'The sensor type.' })
  .meta({ ref: 'sensorType' })

export type SensorType = z.infer<typeof SensorTypeSchema>

export const ShadowStateResponseSchema = z
  .union([
    z
      .object({
        payload: z
          .object({})
          .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
          .exactOptional(),
        system: z
          .object({
            detectOutliers: z
              .boolean()
              .meta({ description: 'A boolean value that sets outlier detection on or off' })
              .exactOptional(),
            disableTracking: z
              .object({
                periods: z
                  .array(
                    z.object({
                      begin: z
                        .int()
                        .min(2)
                        .max(4102448400000)
                        .meta({
                          description:
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                        })
                        .exactOptional(),
                      end: z
                        .int()
                        .min(2)
                        .max(4102448400000)
                        .meta({
                          description:
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                        })
                        .exactOptional(),
                    }),
                  )
                  .min(0)
                  .max(1)
                  .meta({
                    description:
                      'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                  })
                  .exactOptional(),
                position: z
                  .xor([
                    z
                      .literal('all')
                      .meta({
                        description:
                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                      }),
                    z
                      .array(
                        z
                          .enum([
                            'bt',
                            'country',
                            'gsm',
                            'wcdma',
                            'tdscdma',
                            'lte',
                            'cdma',
                            'wlan',
                            'gps',
                          ])
                          .meta({
                            description:
                              'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                          }),
                      )
                      .min(1),
                    z
                      .literal('')
                      .meta({
                        description:
                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                      }),
                  ])
                  .meta({ description: 'Define position methods to be disabled' })
                  .exactOptional(),
                sensors: z
                  .xor([
                    z
                      .literal('all')
                      .meta({
                        description:
                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                      }),
                    z
                      .array(
                        z
                          .enum([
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
                          ])
                          .meta({
                            description:
                              'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                          }),
                      )
                      .min(1),
                    z
                      .literal('')
                      .meta({
                        description:
                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                      }),
                  ])
                  .meta({ description: 'Define sensors to be disabled' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
              })
              .exactOptional(),
            lastModifiedGeofenceTimestamp: z
              .int()
              .min(0)
              .max(4102448400000)
              .meta({
                description:
                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
              }),
            rate: z
              .object({
                distanceM: z
                  .number()
                  .min(0)
                  .meta({
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  })
                  .exactOptional(),
                sampleMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to sample signals in milliseconds' })
                  .exactOptional(),
                sendMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to send sample results in milliseconds' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'This can be used to specify the rates at which the device performs certain tasks.',
              })
              .exactOptional(),
            sensorAlarmConfig: z
              .object({
                alertAccelerationGMax: z
                  .number()
                  .meta({ description: 'An upper threshold value for acceleration in g-forces.' })
                  .exactOptional(),
                alertAccelerationGMin: z
                  .number()
                  .meta({ description: 'A lower threshold value for acceleration in g-forces.' })
                  .exactOptional(),
                alertBatteryLevelPMax: z
                  .number()
                  .meta({ description: 'An upper threshold value for battery level percentage.' })
                  .exactOptional(),
                alertBatteryLevelPMin: z
                  .number()
                  .meta({ description: 'A lower threshold value for battery level percentage.' })
                  .exactOptional(),
                alertPressureHpaMax: z
                  .number()
                  .meta({ description: 'An upper threshold value for pressure in hectopascals.' })
                  .exactOptional(),
                alertPressureHpaMin: z
                  .number()
                  .meta({ description: 'A lower threshold value for pressure in hectopascals.' })
                  .exactOptional(),
                alertRelativeHumidityMax: z
                  .number()
                  .meta({
                    description: 'An upper threshold value for relative humidity percentage.',
                  })
                  .exactOptional(),
                alertRelativeHumidityMin: z
                  .number()
                  .meta({
                    description: 'A lower threshold value for relative humidity percentage.',
                  })
                  .exactOptional(),
                alertTemperatureCMax: z
                  .number()
                  .meta({
                    description: 'An upper threshold value for temperature in degrees Celsius.',
                  })
                  .exactOptional(),
                alertTemperatureCMin: z
                  .number()
                  .meta({
                    description: 'A lower threshold value for temperature in degrees Celsius.',
                  })
                  .exactOptional(),
                alertTiltDegreeMax: z
                  .number()
                  .meta({ description: 'An upper threshold value for tilt in degrees.' })
                  .exactOptional(),
                alertTiltDegreeMin: z
                  .number()
                  .meta({ description: 'A lower threshold value for tilt in degrees.' })
                  .exactOptional(),
                isAttachAlertEnabled: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'True if attach sensor alert in device is enabled.' })
                  .exactOptional(),
                isTamperAlertEnabled: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'True if tamper sensor alert in device is enabled.' })
                  .exactOptional(),
              })
              .meta({ description: 'The device sensors alarm configuration.\n' })
              .exactOptional(),
            sensorLoggingConfigurations: z
              .array(
                z.strictObject({
                  samplingFrequency: z
                    .number()
                    .min(1)
                    .meta({
                      description:
                        'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                    })
                    .exactOptional(),
                  type: z
                    .enum(['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'])
                    .meta({ description: 'Type of single sensor logging configuration' }),
                }),
              )
              .min(0)
              .max(5)
              .meta({ description: 'An array of objects that holds sensor logging configurations' })
              .exactOptional(),
            sensorLoggingEnabled: z
              .boolean()
              .meta({ description: 'Flag that sets sensor logging on or off' })
              .exactOptional(),
            stateVersion: z
              .int()
              .min(0)
              .meta({
                description:
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              }),
            syncGeofences: z
              .boolean()
              .meta({ description: 'A boolean value that sets efficient geofencing on or off' })
              .exactOptional(),
            wlanConfigurations: z
              .array(
                z.strictObject({
                  password: z
                    .string()
                    .min(8)
                    .max(63)
                    .meta({
                      description:
                        "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                    })
                    .exactOptional(),
                  securityMode: z
                    .enum(['none', 'wpa2psk'])
                    .meta({ description: 'Selected security mode' }),
                  ssid: z
                    .string()
                    .min(1)
                    .max(32)
                    .meta({
                      description:
                        'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                    }),
                  ssidIsHidden: z
                    .boolean()
                    .meta({ description: 'Flag that informs if SSID is hidden' })
                    .exactOptional(),
                }),
              )
              .min(0)
              .max(10)
              .meta({ description: 'An array of objects that holds wlan configurations' })
              .exactOptional(),
            wlanConnectivityEnabled: z
              .boolean()
              .meta({ description: 'A boolean value that sets wlan connectivity on or off' })
              .exactOptional(),
          })
          .meta({ description: 'Contains device configuration settings.\n' })
          .exactOptional(),
        timestamp: z
          .int()
          .min(2)
          .max(4102448400000)
          .meta({
            description:
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
          })
          .exactOptional(),
      })
      .meta({ description: 'The desired shadow of the device.\n' }),
    z
      .object({
        payload: z
          .object({})
          .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
          .exactOptional(),
        position: z
          .object({
            accuracy: z
              .number()
              .min(0)
              .meta({
                description:
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
              }),
            alt: z
              .number()
              .meta({
                description:
                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
              })
              .exactOptional(),
            altaccuracy: z
              .number()
              .min(0)
              .meta({
                description:
                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
              })
              .exactOptional(),
            confidence: z
              .int()
              .min(50)
              .max(95)
              .meta({
                description:
                  'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
              })
              .exactOptional(),
            floor: z
              .object({
                id: z.string().meta({ description: 'The building id' }),
                level: z
                  .number()
                  .min(-999)
                  .max(999)
                  .meta({ description: 'The floor in the building in integer format' }),
                name: z.string().meta({ description: 'The building name' }),
              })
              .meta({ description: 'The building where the measurements were taken' })
              .exactOptional(),
            heading: z
              .int()
              .min(0)
              .max(359)
              .meta({
                description:
                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
              })
              .exactOptional(),
            lat: z
              .number()
              .min(-90)
              .max(90)
              .meta({
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
            lng: z
              .number()
              .min(-180)
              .max(180)
              .meta({
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
            satellitecount: z
              .int()
              .min(1)
              .max(50)
              .meta({
                description:
                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
              })
              .exactOptional(),
            speed: z
              .int()
              .min(0)
              .meta({
                description:
                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
              })
              .exactOptional(),
            timestamp: z
              .int()
              .min(2)
              .max(4102448400000)
              .meta({ description: 'Timestamp of the position' })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
              })
              .exactOptional(),
            wlancount: z
              .int()
              .min(1)
              .max(254)
              .meta({
                description:
                  "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
              })
              .exactOptional(),
          })
          .meta({ description: 'The device location' })
          .exactOptional(),
        system: z
          .object({
            client: z
              .object({
                accelerometerSensorRange: z
                  .array(z.int().min(-1000).max(1000))
                  .max(5)
                  .meta({
                    description:
                      'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                  })
                  .exactOptional(),
                diagnosticscode: z
                  .number()
                  .meta({ description: 'Device diagnostics code.' })
                  .exactOptional(),
                diskquota: z
                  .number()
                  .min(0)
                  .meta({ description: 'Available disk quota in kilobytes.' })
                  .exactOptional(),
                firmware: z
                  .string()
                  .min(1)
                  .max(150)
                  .meta({ description: 'Device firmware version information' })
                  .exactOptional(),
                hasAccelerometerSensor: z
                  .boolean()
                  .meta({ description: 'True if a device has a sensor to measure acceleration.' })
                  .exactOptional(),
                hasAttachSensor: z
                  .boolean()
                  .meta({
                    description:
                      'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                  })
                  .exactOptional(),
                hasHumiditySensor: z
                  .boolean()
                  .meta({ description: 'True if a device has a sensor to measure humidity.' })
                  .exactOptional(),
                hasNoBattery: z
                  .boolean()
                  .meta({ description: 'False if a device has a battery.' })
                  .exactOptional(),
                hasPressureSensor: z
                  .boolean()
                  .meta({ description: 'True if a device has a sensor to measure pressure.' })
                  .exactOptional(),
                hasTamperSensor: z
                  .boolean()
                  .meta({
                    description:
                      'True if a device has a sensor to detect if device is disassembled.',
                  })
                  .exactOptional(),
                hasTemperatureSensor: z
                  .boolean()
                  .meta({ description: 'True if a device has a sensor to measure temperature.' })
                  .exactOptional(),
                homenetwork: z
                  .array(
                    z
                      .object({
                        mcc: z
                          .int()
                          .min(200)
                          .max(999)
                          .meta({ description: 'Mobile Country Code' })
                          .exactOptional(),
                        mnc: z
                          .int()
                          .min(0)
                          .max(999)
                          .meta({ description: 'Mobile Network Code' })
                          .exactOptional(),
                        nid: z
                          .int()
                          .min(0)
                          .max(65535)
                          .meta({ description: 'Network Id, NID' })
                          .exactOptional(),
                        sid: z
                          .int()
                          .min(1)
                          .max(32767)
                          .meta({ description: 'System Id, SID' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                      }),
                  )
                  .max(2)
                  .meta({
                    description:
                      'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                  })
                  .exactOptional(),
                manufacturer: z
                  .string()
                  .min(2)
                  .max(50)
                  .meta({ description: 'Manufacturer of the device (hardware)' })
                  .exactOptional(),
                model: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({ description: 'Model of the device (hardware)' })
                  .exactOptional(),
                modules: z
                  .array(
                    z
                      .object({
                        firmwareVersion: z
                          .string()
                          .min(3)
                          .max(60)
                          .meta({ description: 'Installed firmware version' })
                          .exactOptional(),
                        manufacturer: z
                          .string()
                          .min(2)
                          .max(50)
                          .meta({ description: 'Manufacturer name' })
                          .exactOptional(),
                        model: z
                          .string()
                          .min(1)
                          .max(50)
                          .meta({ description: 'Model or chip name' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Software information of an updateable chip.' }),
                  )
                  .max(10)
                  .meta({ description: 'Software information of all updateable chips.' })
                  .exactOptional(),
                name: z
                  .string()
                  .min(3)
                  .max(50)
                  .meta({ description: 'Name of the client software accessing the HERE API' })
                  .exactOptional(),
                platform: z
                  .string()
                  .min(3)
                  .max(50)
                  .meta({
                    description:
                      'Software platform information of the device, for example operating system name and version.',
                  })
                  .exactOptional(),
                version: z
                  .string()
                  .min(3)
                  .max(60)
                  .meta({
                    description:
                      'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                  })
                  .exactOptional(),
              })
              .meta({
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
              })
              .exactOptional(),
            computed: z
              .object({
                lastMovedTimestamp: z
                  .int()
                  .meta({
                    description:
                      'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                  })
                  .exactOptional(),
                moving: z
                  .boolean()
                  .meta({
                    description:
                      'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                  })
                  .exactOptional(),
                online: z
                  .boolean()
                  .meta({
                    description:
                      "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                  })
                  .exactOptional(),
                outlier: z
                  .object({
                    correctedPosition: z
                      .object({
                        accuracy: z
                          .number()
                          .min(0)
                          .meta({
                            description:
                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                          }),
                        lat: z
                          .number()
                          .min(-90)
                          .max(90)
                          .meta({
                            description:
                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                          }),
                        lng: z
                          .number()
                          .min(-180)
                          .max(180)
                          .meta({
                            description:
                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                          }),
                        timestamp: z
                          .int()
                          .min(2)
                          .max(4102448400000)
                          .meta({
                            description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'HERE Tracking estimate of more correct position.' })
                      .exactOptional(),
                    reason: z
                      .string()
                      .meta({
                        description: 'Reason why position was considered to be an outlier.',
                      }),
                  })
                  .meta({
                    description:
                      'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                  })
                  .exactOptional(),
              })
              .meta({
                description: 'Values computed by HERE Tracking based on other data available.',
              })
              .exactOptional(),
            iccid: z
              .string()
              .min(18)
              .max(22)
              .meta({ description: 'SIM card integrated circuit card identifier (ICCID)' })
              .exactOptional(),
            imsi: z
              .string()
              .regex(/^[0-9]{1,15}$/)
              .meta({
                description: "The IMSI of the device's SIM card.\n",
                examples: ['123456789012345'],
              })
              .exactOptional(),
            mode: z
              .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
              .meta({
                description:
                  "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
              })
              .exactOptional(),
            phoneNumber: z
              .string()
              .regex(/^\+[1-9]\d{1,14}$/)
              .meta({
                description:
                  'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                examples: ['+491234567890'],
              })
              .exactOptional(),
            reportedSensorData: z
              .object({
                accelerationG: z
                  .number()
                  .min(-100)
                  .max(100)
                  .meta({ description: 'A g-force value of acceleration.' })
                  .exactOptional(),
                batteryIsCharging: z
                  .boolean()
                  .meta({ description: 'True if device battery is charging.' })
                  .exactOptional(),
                batteryLevel: z
                  .int()
                  .min(0)
                  .max(100)
                  .meta({ description: 'A value of percentage battery level.' })
                  .exactOptional(),
                deviceIsAttached: z
                  .boolean()
                  .meta({ description: 'True if device is attached to an object.' })
                  .exactOptional(),
                deviceIsStationary: z
                  .boolean()
                  .meta({ description: "True if device hasn't detected movement." })
                  .exactOptional(),
                deviceIsTampered: z
                  .boolean()
                  .meta({ description: 'True if device is tampered.' })
                  .exactOptional(),
                pressureHpa: z
                  .number()
                  .min(300)
                  .max(1500)
                  .meta({ description: 'A value of pressure in hectopascal.' })
                  .exactOptional(),
                relativeHumidity: z
                  .number()
                  .min(0)
                  .max(100)
                  .meta({ description: 'A value of relative humidity in percent.' })
                  .exactOptional(),
                temperatureC: z
                  .number()
                  .min(-70)
                  .max(100)
                  .meta({ description: 'A value of temperature in celcius.' })
                  .exactOptional(),
                tiltDegree: z
                  .number()
                  .meta({ description: 'A value of tilt in degrees.' })
                  .exactOptional(),
              })
              .meta({ description: 'The last known device sensor data reported by the device.\n' })
              .exactOptional(),
            stateVersion: z
              .int()
              .min(0)
              .meta({
                description:
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
          })
          .exactOptional(),
        timestamp: z
          .int()
          .min(2)
          .max(4102448400000)
          .meta({
            description:
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
      }),
  ])
  .meta({ ref: 'shadowStateResponse' })

export type ShadowStateResponse = z.infer<typeof ShadowStateResponseSchema>

export const ShadowV4Schema = z
  .object({
    appId: z
      .string()
      .min(8)
      .meta({
        description: 'Virtual device application ID, only present when the device is virtual',
      })
      .exactOptional(),
    externalId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Virtual device external ID, only present when the device is virtual' })
      .exactOptional(),
    shadow: z.object({
      desired: z
        .object({
          payload: z
            .object({})
            .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
            .exactOptional(),
          system: z
            .object({
              detectOutliers: z
                .boolean()
                .meta({ description: 'A boolean value that sets outlier detection on or off' })
                .exactOptional(),
              disableTracking: z
                .object({
                  periods: z
                    .array(
                      z.object({
                        begin: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                          })
                          .exactOptional(),
                        end: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                          })
                          .exactOptional(),
                      }),
                    )
                    .min(0)
                    .max(1)
                    .meta({
                      description:
                        'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                    })
                    .exactOptional(),
                  position: z
                    .xor([
                      z
                        .literal('all')
                        .meta({
                          description:
                            'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                        }),
                      z
                        .array(
                          z
                            .enum([
                              'bt',
                              'country',
                              'gsm',
                              'wcdma',
                              'tdscdma',
                              'lte',
                              'cdma',
                              'wlan',
                              'gps',
                            ])
                            .meta({
                              description:
                                'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                            }),
                        )
                        .min(1),
                      z
                        .literal('')
                        .meta({
                          description:
                            'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                        }),
                    ])
                    .meta({ description: 'Define position methods to be disabled' })
                    .exactOptional(),
                  sensors: z
                    .xor([
                      z
                        .literal('all')
                        .meta({
                          description:
                            'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                        }),
                      z
                        .array(
                          z
                            .enum([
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
                            ])
                            .meta({
                              description:
                                'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                            }),
                        )
                        .min(1),
                      z
                        .literal('')
                        .meta({
                          description:
                            'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                        }),
                    ])
                    .meta({ description: 'Define sensors to be disabled' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                })
                .exactOptional(),
              lastModifiedGeofenceTimestamp: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                }),
              rate: z
                .object({
                  distanceM: z
                    .number()
                    .min(0)
                    .meta({
                      description:
                        'Send an update if the device has moved farther than the specified distance in meters',
                    })
                    .exactOptional(),
                  sampleMs: z
                    .number()
                    .min(0)
                    .meta({ description: 'The rate at which to sample signals in milliseconds' })
                    .exactOptional(),
                  sendMs: z
                    .number()
                    .min(0)
                    .meta({
                      description: 'The rate at which to send sample results in milliseconds',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'This can be used to specify the rates at which the device performs certain tasks.',
                })
                .exactOptional(),
              sensorAlarmConfig: z
                .object({
                  alertAccelerationGMax: z
                    .number()
                    .meta({ description: 'An upper threshold value for acceleration in g-forces.' })
                    .exactOptional(),
                  alertAccelerationGMin: z
                    .number()
                    .meta({ description: 'A lower threshold value for acceleration in g-forces.' })
                    .exactOptional(),
                  alertBatteryLevelPMax: z
                    .number()
                    .meta({ description: 'An upper threshold value for battery level percentage.' })
                    .exactOptional(),
                  alertBatteryLevelPMin: z
                    .number()
                    .meta({ description: 'A lower threshold value for battery level percentage.' })
                    .exactOptional(),
                  alertPressureHpaMax: z
                    .number()
                    .meta({ description: 'An upper threshold value for pressure in hectopascals.' })
                    .exactOptional(),
                  alertPressureHpaMin: z
                    .number()
                    .meta({ description: 'A lower threshold value for pressure in hectopascals.' })
                    .exactOptional(),
                  alertRelativeHumidityMax: z
                    .number()
                    .meta({
                      description: 'An upper threshold value for relative humidity percentage.',
                    })
                    .exactOptional(),
                  alertRelativeHumidityMin: z
                    .number()
                    .meta({
                      description: 'A lower threshold value for relative humidity percentage.',
                    })
                    .exactOptional(),
                  alertTemperatureCMax: z
                    .number()
                    .meta({
                      description: 'An upper threshold value for temperature in degrees Celsius.',
                    })
                    .exactOptional(),
                  alertTemperatureCMin: z
                    .number()
                    .meta({
                      description: 'A lower threshold value for temperature in degrees Celsius.',
                    })
                    .exactOptional(),
                  alertTiltDegreeMax: z
                    .number()
                    .meta({ description: 'An upper threshold value for tilt in degrees.' })
                    .exactOptional(),
                  alertTiltDegreeMin: z
                    .number()
                    .meta({ description: 'A lower threshold value for tilt in degrees.' })
                    .exactOptional(),
                  isAttachAlertEnabled: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'True if attach sensor alert in device is enabled.' })
                    .exactOptional(),
                  isTamperAlertEnabled: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'True if tamper sensor alert in device is enabled.' })
                    .exactOptional(),
                })
                .meta({ description: 'The device sensors alarm configuration.\n' })
                .exactOptional(),
              sensorLoggingConfigurations: z
                .array(
                  z.strictObject({
                    samplingFrequency: z
                      .number()
                      .min(1)
                      .meta({
                        description:
                          'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                      })
                      .exactOptional(),
                    type: z
                      .enum(['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'])
                      .meta({ description: 'Type of single sensor logging configuration' }),
                  }),
                )
                .min(0)
                .max(5)
                .meta({
                  description: 'An array of objects that holds sensor logging configurations',
                })
                .exactOptional(),
              sensorLoggingEnabled: z
                .boolean()
                .meta({ description: 'Flag that sets sensor logging on or off' })
                .exactOptional(),
              stateVersion: z
                .int()
                .min(0)
                .meta({
                  description:
                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                }),
              syncGeofences: z
                .boolean()
                .meta({ description: 'A boolean value that sets efficient geofencing on or off' })
                .exactOptional(),
              wlanConfigurations: z
                .array(
                  z.strictObject({
                    password: z
                      .string()
                      .min(8)
                      .max(63)
                      .meta({
                        description:
                          "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                      })
                      .exactOptional(),
                    securityMode: z
                      .enum(['none', 'wpa2psk'])
                      .meta({ description: 'Selected security mode' }),
                    ssid: z
                      .string()
                      .min(1)
                      .max(32)
                      .meta({
                        description:
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                      }),
                    ssidIsHidden: z
                      .boolean()
                      .meta({ description: 'Flag that informs if SSID is hidden' })
                      .exactOptional(),
                  }),
                )
                .min(0)
                .max(10)
                .meta({ description: 'An array of objects that holds wlan configurations' })
                .exactOptional(),
              wlanConnectivityEnabled: z
                .boolean()
                .meta({ description: 'A boolean value that sets wlan connectivity on or off' })
                .exactOptional(),
            })
            .meta({ description: 'Contains device configuration settings.\n' })
            .exactOptional(),
          timestamp: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The time of the last update to the desired shadow.\n' })
            .exactOptional(),
        })
        .meta({ description: 'The desired shadow of the device.\n' }),
      reported: z
        .object({
          payload: z
            .object({})
            .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
            .exactOptional(),
          position: z
            .object({
              accuracy: z
                .number()
                .min(0)
                .meta({
                  description:
                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                }),
              alt: z
                .number()
                .meta({
                  description:
                    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                })
                .exactOptional(),
              altaccuracy: z
                .number()
                .min(0)
                .meta({
                  description:
                    "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                })
                .exactOptional(),
              confidence: z
                .int()
                .min(50)
                .max(95)
                .meta({
                  description:
                    'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                })
                .exactOptional(),
              floor: z
                .object({
                  id: z.string().meta({ description: 'The building id' }),
                  level: z
                    .number()
                    .min(-999)
                    .max(999)
                    .meta({ description: 'The floor in the building in integer format' }),
                  name: z.string().meta({ description: 'The building name' }),
                })
                .meta({ description: 'The building where the measurements were taken' })
                .exactOptional(),
              heading: z
                .int()
                .min(0)
                .max(359)
                .meta({
                  description:
                    'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                })
                .exactOptional(),
              lat: z
                .number()
                .min(-90)
                .max(90)
                .meta({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
              lng: z
                .number()
                .min(-180)
                .max(180)
                .meta({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
              satellitecount: z
                .int()
                .min(1)
                .max(50)
                .meta({
                  description:
                    "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                })
                .exactOptional(),
              speed: z
                .int()
                .min(0)
                .meta({
                  description:
                    'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                })
                .exactOptional(),
              timestamp: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp of the position' })
                .exactOptional(),
              type: z
                .string()
                .meta({
                  description:
                    "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                })
                .exactOptional(),
              wlancount: z
                .int()
                .min(1)
                .max(254)
                .meta({
                  description:
                    "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                })
                .exactOptional(),
            })
            .meta({ description: 'The device location' })
            .exactOptional(),
          system: z
            .object({
              client: z
                .object({
                  accelerometerSensorRange: z
                    .array(z.int().min(-1000).max(1000))
                    .max(5)
                    .meta({
                      description:
                        'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                    })
                    .exactOptional(),
                  diagnosticscode: z
                    .number()
                    .meta({ description: 'Device diagnostics code.' })
                    .exactOptional(),
                  diskquota: z
                    .number()
                    .min(0)
                    .meta({ description: 'Available disk quota in kilobytes.' })
                    .exactOptional(),
                  firmware: z
                    .string()
                    .min(1)
                    .max(150)
                    .meta({ description: 'Device firmware version information' })
                    .exactOptional(),
                  hasAccelerometerSensor: z
                    .boolean()
                    .meta({ description: 'True if a device has a sensor to measure acceleration.' })
                    .exactOptional(),
                  hasAttachSensor: z
                    .boolean()
                    .meta({
                      description:
                        'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                    })
                    .exactOptional(),
                  hasHumiditySensor: z
                    .boolean()
                    .meta({ description: 'True if a device has a sensor to measure humidity.' })
                    .exactOptional(),
                  hasNoBattery: z
                    .boolean()
                    .meta({ description: 'False if a device has a battery.' })
                    .exactOptional(),
                  hasPressureSensor: z
                    .boolean()
                    .meta({ description: 'True if a device has a sensor to measure pressure.' })
                    .exactOptional(),
                  hasTamperSensor: z
                    .boolean()
                    .meta({
                      description:
                        'True if a device has a sensor to detect if device is disassembled.',
                    })
                    .exactOptional(),
                  hasTemperatureSensor: z
                    .boolean()
                    .meta({ description: 'True if a device has a sensor to measure temperature.' })
                    .exactOptional(),
                  homenetwork: z
                    .array(
                      z
                        .object({
                          mcc: z
                            .int()
                            .min(200)
                            .max(999)
                            .meta({ description: 'Mobile Country Code' })
                            .exactOptional(),
                          mnc: z
                            .int()
                            .min(0)
                            .max(999)
                            .meta({ description: 'Mobile Network Code' })
                            .exactOptional(),
                          nid: z
                            .int()
                            .min(0)
                            .max(65535)
                            .meta({ description: 'Network Id, NID' })
                            .exactOptional(),
                          sid: z
                            .int()
                            .min(1)
                            .max(32767)
                            .meta({ description: 'System Id, SID' })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                        }),
                    )
                    .max(2)
                    .meta({
                      description:
                        'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                    })
                    .exactOptional(),
                  manufacturer: z
                    .string()
                    .min(2)
                    .max(50)
                    .meta({ description: 'Manufacturer of the device (hardware)' })
                    .exactOptional(),
                  model: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({ description: 'Model of the device (hardware)' })
                    .exactOptional(),
                  modules: z
                    .array(
                      z
                        .object({
                          firmwareVersion: z
                            .string()
                            .min(3)
                            .max(60)
                            .meta({ description: 'Installed firmware version' })
                            .exactOptional(),
                          manufacturer: z
                            .string()
                            .min(2)
                            .max(50)
                            .meta({ description: 'Manufacturer name' })
                            .exactOptional(),
                          model: z
                            .string()
                            .min(1)
                            .max(50)
                            .meta({ description: 'Model or chip name' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Software information of an updateable chip.' }),
                    )
                    .max(10)
                    .meta({ description: 'Software information of all updateable chips.' })
                    .exactOptional(),
                  name: z
                    .string()
                    .min(3)
                    .max(50)
                    .meta({ description: 'Name of the client software accessing the HERE API' })
                    .exactOptional(),
                  platform: z
                    .string()
                    .min(3)
                    .max(50)
                    .meta({
                      description:
                        'Software platform information of the device, for example operating system name and version.',
                    })
                    .exactOptional(),
                  version: z
                    .string()
                    .min(3)
                    .max(60)
                    .meta({
                      description:
                        'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                    })
                    .exactOptional(),
                })
                .meta({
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
                })
                .exactOptional(),
              computed: z
                .object({
                  lastMovedTimestamp: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                    })
                    .exactOptional(),
                  moving: z
                    .boolean()
                    .meta({
                      description:
                        'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                    })
                    .exactOptional(),
                  online: z
                    .boolean()
                    .meta({
                      description:
                        "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                    })
                    .exactOptional(),
                  outlier: z
                    .object({
                      correctedPosition: z
                        .object({
                          accuracy: z
                            .number()
                            .min(0)
                            .meta({
                              description:
                                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                            }),
                          lat: z
                            .number()
                            .min(-90)
                            .max(90)
                            .meta({
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                          lng: z
                            .number()
                            .min(-180)
                            .max(180)
                            .meta({
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                          timestamp: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Timestamp for the corrected position' })
                            .exactOptional(),
                        })
                        .meta({ description: 'HERE Tracking estimate of more correct position.' })
                        .exactOptional(),
                      reason: z
                        .string()
                        .meta({
                          description: 'Reason why position was considered to be an outlier.',
                        }),
                    })
                    .meta({
                      description:
                        'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Values computed by HERE Tracking based on other data available.',
                })
                .exactOptional(),
              iccid: z
                .string()
                .min(18)
                .max(22)
                .meta({ description: 'SIM card integrated circuit card identifier (ICCID)' })
                .exactOptional(),
              imsi: z
                .string()
                .regex(/^[0-9]{1,15}$/)
                .meta({
                  description: "The IMSI of the device's SIM card.\n",
                  examples: ['123456789012345'],
                })
                .exactOptional(),
              mode: z
                .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
                .meta({
                  description:
                    "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                })
                .exactOptional(),
              phoneNumber: z
                .string()
                .regex(/^\+[1-9]\d{1,14}$/)
                .meta({
                  description:
                    'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                  examples: ['+491234567890'],
                })
                .exactOptional(),
              reportedSensorData: z
                .object({
                  accelerationG: z
                    .number()
                    .min(-100)
                    .max(100)
                    .meta({ description: 'A g-force value of acceleration.' })
                    .exactOptional(),
                  batteryIsCharging: z
                    .boolean()
                    .meta({ description: 'True if device battery is charging.' })
                    .exactOptional(),
                  batteryLevel: z
                    .int()
                    .min(0)
                    .max(100)
                    .meta({ description: 'A value of percentage battery level.' })
                    .exactOptional(),
                  deviceIsAttached: z
                    .boolean()
                    .meta({ description: 'True if device is attached to an object.' })
                    .exactOptional(),
                  deviceIsStationary: z
                    .boolean()
                    .meta({ description: "True if device hasn't detected movement." })
                    .exactOptional(),
                  deviceIsTampered: z
                    .boolean()
                    .meta({ description: 'True if device is tampered.' })
                    .exactOptional(),
                  pressureHpa: z
                    .number()
                    .min(300)
                    .max(1500)
                    .meta({ description: 'A value of pressure in hectopascal.' })
                    .exactOptional(),
                  relativeHumidity: z
                    .number()
                    .min(0)
                    .max(100)
                    .meta({ description: 'A value of relative humidity in percent.' })
                    .exactOptional(),
                  temperatureC: z
                    .number()
                    .min(-70)
                    .max(100)
                    .meta({ description: 'A value of temperature in celcius.' })
                    .exactOptional(),
                  tiltDegree: z
                    .number()
                    .meta({ description: 'A value of tilt in degrees.' })
                    .exactOptional(),
                })
                .meta({
                  description: 'The last known device sensor data reported by the device.\n',
                })
                .exactOptional(),
              stateVersion: z
                .int()
                .min(0)
                .meta({
                  description:
                    'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
            })
            .exactOptional(),
          timestamp: z.iso
            .datetime({ offset: true })
            .meta({ description: 'This describes when the reported measurements were taken.\n' })
            .exactOptional(),
        })
        .meta({
          description:
            'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
        }),
    }),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'shadowV4' })

export type ShadowV4 = z.infer<typeof ShadowV4Schema>

export const ShadowsUpdateBodySchema = z
  .strictObject({
    desired: z
      .strictObject({
        payload: z
          .object({})
          .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
          .exactOptional(),
        system: z
          .strictObject({
            detectOutliers: z
              .boolean()
              .meta({ description: 'A boolean value that sets outlier detection on or off' })
              .exactOptional(),
            disableTracking: z
              .object({
                periods: z
                  .array(
                    z.object({
                      begin: z
                        .int()
                        .min(2)
                        .max(4102448400000)
                        .meta({
                          description:
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                        })
                        .exactOptional(),
                      end: z
                        .int()
                        .min(2)
                        .max(4102448400000)
                        .meta({
                          description:
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                        })
                        .exactOptional(),
                    }),
                  )
                  .min(0)
                  .max(1)
                  .meta({
                    description:
                      'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                  })
                  .exactOptional(),
                position: z
                  .xor([
                    z
                      .literal('all')
                      .meta({
                        description:
                          'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                      }),
                    z
                      .array(
                        z
                          .enum([
                            'bt',
                            'country',
                            'gsm',
                            'wcdma',
                            'tdscdma',
                            'lte',
                            'cdma',
                            'wlan',
                            'gps',
                          ])
                          .meta({
                            description:
                              'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                          }),
                      )
                      .min(1),
                    z
                      .literal('')
                      .meta({
                        description:
                          'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                      }),
                  ])
                  .meta({ description: 'Define position methods to be disabled' })
                  .exactOptional(),
                sensors: z
                  .xor([
                    z
                      .literal('all')
                      .meta({
                        description:
                          'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                      }),
                    z
                      .array(
                        z
                          .enum([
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
                          ])
                          .meta({
                            description:
                              'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                          }),
                      )
                      .min(1),
                    z
                      .literal('')
                      .meta({
                        description:
                          'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                      }),
                  ])
                  .meta({ description: 'Define sensors to be disabled' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
              })
              .exactOptional(),
            rate: z
              .object({
                distanceM: z
                  .number()
                  .min(0)
                  .meta({
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  })
                  .exactOptional(),
                sampleMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to sample signals in milliseconds' })
                  .exactOptional(),
                sendMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to send sample results in milliseconds' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'This can be used to specify the rates at which the device performs certain tasks.',
              })
              .exactOptional(),
            sensorLoggingConfigurations: z
              .array(
                z.strictObject({
                  samplingFrequency: z
                    .number()
                    .min(1)
                    .meta({
                      description:
                        'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                    })
                    .exactOptional(),
                  type: z
                    .enum(['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'])
                    .meta({ description: 'Type of single sensor logging configuration' }),
                }),
              )
              .min(0)
              .max(5)
              .meta({ description: 'An array of objects that holds sensor logging configurations' })
              .exactOptional(),
            sensorLoggingEnabled: z
              .boolean()
              .meta({ description: 'Flag that sets sensor logging on or off' })
              .exactOptional(),
            syncGeofences: z
              .boolean()
              .meta({ description: 'A boolean value that sets efficient geofencing on or off' })
              .exactOptional(),
            wlanConfigurations: z
              .array(
                z.strictObject({
                  password: z
                    .string()
                    .min(8)
                    .max(63)
                    .meta({
                      description:
                        "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                    })
                    .exactOptional(),
                  securityMode: z
                    .enum(['none', 'wpa2psk'])
                    .meta({ description: 'Selected security mode' }),
                  ssid: z
                    .string()
                    .min(1)
                    .max(32)
                    .meta({
                      description:
                        'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                    }),
                  ssidIsHidden: z
                    .boolean()
                    .meta({ description: 'Flag that informs if SSID is hidden' })
                    .exactOptional(),
                }),
              )
              .min(0)
              .max(10)
              .meta({ description: 'An array of objects that holds wlan configurations' })
              .exactOptional(),
            wlanConnectivityEnabled: z
              .boolean()
              .meta({ description: 'A boolean value that sets wlan connectivity on or off' })
              .exactOptional(),
          })
          .meta({
            description:
              'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
          })
          .exactOptional(),
      })
      .meta({ description: 'The desired shadow of the device.\n' }),
  })
  .meta({ ref: 'shadowsUpdateBody' })

export type ShadowsUpdateBody = z.infer<typeof ShadowsUpdateBodySchema>

export const ShipmentSchema = z
  .object({
    shipmentId: z
      .string()
      .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment ID' }),
  })
  .meta({ description: 'Response body contains a single shipment object.\n' })
  .meta({ ref: 'shipment' })

export type Shipment = z.infer<typeof ShipmentSchema>

export const ShipmentDescriptionSchema = z
  .string()
  .max(1000)
  .meta({ description: 'Description of the shipment' })
  .meta({ ref: 'shipmentDescription' })

export type ShipmentDescription = z.infer<typeof ShipmentDescriptionSchema>

export const ShipmentFromBodySchema = z
  .strictObject({
    autoStart: z
      .boolean()
      .default(true)
      .meta({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      })
      .exactOptional(),
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the shipment' })
      .exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
    providedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ETA for the shipment' })
      .exactOptional(),
    providedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ETD for the shipment' })
      .exactOptional(),
    ruleIds: z
      .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
      .max(10)
      .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
      .exactOptional(),
    segments: z
      .array(
        z
          .strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Description of the segment' })
              .exactOptional(),
            destination: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Destination location of this segment' }),
            name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
            origin: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Origin location of this segment' }),
            providedEta: z.iso
              .datetime({ offset: true })
              .meta({ description: 'ETA for the segment' })
              .exactOptional(),
            providedEtd: z.iso
              .datetime({ offset: true })
              .meta({ description: 'ETD for the segment' })
              .exactOptional(),
            trackingId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description: 'ID of the tracking device that produces data for this segment',
              })
              .exactOptional(),
            transportMode: z
              .enum(['car', 'truck', 'sea', 'air', 'undefined'])
              .meta({ description: 'Transport mode of the segment' }),
          })
          .meta({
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
          }),
      )
      .min(1)
      .max(20)
      .meta({
        description: 'Array of objects each defining the origin and destination of the segment',
      }),
    subShipment: z
      .boolean()
      .default(false)
      .meta({ description: 'Flag telling if shipment is a subShipment.' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'shipmentFromBody' })

export type ShipmentFromBody = z.infer<typeof ShipmentFromBodySchema>

export const ShipmentFromPlanSchema = z
  .strictObject({
    shipmentDeparture: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
      })
      .exactOptional(),
    shipmentPlanId: z
      .string()
      .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment plan ID' }),
  })
  .meta({
    description: 'Create shipment from an existing shipment plan',
    examples: [
      {
        shipmentDeparture: '2020-10-23T11:40:01Z',
        shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
      },
    ],
  })
  .meta({ ref: 'shipmentFromPlan' })

export type ShipmentFromPlan = z.infer<typeof ShipmentFromPlanSchema>

export const ShipmentIdSchema = z
  .string()
  .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .meta({ description: 'Shipment ID' })
  .meta({ ref: 'shipmentId' })

export type ShipmentId = z.infer<typeof ShipmentIdSchema>

export const ShipmentIdsSchema = z
  .array(
    z
      .string()
      .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment ID' }),
  )
  .meta({ description: 'Array of shipment IDs' })
  .meta({ ref: 'shipmentIds' })

export type ShipmentIds = z.infer<typeof ShipmentIdsSchema>

export const ShipmentNameSchema = z
  .string()
  .max(50)
  .meta({ description: 'Name of the shipment' })
  .meta({ ref: 'shipmentName' })

export type ShipmentName = z.infer<typeof ShipmentNameSchema>

export const ShipmentPlanIdsSchema = z
  .array(
    z
      .string()
      .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .meta({ description: 'Shipment plan ID' }),
  )
  .min(1)
  .max(100)
  .meta({
    description:
      'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
  })
  .meta({ ref: 'shipmentPlanIds' })

export type ShipmentPlanIds = z.infer<typeof ShipmentPlanIdsSchema>

export const ShipmentReportErrorSchema = z
  .object({
    code: z.int().meta({ description: 'An HTTP status code' }),
    details: z
      .any()
      .meta({ description: 'An optional object containing more information about the error' })
      .exactOptional(),
    error: z.string().meta({ description: 'An HTTP error description' }),
    id: z.uuid().meta({ description: 'An error ID that allows you to trace the error details' }),
    message: z
      .string()
      .meta({ description: 'Descriptive text that explains the error' })
      .exactOptional(),
  })
  .meta({ ref: 'shipmentReportError' })

export type ShipmentReportError = z.infer<typeof ShipmentReportErrorSchema>

export const ShipmentReportIdSchema = z
  .string()
  .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .meta({ description: 'Shipment report ID' })
  .meta({ ref: 'shipmentReportId' })

export type ShipmentReportId = z.infer<typeof ShipmentReportIdSchema>

export const ShipmentReportStatusSchema = z
  .enum(['completed', 'failed', 'ongoing', 'pending'])
  .meta({ ref: 'shipmentReportStatus' })

export type ShipmentReportStatus = z.infer<typeof ShipmentReportStatusSchema>

export const ShipmentRulesBodySchema = z
  .strictObject({
    geofenceIds: z
      .array(z.uuid().meta({ description: 'Geofence ID' }))
      .max(15)
      .meta({ description: 'Array of geofence IDs' }),
    ruleIds: z
      .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
      .max(15)
      .meta({ description: 'Array of rule IDs' }),
  })
  .meta({ ref: 'shipmentRulesBody' })

export type ShipmentRulesBody = z.infer<typeof ShipmentRulesBodySchema>

export const ShipmentScheduleCountSchema = z
  .intersection(
    z.object({
      SHIPMENT_DELAYED: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      SHIPMENT_EARLY: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      SHIPMENT_ON_TIME: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: z.literal('shipmentSchedule'),
    }),
    z.object({
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
      total: z
        .number()
        .meta({ description: 'Number of devices associated to the respective rule or rules.' }),
    }),
  )
  .meta({ ref: 'shipmentScheduleCount' })

export type ShipmentScheduleCount = z.infer<typeof ShipmentScheduleCountSchema>

export const ShipmentStatusSchema = z
  .enum(['pending', 'ongoing', 'completed', 'cancelled'])
  .meta({ description: 'Status of the shipment' })
  .meta({ ref: 'shipmentStatus' })

export type ShipmentStatus = z.infer<typeof ShipmentStatusSchema>

export const StartIndexSchema = z
  .int()
  .min(0)
  .default(0)
  .meta({ description: 'Start of returned block from a list. Default 0.' })
  .meta({ ref: 'startIndex' })

export type StartIndex = z.infer<typeof StartIndexSchema>

export const StartedAfterSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
  })
  .meta({ ref: 'startedAfter' })

export type StartedAfter = z.infer<typeof StartedAfterSchema>

export const StartedBeforeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
  })
  .meta({ ref: 'startedBefore' })

export type StartedBefore = z.infer<typeof StartedBeforeSchema>

export const StatusSchema = z
  .enum(['pending', 'ongoing', 'completed', 'cancelled'])
  .meta({ ref: 'status' })

export type Status = z.infer<typeof StatusSchema>

export const StatusResponseJsonSchema = z
  .intersection(
    z.object({
      count: z
        .int()
        .min(0)
        .max(1000)
        .default(1000)
        .meta({ description: 'The number of items in the response.' })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({
          description: 'A token that can be used to retrieve the next page of the response.',
        })
        .exactOptional(),
    }),
    z.object({
      data: z
        .array(
          z.xor([
            z.intersection(
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                timestamp: z
                  .int()
                  .min(2)
                  .max(4102448400000)
                  .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
              }),
              z.object({
                eventSource: z
                  .enum(['attach', 'tamper', 'online'])
                  .meta({ description: 'The event source rule type.\n' }),
                eventType: z.enum(['FALSE_TO_TRUE', 'TRUE_TO_FALSE']),
              }),
            ),
            z.intersection(
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                timestamp: z
                  .int()
                  .min(2)
                  .max(4102448400000)
                  .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
              }),
              z.object({
                eventSource: z
                  .enum(['battery', 'humidity', 'pressure', 'temperature'])
                  .meta({ description: 'The event source rule type.\n' }),
                eventType: z.enum(['BELOW_RANGE', 'IN_RANGE', 'ABOVE_RANGE']),
              }),
            ),
            z.intersection(
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                timestamp: z
                  .int()
                  .min(2)
                  .max(4102448400000)
                  .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
              }),
              z.object({
                eventSource: z
                  .literal('acceleration')
                  .meta({ description: 'The event source: acceleration rule\n' }),
                eventType: z.literal('EVENT'),
              }),
            ),
            z.intersection(
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                timestamp: z
                  .int()
                  .min(2)
                  .max(4102448400000)
                  .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
              }),
              z.object({
                eventSource: z
                  .literal('geofence')
                  .meta({ description: 'The event source: geofence rule\n' }),
                eventType: z.enum(['INSIDE_GEOFENCE', 'OUTSIDE_GEOFENCE']),
              }),
            ),
            z.intersection(
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                timestamp: z
                  .int()
                  .min(2)
                  .max(4102448400000)
                  .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
              }),
              z.object({
                eventSource: z
                  .literal('dwelling')
                  .meta({ description: 'The event source: dwelling rule\n' }),
                eventType: z.enum(['DWELLING_STARTED', 'DWELLING_ENDED']),
                geofenceId: z
                  .uuid()
                  .meta({ description: 'An ID of a geofence that triggered the dwelling event\n' }),
              }),
            ),
            z.intersection(
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                timestamp: z
                  .int()
                  .min(2)
                  .max(4102448400000)
                  .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
              }),
              z.object({
                eventSource: z
                  .literal('detention')
                  .meta({ description: 'The event source: detention rule\n' }),
                eventType: z.enum(['DETENTION_STARTED', 'DETENTION_ENDED']),
              }),
            ),
            z.intersection(
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                timestamp: z
                  .int()
                  .min(2)
                  .max(4102448400000)
                  .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
              }),
              z.object({
                eventSource: z
                  .literal('utilization')
                  .meta({ description: 'The event source: utilization rule\n' }),
                eventType: z.enum(['UTILIZED', 'UNUTILIZED']),
              }),
            ),
            z.object({
              eventSource: z
                .literal('stock')
                .meta({ description: 'The event source: stock rule\n' })
                .exactOptional(),
              eventType: z
                .enum(['OVERSTOCK', 'NORMAL_VOLUME', 'UNDERSTOCK'])
                .meta({
                  description:
                    'The "OVERSTOCK" type - Events are triggered when the number of assets\nis over a maximum stock volume.\n\nThe "UNDERSTOCK" type - Events are triggered when the number of assets\nis under a minimum stock volume.\n\nThe "NORMAL_VOLUME" type - Events are triggered when the number of assets\nis between the minimum stock volume and the maximum stock volume.\n',
                })
                .exactOptional(),
              ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
              timestamp: z
                .int()
                .min(2)
                .max(4102448400000)
                .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' })
                .exactOptional(),
            }),
            z.intersection(
              z.object({
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                timestamp: z
                  .int()
                  .min(2)
                  .max(4102448400000)
                  .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
              }),
              z.object({
                eventSource: z.literal('shipmentSchedule'),
                eventType: z.enum(['SHIPMENT_EARLY', 'SHIPMENT_ON_TIME', 'SHIPMENT_DELAYED']),
                segmentId: z
                  .string()
                  .regex(
                    /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({
                    description: 'An ID of the segment where the schedule deviation was detected\n',
                  }),
                segmentStatus: z
                  .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                  .meta({ description: 'Status of the segment.' }),
              }),
            ),
          ]),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'statusResponseJson' })

export type StatusResponseJson = z.infer<typeof StatusResponseJsonSchema>

export const StorageSchema = z
  .enum(['aliases', 'labels', 'metadata'])
  .meta({ description: 'Which data storage API has the given key and value.' })
  .meta({ ref: 'storage' })

export type Storage = z.infer<typeof StorageSchema>

export const SubShipmentSchema = z
  .boolean()
  .meta({ description: 'Flag telling if shipment is a subShipment.' })
  .meta({ ref: 'subShipment' })

export type SubShipment = z.infer<typeof SubShipmentSchema>

export const SucceededSchema = z
  .int()
  .meta({ description: 'The number of devices for which all planned upload operations succeeded.' })
  .meta({ ref: 'succeeded' })

export type Succeeded = z.infer<typeof SucceededSchema>

export const TagLabelsSchema = z
  .array(z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }))
  .max(10)
  .meta({ description: 'Arbitrary tags to be assigned to the device' })
  .meta({ ref: 'tagLabels' })

export type TagLabels = z.infer<typeof TagLabelsSchema>

export const TelemetrySchema = z
  .object({
    payload: z
      .object({})
      .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
      .exactOptional(),
    position: z
      .object({
        accuracy: z
          .number()
          .min(0)
          .meta({
            description:
              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
          }),
        alt: z
          .number()
          .meta({
            description:
              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
          })
          .exactOptional(),
        altaccuracy: z
          .number()
          .min(0)
          .meta({
            description:
              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
          })
          .exactOptional(),
        confidence: z
          .int()
          .min(50)
          .max(95)
          .meta({
            description:
              'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
          })
          .exactOptional(),
        floor: z
          .object({
            id: z.string().meta({ description: 'The building id' }),
            level: z
              .number()
              .min(-999)
              .max(999)
              .meta({ description: 'The floor in the building in integer format' }),
            name: z.string().meta({ description: 'The building name' }),
          })
          .meta({ description: 'The building where the measurements were taken' })
          .exactOptional(),
        heading: z
          .int()
          .min(0)
          .max(359)
          .meta({
            description:
              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
          })
          .exactOptional(),
        lat: z
          .number()
          .min(-90)
          .max(90)
          .meta({
            description:
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          }),
        lng: z
          .number()
          .min(-180)
          .max(180)
          .meta({
            description:
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          }),
        satellitecount: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
          })
          .exactOptional(),
        speed: z
          .int()
          .min(0)
          .meta({
            description:
              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
          })
          .exactOptional(),
        timestamp: z
          .int()
          .min(2)
          .max(4102448400000)
          .meta({ description: 'Timestamp of the position' })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
          })
          .exactOptional(),
        wlancount: z
          .int()
          .min(1)
          .max(254)
          .meta({
            description:
              "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
          })
          .exactOptional(),
      })
      .meta({ description: 'The device location' })
      .exactOptional(),
    scan: z
      .object({
        bt: z
          .array(
            z
              .object({
                eddystoneId: z
                  .string()
                  .length(24)
                  .meta({
                    description:
                      'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
                  })
                  .exactOptional(),
                iBeaconId: z
                  .string()
                  .length(28)
                  .meta({
                    description:
                      'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
                  })
                  .exactOptional(),
                mac: z
                  .string()
                  .regex(
                    /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                  )
                  .meta({
                    description:
                      'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
                  })
                  .exactOptional(),
                rss: z
                  .int()
                  .min(-128)
                  .max(0)
                  .meta({ description: 'Received signal strength (dBm) at the terminal' }),
                timestamp: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Time of the measurement (UTC)' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
              }),
          )
          .max(128)
          .meta({ description: 'Bluetooth access points' })
          .exactOptional(),
        cdma: z
          .array(
            z
              .object({
                baselat: z
                  .number()
                  .min(-90)
                  .max(90)
                  .meta({ description: 'Base station latitude (Optional)' })
                  .exactOptional(),
                baselng: z
                  .number()
                  .min(-180)
                  .max(180)
                  .meta({ description: 'Base station longitude (Optional)' })
                  .exactOptional(),
                bsid: z.int().min(0).max(65535).meta({ description: 'Base Station ID, BID' }),
                channel: z
                  .int()
                  .min(0)
                  .max(2047)
                  .meta({
                    description:
                      'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
                  })
                  .exactOptional(),
                nid: z.int().min(0).max(65535).meta({ description: 'Network Id, NID' }),
                nmr: z
                  .array(
                    z
                      .object({
                        bsid: z
                          .int()
                          .min(0)
                          .max(65535)
                          .meta({ description: 'Base Station ID (Optional)' })
                          .exactOptional(),
                        channel: z
                          .int()
                          .min(0)
                          .max(2047)
                          .meta({ description: 'CDMA channel frequency' }),
                        frequency: z
                          .int()
                          .min(0)
                          .max(2047)
                          .meta({ description: "Deprecated. Use 'channel' instead." })
                          .exactOptional(),
                        pilotpower: z
                          .int()
                          .min(-142)
                          .max(-49)
                          .meta({
                            description:
                              'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                          })
                          .exactOptional(),
                        pnoffset: z
                          .int()
                          .min(0)
                          .max(511)
                          .meta({ description: 'Pseudonoise offset' }),
                      })
                      .meta({ description: 'CDMA Network measurement' }),
                  )
                  .max(32)
                  .meta({ description: 'CDMA Network measurements (Optional)' })
                  .exactOptional(),
                pilotpower: z
                  .int()
                  .min(-142)
                  .max(-49)
                  .meta({
                    description:
                      'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                  })
                  .exactOptional(),
                pnoffset: z
                  .int()
                  .min(0)
                  .max(511)
                  .meta({
                    description:
                      'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
                  })
                  .exactOptional(),
                rz: z
                  .int()
                  .min(0)
                  .max(4095)
                  .meta({ description: 'Registration zone (Optional)' })
                  .exactOptional(),
                sid: z.int().min(1).max(32767).meta({ description: 'System Id, SID' }),
                timestamp: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
                  .exactOptional(),
              })
              .meta({ description: 'CDMA measurement' }),
          )
          .max(16)
          .meta({ description: 'CDMA cells' })
          .exactOptional(),
        country: z
          .object({ mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }) })
          .meta({
            description:
              'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
          })
          .exactOptional(),
        gps: z
          .object({
            accuracy: z
              .number()
              .min(0)
              .meta({
                description:
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
              }),
            alt: z
              .number()
              .meta({
                description:
                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
              })
              .exactOptional(),
            altaccuracy: z
              .number()
              .min(0)
              .meta({
                description:
                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
              })
              .exactOptional(),
            heading: z
              .int()
              .min(0)
              .max(359)
              .meta({
                description:
                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
              })
              .exactOptional(),
            lat: z
              .number()
              .min(-90)
              .max(90)
              .meta({
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
            lng: z
              .number()
              .min(-180)
              .max(180)
              .meta({
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
            satellitecount: z
              .int()
              .min(1)
              .max(50)
              .meta({
                description:
                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
              })
              .exactOptional(),
            speed: z
              .int()
              .min(0)
              .meta({
                description:
                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
              })
              .exactOptional(),
            timestamp: z
              .int()
              .min(2)
              .max(4102448400000)
              .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' })
              .exactOptional(),
          })
          .meta({
            description:
              "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
          })
          .exactOptional(),
        gsm: z
          .array(
            z
              .object({
                bcch: z
                  .int()
                  .min(0)
                  .max(1023)
                  .meta({
                    description:
                      'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
                  })
                  .exactOptional(),
                bsic: z
                  .int()
                  .min(0)
                  .max(63)
                  .meta({
                    description:
                      'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
                  })
                  .exactOptional(),
                cid: z
                  .int()
                  .min(0)
                  .max(65535)
                  .meta({
                    description:
                      'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
                  }),
                lac: z.int().min(1).max(65535).meta({ description: 'Location Area Code' }),
                mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
                mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
                nmr: z
                  .array(
                    z
                      .object({
                        bcch: z
                          .int()
                          .min(0)
                          .max(1023)
                          .meta({
                            description:
                              'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                          }),
                        bsic: z
                          .int()
                          .min(0)
                          .max(63)
                          .meta({
                            description: 'Base Station Identity Code (for instance, color code)',
                          }),
                        cid: z
                          .int()
                          .min(0)
                          .max(65535)
                          .meta({ description: 'Cell Identifier (Optional)' })
                          .exactOptional(),
                        lac: z
                          .int()
                          .min(1)
                          .max(65535)
                          .meta({ description: 'Location Area Code (Optional)' })
                          .exactOptional(),
                        rxlevel: z
                          .int()
                          .min(-110)
                          .max(-25)
                          .meta({
                            description:
                              'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'GSM Network measurement' }),
                  )
                  .max(16)
                  .meta({ description: 'Network measurements (Optional)' })
                  .exactOptional(),
                rxlevel: z
                  .int()
                  .min(-110)
                  .max(-25)
                  .meta({
                    description:
                      'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                  })
                  .exactOptional(),
                ta: z
                  .int()
                  .min(0)
                  .max(63)
                  .meta({
                    description:
                      'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
                  })
                  .exactOptional(),
                timestamp: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
                  .exactOptional(),
              })
              .meta({ description: 'GSM measurement' }),
          )
          .max(16)
          .meta({ description: 'GSM cells (GERAN)' })
          .exactOptional(),
        lte: z
          .array(
            z
              .object({
                cid: z
                  .int()
                  .min(0)
                  .max(268435455)
                  .meta({
                    description:
                      'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
                  }),
                earfcn: z
                  .int()
                  .min(0)
                  .max(65535)
                  .meta({
                    description:
                      'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
                  })
                  .exactOptional(),
                mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
                mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
                nmr: z
                  .array(
                    z
                      .object({
                        cid: z
                          .int()
                          .min(0)
                          .max(268435455)
                          .meta({ description: 'E-UTRA Cell Identifier (Optional)' })
                          .exactOptional(),
                        earfcn: z
                          .int()
                          .min(0)
                          .max(65535)
                          .meta({ description: 'Evolved Absolute Radio Frequency Channel' }),
                        pci: z
                          .int()
                          .min(0)
                          .max(503)
                          .meta({ description: 'Physical Cell Identity' }),
                        rsrp: z
                          .int()
                          .min(-140)
                          .max(-44)
                          .meta({
                            description:
                              'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                          })
                          .exactOptional(),
                        rsrq: z
                          .number()
                          .min(-19.5)
                          .max(-3)
                          .meta({
                            description:
                              'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'LTE Network measurement' }),
                  )
                  .max(16)
                  .meta({ description: 'Network measurements (Optional)' })
                  .exactOptional(),
                pci: z
                  .int()
                  .min(0)
                  .max(503)
                  .meta({
                    description:
                      'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
                  })
                  .exactOptional(),
                rsrp: z
                  .int()
                  .min(-140)
                  .max(-44)
                  .meta({
                    description:
                      'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                  })
                  .exactOptional(),
                rsrq: z
                  .number()
                  .min(-19.5)
                  .max(-3)
                  .meta({
                    description:
                      'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                  })
                  .exactOptional(),
                ta: z
                  .int()
                  .min(0)
                  .max(1282)
                  .meta({
                    description:
                      'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
                  })
                  .exactOptional(),
                tac: z
                  .int()
                  .min(0)
                  .max(65535)
                  .meta({ description: 'Tracking Area Code (Optional)' })
                  .exactOptional(),
                timestamp: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
                  .exactOptional(),
              })
              .meta({ description: 'LTE measurement' }),
          )
          .max(16)
          .meta({ description: 'LTE cells (E-UTRA, 4G)' })
          .exactOptional(),
        tdscdma: z
          .array(
            z
              .object({
                cellparams: z
                  .int()
                  .min(0)
                  .max(127)
                  .meta({
                    description:
                      'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
                  })
                  .exactOptional(),
                cid: z
                  .int()
                  .min(0)
                  .max(268435455)
                  .meta({
                    description:
                      'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
                  }),
                lac: z
                  .int()
                  .min(1)
                  .max(65535)
                  .meta({ description: 'Location Area Code (Optional)' })
                  .exactOptional(),
                mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
                mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
                nmr: z
                  .array(
                    z
                      .object({
                        cellparams: z
                          .int()
                          .min(0)
                          .max(127)
                          .meta({ description: 'Cell Parameters ID (CDMA Spreading Code ID)' }),
                        cid: z
                          .int()
                          .min(0)
                          .max(268435455)
                          .meta({ description: 'Cell Identifier (uc-id) (Optional)' })
                          .exactOptional(),
                        pathloss: z
                          .int()
                          .min(46)
                          .max(158)
                          .meta({
                            description:
                              'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                          })
                          .exactOptional(),
                        rscp: z
                          .int()
                          .min(-120)
                          .max(-25)
                          .meta({
                            description:
                              'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          })
                          .exactOptional(),
                        uarfcn: z
                          .int()
                          .min(0)
                          .max(16383)
                          .meta({ description: 'Carrier frequency of a UTRA-TDD Serving Cell' }),
                      })
                      .meta({ description: 'TD-SCDMA Network measurement' }),
                  )
                  .max(256)
                  .meta({
                    description:
                      'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                  })
                  .exactOptional(),
                pathloss: z
                  .int()
                  .min(46)
                  .max(158)
                  .meta({
                    description:
                      'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                  })
                  .exactOptional(),
                rscp: z
                  .int()
                  .min(-120)
                  .max(-25)
                  .meta({
                    description:
                      'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                  })
                  .exactOptional(),
                ta: z
                  .int()
                  .min(0)
                  .max(1530)
                  .meta({
                    description:
                      'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
                  })
                  .exactOptional(),
                timestamp: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
                  .exactOptional(),
                uarfcn: z
                  .int()
                  .min(0)
                  .max(16383)
                  .meta({
                    description:
                      'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'TD-SCDMA measurement' }),
          )
          .max(16)
          .meta({ description: 'TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)' })
          .exactOptional(),
        wcdma: z
          .array(
            z
              .object({
                cid: z
                  .int()
                  .min(0)
                  .max(268435455)
                  .meta({
                    description:
                      'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
                  }),
                lac: z
                  .int()
                  .min(1)
                  .max(65535)
                  .meta({ description: 'Location Area Code (Optional)' })
                  .exactOptional(),
                mcc: z.int().min(200).max(999).meta({ description: 'Mobile Country Code' }),
                mnc: z.int().min(0).max(999).meta({ description: 'Mobile Network Code' }),
                nmr: z
                  .array(
                    z
                      .object({
                        cid: z
                          .int()
                          .min(0)
                          .max(268435455)
                          .meta({ description: 'UTRAN Cell Identifier (uc-id) (Optional)' })
                          .exactOptional(),
                        pathloss: z
                          .int()
                          .min(46)
                          .max(158)
                          .meta({ description: 'UTRAN path loss (dB) (Optional).' })
                          .exactOptional(),
                        psc: z
                          .int()
                          .min(0)
                          .max(511)
                          .meta({
                            description:
                              'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                          }),
                        rscp: z
                          .int()
                          .min(-120)
                          .max(-25)
                          .meta({
                            description:
                              'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                          })
                          .exactOptional(),
                        uarfcndl: z
                          .int()
                          .min(0)
                          .max(16383)
                          .meta({ description: 'Downlink frequency of a UTRA-FDD Serving Cell' }),
                      })
                      .meta({ description: 'WCDMA Network measurement' }),
                  )
                  .max(256)
                  .meta({
                    description:
                      'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
                  })
                  .exactOptional(),
                pathloss: z
                  .int()
                  .min(46)
                  .max(158)
                  .meta({ description: 'UTRAN path loss (dB) (Optional).' })
                  .exactOptional(),
                psc: z
                  .int()
                  .min(0)
                  .max(511)
                  .meta({
                    description:
                      'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
                  })
                  .exactOptional(),
                rscp: z
                  .int()
                  .min(-120)
                  .max(-25)
                  .meta({
                    description:
                      'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                  })
                  .exactOptional(),
                timestamp: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Time of the cell measurement (UTC) (Optional)' })
                  .exactOptional(),
                uarfcndl: z
                  .int()
                  .min(0)
                  .max(16383)
                  .meta({
                    description:
                      'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'WCDMA measurement' }),
          )
          .max(16)
          .meta({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' })
          .exactOptional(),
        wlan: z
          .array(
            z
              .object({
                band: z
                  .union([z.literal(2.4), z.literal(3.65), z.literal(5)])
                  .meta({
                    description:
                      'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                  })
                  .exactOptional(),
                mac: z
                  .string()
                  .regex(
                    /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                  )
                  .meta({
                    description:
                      "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                  }),
                powrx: z
                  .int()
                  .min(-128)
                  .max(0)
                  .meta({ description: 'Received signal level (dBm) at the terminal (Optional)' })
                  .exactOptional(),
                timestamp: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Time of the wlan measurement (UTC) (Optional)' })
                  .exactOptional(),
              })
              .meta({ description: 'WLAN measurement' }),
          )
          .max(128)
          .meta({ description: 'WLAN access points' })
          .exactOptional(),
      })
      .meta({ description: 'Radio measurements used for positioning or radio map contribution.\n' })
      .exactOptional(),
    system: z
      .object({
        client: z
          .object({
            accelerometerSensorRange: z
              .array(z.int().min(-1000).max(1000))
              .max(5)
              .meta({
                description:
                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
              })
              .exactOptional(),
            diagnosticscode: z
              .number()
              .meta({ description: 'Device diagnostics code.' })
              .exactOptional(),
            diskquota: z
              .number()
              .min(0)
              .meta({ description: 'Available disk quota in kilobytes.' })
              .exactOptional(),
            firmware: z
              .string()
              .min(1)
              .max(150)
              .meta({ description: 'Device firmware version information' })
              .exactOptional(),
            hasAccelerometerSensor: z
              .boolean()
              .meta({ description: 'True if a device has a sensor to measure acceleration.' })
              .exactOptional(),
            hasAttachSensor: z
              .boolean()
              .meta({
                description:
                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
              })
              .exactOptional(),
            hasHumiditySensor: z
              .boolean()
              .meta({ description: 'True if a device has a sensor to measure humidity.' })
              .exactOptional(),
            hasNoBattery: z
              .boolean()
              .meta({ description: 'False if a device has a battery.' })
              .exactOptional(),
            hasPressureSensor: z
              .boolean()
              .meta({ description: 'True if a device has a sensor to measure pressure.' })
              .exactOptional(),
            hasTamperSensor: z
              .boolean()
              .meta({
                description: 'True if a device has a sensor to detect if device is disassembled.',
              })
              .exactOptional(),
            hasTemperatureSensor: z
              .boolean()
              .meta({ description: 'True if a device has a sensor to measure temperature.' })
              .exactOptional(),
            homenetwork: z
              .array(
                z
                  .object({
                    mcc: z
                      .int()
                      .min(200)
                      .max(999)
                      .meta({ description: 'Mobile Country Code' })
                      .exactOptional(),
                    mnc: z
                      .int()
                      .min(0)
                      .max(999)
                      .meta({ description: 'Mobile Network Code' })
                      .exactOptional(),
                    nid: z
                      .int()
                      .min(0)
                      .max(65535)
                      .meta({ description: 'Network Id, NID' })
                      .exactOptional(),
                    sid: z
                      .int()
                      .min(1)
                      .max(32767)
                      .meta({ description: 'System Id, SID' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                  }),
              )
              .max(2)
              .meta({
                description:
                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
              })
              .exactOptional(),
            manufacturer: z
              .string()
              .min(2)
              .max(50)
              .meta({ description: 'Manufacturer of the device (hardware)' })
              .exactOptional(),
            model: z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Model of the device (hardware)' })
              .exactOptional(),
            modules: z
              .array(
                z
                  .object({
                    firmwareVersion: z
                      .string()
                      .min(3)
                      .max(60)
                      .meta({ description: 'Installed firmware version' })
                      .exactOptional(),
                    manufacturer: z
                      .string()
                      .min(2)
                      .max(50)
                      .meta({ description: 'Manufacturer name' })
                      .exactOptional(),
                    model: z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({ description: 'Model or chip name' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Software information of an updateable chip.' }),
              )
              .max(10)
              .meta({ description: 'Software information of all updateable chips.' })
              .exactOptional(),
            name: z
              .string()
              .min(3)
              .max(50)
              .meta({ description: 'Name of the client software accessing the HERE API' })
              .exactOptional(),
            platform: z
              .string()
              .min(3)
              .max(50)
              .meta({
                description:
                  'Software platform information of the device, for example operating system name and version.',
              })
              .exactOptional(),
            version: z
              .string()
              .min(3)
              .max(60)
              .meta({
                description:
                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
              })
              .exactOptional(),
          })
          .meta({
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
          })
          .exactOptional(),
        iccid: z
          .string()
          .min(18)
          .max(22)
          .meta({ description: 'SIM card integrated circuit card identifier (ICCID)' })
          .exactOptional(),
        imsi: z
          .string()
          .regex(/^[0-9]{1,15}$/)
          .meta({
            description: "The IMSI of the device's SIM card.\n",
            examples: ['123456789012345'],
          })
          .exactOptional(),
        mode: z
          .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
          .meta({
            description:
              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
          })
          .exactOptional(),
        phoneNumber: z
          .string()
          .regex(/^\+[1-9]\d{1,14}$/)
          .meta({
            description:
              'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
            examples: ['+491234567890'],
          })
          .exactOptional(),
        reportedSensorData: z
          .object({
            accelerationG: z
              .number()
              .min(-100)
              .max(100)
              .meta({ description: 'A g-force value of acceleration.' })
              .exactOptional(),
            batteryIsCharging: z
              .boolean()
              .meta({ description: 'True if device battery is charging.' })
              .exactOptional(),
            batteryLevel: z
              .int()
              .min(0)
              .max(100)
              .meta({ description: 'A value of percentage battery level.' })
              .exactOptional(),
            deviceIsAttached: z
              .boolean()
              .meta({ description: 'True if device is attached to an object.' })
              .exactOptional(),
            deviceIsStationary: z
              .boolean()
              .meta({ description: "True if device hasn't detected movement." })
              .exactOptional(),
            deviceIsTampered: z
              .boolean()
              .meta({ description: 'True if device is tampered.' })
              .exactOptional(),
            pressureHpa: z
              .number()
              .min(300)
              .max(1500)
              .meta({ description: 'A value of pressure in hectopascal.' })
              .exactOptional(),
            relativeHumidity: z
              .number()
              .min(0)
              .max(100)
              .meta({ description: 'A value of relative humidity in percent.' })
              .exactOptional(),
            temperatureC: z
              .number()
              .min(-70)
              .max(100)
              .meta({ description: 'A value of temperature in celcius.' })
              .exactOptional(),
            tiltDegree: z
              .number()
              .meta({ description: 'A value of tilt in degrees.' })
              .exactOptional(),
          })
          .meta({ description: 'The last known device sensor data reported by the device.\n' })
          .exactOptional(),
        stateVersion: z
          .int()
          .min(0)
          .meta({
            description:
              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
      })
      .exactOptional(),
    timestamp: z
      .int()
      .min(2)
      .max(4102448400000)
      .meta({
        description:
          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
      }),
  })
  .meta({ ref: 'telemetry' })

export type Telemetry = z.infer<typeof TelemetrySchema>

export const TimestampValueSchema = z
  .object({
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of the beginning of the interval\n' }),
    value: z
      .number()
      .meta({
        description:
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      }),
  })
  .meta({ ref: 'timestampValue' })

export type TimestampValue = z.infer<typeof TimestampValueSchema>

export const TotalSchema = z
  .int()
  .min(0)
  .default(0)
  .meta({ description: 'Total number of elements that can be received with current query.' })
  .meta({ ref: 'total' })

export type Total = z.infer<typeof TotalSchema>

export const TotalAddedDevicesSchema = z
  .object({
    totalAddedDevices: z
      .int()
      .min(0)
      .meta({ description: 'Number of external devices added to the connector.' }),
  })
  .meta({ ref: 'totalAddedDevices' })

export type TotalAddedDevices = z.infer<typeof TotalAddedDevicesSchema>

export const TotalDevicesSchema = z
  .int()
  .meta({ description: 'The total number of devices to be uploaded in this job.' })
  .meta({ ref: 'totalDevices' })

export type TotalDevices = z.infer<typeof TotalDevicesSchema>

export const TrackingIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({
    description:
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
  })
  .meta({ ref: 'trackingId' })

export type TrackingId = z.infer<typeof TrackingIdSchema>

export const TrackingIdOrShipmentIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({
    description:
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
  })
  .meta({ ref: 'trackingIdOrShipmentId' })

export type TrackingIdOrShipmentId = z.infer<typeof TrackingIdOrShipmentIdSchema>

export const TrackingIdValueSchema = z
  .object({
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'Tracking ID on which the `value` is calculated\n' }),
    value: z
      .number()
      .meta({
        description:
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      }),
  })
  .meta({ ref: 'trackingIdValue' })

export type TrackingIdValue = z.infer<typeof TrackingIdValueSchema>

export const TrackingIdsSchema = z
  .array(
    z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
  )
  .min(1)
  .max(50)
  .meta({ description: 'Array of tracking IDs (external IDs are also permitted here)' })
  .meta({ ref: 'trackingIds' })

export type TrackingIds = z.infer<typeof TrackingIdsSchema>

export const TrainingResponseSchema = z
  .object({
    trainingStatus: z.object({
      metadata: z
        .object({
          coordinate: z
            .object({
              lat: z
                .number()
                .min(-90)
                .max(90)
                .meta({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
              lng: z
                .number()
                .min(-180)
                .max(180)
                .meta({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
            })
            .meta({ description: 'Training data position' })
            .exactOptional(),
          timestamp: z
            .int()
            .min(2)
            .max(4102448400000)
            .meta({ description: 'Training data timestamp' })
            .exactOptional(),
          trackingId: z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            })
            .exactOptional(),
          usedWlanApCount: z
            .number()
            .meta({ description: 'The number of WLAN access point used in training' }),
        })
        .exactOptional(),
      trained: z.boolean().meta({ description: 'True if the POI geofence is trained' }),
    }),
  })
  .meta({ ref: 'trainingResponse' })

export type TrainingResponse = z.infer<typeof TrainingResponseSchema>

export const TrainingTestResponseSchema = z
  .object({
    metadata: z
      .object({
        coordinate: z
          .object({
            lat: z
              .number()
              .min(-90)
              .max(90)
              .meta({
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
            lng: z
              .number()
              .min(-180)
              .max(180)
              .meta({
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
          })
          .meta({ description: 'Training data position' })
          .exactOptional(),
        timestamp: z
          .int()
          .min(2)
          .max(4102448400000)
          .meta({ description: 'Training data timestamp' })
          .exactOptional(),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          })
          .exactOptional(),
        usedWlanApCount: z
          .number()
          .meta({ description: 'The number of WLAN access point used in training' }),
      })
      .exactOptional(),
    reason: z.string().exactOptional(),
    success: z.boolean(),
  })
  .meta({ ref: 'trainingTestResponse' })

export type TrainingTestResponse = z.infer<typeof TrainingTestResponseSchema>

export const TransitionSchema = z
  .strictObject({
    geofence: z
      .xor([
        z.object({
          definition: z
            .object({
              center: z
                .object({
                  lat: z
                    .number()
                    .min(-90)
                    .max(90)
                    .meta({
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                  lng: z
                    .number()
                    .min(-180)
                    .max(180)
                    .meta({
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                })
                .meta({ description: 'The coordinates of the center point of the circle.' }),
              floor: z
                .object({
                  id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                  level: z
                    .number()
                    .min(-999)
                    .max(999)
                    .meta({ description: 'The floor of the geofence in integer format' })
                    .exactOptional(),
                  name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                })
                .meta({ description: 'The building associated with the geofence' })
                .exactOptional(),
              radius: z
                .number()
                .min(0)
                .meta({ description: 'The radius of the circle in meters.' }),
            })
            .meta({ description: 'An object that defines the area of a circular geofence' }),
          description: z
            .string()
            .max(1000)
            .meta({
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            })
            .exactOptional(),
          name: z
            .string()
            .max(50)
            .meta({ description: 'A human-readable name of the geofence.' })
            .exactOptional(),
          type: z.literal('circle').meta({ description: 'The geofence type.' }),
        }),
        z.object({
          definition: z
            .object({
              floor: z
                .object({
                  id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                  level: z
                    .number()
                    .min(-999)
                    .max(999)
                    .meta({ description: 'The floor of the geofence in integer format' })
                    .exactOptional(),
                  name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                })
                .meta({ description: 'The building associated with the geofence' })
                .exactOptional(),
              points: z
                .array(
                  z.object({
                    lat: z
                      .number()
                      .min(-90)
                      .max(90)
                      .meta({
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                    lng: z
                      .number()
                      .min(-180)
                      .max(180)
                      .meta({
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                  }),
                )
                .min(3)
                .max(10)
                .meta({
                  description:
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                }),
            })
            .meta({ description: 'An object that defines the area of a polygonal geofence.' }),
          description: z
            .string()
            .max(1000)
            .meta({
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            })
            .exactOptional(),
          name: z
            .string()
            .max(50)
            .meta({ description: 'A human-readable name of the geofence.' })
            .exactOptional(),
          type: z.literal('polygon').meta({ description: 'The geofence type.' }),
        }),
        z.object({
          definition: z
            .object({
              floor: z
                .object({
                  id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                  level: z
                    .number()
                    .min(-999)
                    .max(999)
                    .meta({ description: 'The floor of the geofence in integer format' })
                    .exactOptional(),
                  name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                })
                .meta({ description: 'The building associated with the geofence' })
                .exactOptional(),
              location: z
                .object({
                  address: z
                    .string()
                    .min(1)
                    .max(255)
                    .meta({ description: 'Address' })
                    .exactOptional(),
                  country: z
                    .string()
                    .min(1)
                    .max(255)
                    .meta({ description: 'Country' })
                    .exactOptional(),
                  position: z
                    .object({
                      lat: z
                        .number()
                        .min(-90)
                        .max(90)
                        .meta({
                          description:
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        }),
                      lng: z
                        .number()
                        .min(-180)
                        .max(180)
                        .meta({
                          description:
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        }),
                    })
                    .meta({ description: 'Coordinates for visualization purposes' })
                    .exactOptional(),
                  room: z
                    .string()
                    .min(1)
                    .max(100)
                    .meta({ description: 'The room ID' })
                    .exactOptional(),
                })
                .meta({ description: 'Details of the geofence location' })
                .exactOptional(),
            })
            .meta({ description: 'An object that defines the area of a POI geofence.' })
            .exactOptional(),
          description: z
            .string()
            .max(1000)
            .meta({
              description:
                'A description of the area that the geofence encloses and the purpose of the geofence.',
            })
            .exactOptional(),
          name: z
            .string()
            .max(50)
            .meta({ description: 'A human-readable name of the geofence.' })
            .exactOptional(),
          type: z.literal('poi').meta({ description: 'The geofence type.' }),
        }),
      ])
      .exactOptional(),
    geofenceId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
    inOut: z.enum(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE']),
    notificationStatus: z.enum(['SENT', 'NOT_SENT']),
    timestamp: z
      .int()
      .min(2)
      .max(4102448400000)
      .meta({ description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.' }),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
  })
  .meta({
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
  })
  .meta({ ref: 'transition' })

export type Transition = z.infer<typeof TransitionSchema>

export const TransportModeSchema = z
  .enum(['car', 'truck', 'sea', 'air', 'undefined'])
  .meta({ description: 'Transport mode of the segment' })
  .meta({ ref: 'transportMode' })

export type TransportMode = z.infer<typeof TransportModeSchema>

export const TypeSchema = z
  .enum(['create', 'delete'])
  .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
  .meta({ ref: 'type' })

export type Type = z.infer<typeof TypeSchema>

export const TypeLabelSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({
    description:
      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
  })
  .meta({ ref: 'typeLabel' })

export type TypeLabel = z.infer<typeof TypeLabelSchema>

export const UnclaimOnlySchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
  })
  .meta({ ref: 'unclaimOnly' })

export type UnclaimOnly = z.infer<typeof UnclaimOnlySchema>

export const UpdateResponseSchema = z
  .strictObject({
    status: z
      .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
      .meta({ description: 'Status of the bulk upload.' })
      .exactOptional(),
  })
  .meta({ ref: 'updateResponse' })

export type UpdateResponse = z.infer<typeof UpdateResponseSchema>

export const UpdateSegmentBodySchema = z
  .strictObject({
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the segment' })
      .exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
    providedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ETA for the segment' })
      .exactOptional(),
    providedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ETD for the segment' })
      .exactOptional(),
    status: z
      .enum(['pending', 'ongoing', 'completed', 'cancelled'])
      .meta({ description: 'Status of the segment' })
      .exactOptional(),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'ID of the tracking device that produces data for the segment' })
      .exactOptional(),
    transportMode: z
      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
      .meta({ description: 'Transport mode of the segment' })
      .exactOptional(),
  })
  .meta({
    description: 'A segment of a shipment.',
    examples: [
      {
        description: 'From factory to port',
        name: 'Truck transport',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
    ],
  })
  .meta({ ref: 'updateSegmentBody' })

export type UpdateSegmentBody = z.infer<typeof UpdateSegmentBodySchema>

export const UpdateSegmentPlanBodySchema = z
  .strictObject({
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the segment' })
      .exactOptional(),
    durationS: z.int().min(0).meta({ description: 'Segment duration in seconds.' }).exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
    trackingId: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'ID of the tracking device that produces data for this segment' })
      .exactOptional(),
    transportMode: z
      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
      .meta({ description: 'Transport mode of the segment' })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'updateSegmentPlanBody' })

export type UpdateSegmentPlanBody = z.infer<typeof UpdateSegmentPlanBodySchema>

export const UpdateShipmentBodySchema = z
  .strictObject({
    autoStart: z
      .boolean()
      .meta({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      })
      .exactOptional(),
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the shipment' })
      .exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
    providedEta: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ETA for the shipment' })
      .exactOptional(),
    providedEtd: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ETD for the shipment' })
      .exactOptional(),
    ruleIds: z
      .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
      .max(10)
      .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
      .exactOptional(),
    segments: z
      .array(
        z
          .strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Description of the segment' })
              .exactOptional(),
            destination: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Destination location of this segment' }),
            name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
            origin: z
              .string()
              .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Origin location of this segment' }),
            providedEta: z.iso
              .datetime({ offset: true })
              .meta({ description: 'ETA for the segment' })
              .exactOptional(),
            providedEtd: z.iso
              .datetime({ offset: true })
              .meta({ description: 'ETD for the segment' })
              .exactOptional(),
            trackingId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description: 'ID of the tracking device that produces data for this segment',
              })
              .exactOptional(),
            transportMode: z
              .enum(['car', 'truck', 'sea', 'air', 'undefined'])
              .meta({ description: 'Transport mode of the segment' }),
          })
          .meta({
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
          }),
      )
      .min(1)
      .max(20)
      .meta({
        description: 'Array of objects each defining the origin and destination of the segment',
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'ongoing', 'completed', 'cancelled'])
      .meta({ description: 'Status of the shipment' })
      .exactOptional(),
    subShipment: z
      .boolean()
      .meta({ description: 'Flag telling if shipment is a subShipment.' })
      .exactOptional(),
  })
  .meta({ description: 'Body for updating a shipment' })
  .meta({ ref: 'updateShipmentBody' })

export type UpdateShipmentBody = z.infer<typeof UpdateShipmentBodySchema>

export const UpdateShipmentPlanBodySchema = z
  .strictObject({
    autoStart: z
      .boolean()
      .meta({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      })
      .exactOptional(),
    description: z
      .string()
      .max(1000)
      .meta({ description: 'Description of the shipment' })
      .exactOptional(),
    name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
    ruleIds: z
      .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
      .max(10)
      .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
      .exactOptional(),
    subShipment: z
      .boolean()
      .meta({ description: 'Flag telling if shipment is a subShipment.' })
      .exactOptional(),
  })
  .meta({ description: 'Body for updating a shipment plan' })
  .meta({ ref: 'updateShipmentPlanBody' })

export type UpdateShipmentPlanBody = z.infer<typeof UpdateShipmentPlanBodySchema>

export const UpdateStatusRequestBodySchema = z
  .strictObject({ action: z.enum(['cancel', 'acknowledge']) })
  .meta({ ref: 'updateStatusRequestBody' })

export type UpdateStatusRequestBody = z.infer<typeof UpdateStatusRequestBodySchema>

export const UtilizationCountSchema = z
  .intersection(
    z.object({
      UNUTILIZED: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      UTILIZED: z
        .number()
        .meta({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: z.literal('utilization'),
    }),
    z.object({
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
      total: z
        .number()
        .meta({ description: 'Number of devices associated to the respective rule or rules.' }),
    }),
  )
  .meta({ ref: 'utilizationCount' })

export type UtilizationCount = z.infer<typeof UtilizationCountSchema>

export const ValueSchema = z
  .number()
  .meta({
    description:
      'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
  })
  .meta({ ref: 'value' })

export type Value = z.infer<typeof ValueSchema>

export const ValueCountSchema = z
  .intersection(
    z.object({
      EVENT: z.number().meta({ description: 'Number of devices currently in this event state.\n' }),
      eventSource: z.literal('acceleration'),
    }),
    z.object({
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }).exactOptional(),
      total: z
        .number()
        .meta({ description: 'Number of devices associated to the respective rule or rules.' }),
    }),
  )
  .meta({ ref: 'valueCount' })

export type ValueCount = z.infer<typeof ValueCountSchema>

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
