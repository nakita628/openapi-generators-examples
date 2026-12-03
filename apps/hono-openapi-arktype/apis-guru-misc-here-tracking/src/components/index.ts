import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AbortFlagSchema = type('boolean')
  .describe('Flag telling if the data upload should be aborted')
  .configure({ ref: 'abortFlag' })

export type AbortFlag = typeof AbortFlagSchema.infer

export const AddConnectorExternalDevicesSchema = type(
  type(
    type({
      'enabled?': type('boolean').describe(
        'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
      ),
      externalDeviceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'externalDeviceInfo?': type({}).describe(
        'Other extra information related to the external device or shipment ID.',
      ),
      '+': 'reject',
    }),
  ).array(),
)
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'addConnectorExternalDevices' })

export type AddConnectorExternalDevices = typeof AddConnectorExternalDevicesSchema.infer

export const AddDevicesRequestBodySchema = type(
  type(
    type(
      type(
        type({
          'areaBased?': type('boolean').describe(
            'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
          ),
          'distanceM?': type('number >= 0').describe(
            'Send an update if the device has moved farther than the specified distance in meters',
          ),
          'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
            .and(type('unknown[] <= 10'))
            .describe('Geofence IDs to be associated with the device'),
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The name of the device. Must be unique within a project.'),
          'rules?': type(
            type(type('string.uuid').describe('An ID of a rule or a sensor rule')).array(),
          )
            .and(type('unknown[] <= 10'))
            .describe('Rule or sensor rule IDs to be associated with the device'),
          'sampleMs?': type('number >= 0').describe(
            'The rate at which to sample signals in milliseconds',
          ),
          'sendMs?': type('number >= 0').describe(
            'The rate at which to send sample results in milliseconds',
          ),
          'tags?': type(
            type(type('string').describe('Arbitrary tag to be assigned to the device')).array(),
          )
            .and(type('unknown[] <= 10'))
            .describe('Arbitrary tags to be assigned to the device'),
          'type?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
            ),
          '+': 'reject',
        }),
      ).or(
        type({
          'areaBased?': type('boolean').describe(
            'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
          ),
          deviceId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Device ID of a provisioned device'),
          'distanceM?': type('number >= 0').describe(
            'Send an update if the device has moved farther than the specified distance in meters',
          ),
          'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
            .and(type('unknown[] <= 10'))
            .describe('Geofence IDs to be associated with the device'),
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The name of the device. Must be unique within a project.'),
          'rules?': type(
            type(type('string.uuid').describe('An ID of a rule or a sensor rule')).array(),
          )
            .and(type('unknown[] <= 10'))
            .describe('Rule or sensor rule IDs to be associated with the device'),
          'sampleMs?': type('number >= 0').describe(
            'The rate at which to sample signals in milliseconds',
          ),
          'sendMs?': type('number >= 0').describe(
            'The rate at which to send sample results in milliseconds',
          ),
          'tags?': type(
            type(type('string').describe('Arbitrary tag to be assigned to the device')).array(),
          )
            .and(type('unknown[] <= 10'))
            .describe('Arbitrary tags to be assigned to the device'),
          'type?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
            ),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        'areaBased?': type('boolean').describe(
          'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
        ),
        'distanceM?': type('number >= 0').describe(
          'Send an update if the device has moved farther than the specified distance in meters',
        ),
        externalId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Virtual device external ID, only present when the device is virtual'),
        'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
          .and(type('unknown[] <= 10'))
          .describe('Geofence IDs to be associated with the device'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the device. Must be unique within a project.'),
        'rules?': type(
          type(type('string.uuid').describe('An ID of a rule or a sensor rule')).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('Rule or sensor rule IDs to be associated with the device'),
        'sampleMs?': type('number >= 0').describe(
          'The rate at which to sample signals in milliseconds',
        ),
        'sendMs?': type('number >= 0').describe(
          'The rate at which to send sample results in milliseconds',
        ),
        'tags?': type(
          type(type('string').describe('Arbitrary tag to be assigned to the device')).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('Arbitrary tags to be assigned to the device'),
        'type?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
          ),
        '+': 'reject',
      }),
    ),
  ).or(
    type({
      'areaBased?': type('boolean').describe(
        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
      ),
      connectorId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Identifier of the connector.'),
      'distanceM?': type('number >= 0').describe(
        'Send an update if the device has moved farther than the specified distance in meters',
      ),
      externalDeviceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Identifier of the device on the external cloud.'),
      'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
        .and(type('unknown[] <= 10'))
        .describe('Geofence IDs to be associated with the device'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the device. Must be unique within a project.'),
      'rules?': type(type(type('string.uuid').describe('An ID of a rule or a sensor rule')).array())
        .and(type('unknown[] <= 10'))
        .describe('Rule or sensor rule IDs to be associated with the device'),
      'sampleMs?': type('number >= 0').describe(
        'The rate at which to sample signals in milliseconds',
      ),
      'sendMs?': type('number >= 0').describe(
        'The rate at which to send sample results in milliseconds',
      ),
      'tags?': type(
        type(type('string').describe('Arbitrary tag to be assigned to the device')).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('Arbitrary tags to be assigned to the device'),
      'type?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
        ),
      '+': 'reject',
    }),
  ),
)
  .array()
  .configure({ ref: 'addDevicesRequestBody' })

export type AddDevicesRequestBody = typeof AddDevicesRequestBodySchema.infer

export const AddDevicesRequestBodyExternalCloudVariantSchema = type({
  'areaBased?': type('boolean').describe(
    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
  ),
  connectorId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Identifier of the connector.'),
  'distanceM?': type('number >= 0').describe(
    'Send an update if the device has moved farther than the specified distance in meters',
  ),
  externalDeviceId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Identifier of the device on the external cloud.'),
  'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
    .and(type('unknown[] <= 10'))
    .describe('Geofence IDs to be associated with the device'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the device. Must be unique within a project.'),
  'rules?': type(type(type('string.uuid').describe('An ID of a rule or a sensor rule')).array())
    .and(type('unknown[] <= 10'))
    .describe('Rule or sensor rule IDs to be associated with the device'),
  'sampleMs?': type('number >= 0').describe('The rate at which to sample signals in milliseconds'),
  'sendMs?': type('number >= 0').describe(
    'The rate at which to send sample results in milliseconds',
  ),
  'tags?': type(type(type('string').describe('Arbitrary tag to be assigned to the device')).array())
    .and(type('unknown[] <= 10'))
    .describe('Arbitrary tags to be assigned to the device'),
  'type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
    ),
  '+': 'reject',
}).configure({ ref: 'addDevicesRequestBodyExternalCloudVariant' })

export type AddDevicesRequestBodyExternalCloudVariant =
  typeof AddDevicesRequestBodyExternalCloudVariantSchema.infer

export const AddDevicesRequestBodyExternalDeviceVariantSchema = type({
  'areaBased?': type('boolean').describe(
    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
  ),
  'distanceM?': type('number >= 0').describe(
    'Send an update if the device has moved farther than the specified distance in meters',
  ),
  externalId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Virtual device external ID, only present when the device is virtual'),
  'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
    .and(type('unknown[] <= 10'))
    .describe('Geofence IDs to be associated with the device'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the device. Must be unique within a project.'),
  'rules?': type(type(type('string.uuid').describe('An ID of a rule or a sensor rule')).array())
    .and(type('unknown[] <= 10'))
    .describe('Rule or sensor rule IDs to be associated with the device'),
  'sampleMs?': type('number >= 0').describe('The rate at which to sample signals in milliseconds'),
  'sendMs?': type('number >= 0').describe(
    'The rate at which to send sample results in milliseconds',
  ),
  'tags?': type(type(type('string').describe('Arbitrary tag to be assigned to the device')).array())
    .and(type('unknown[] <= 10'))
    .describe('Arbitrary tags to be assigned to the device'),
  'type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
    ),
  '+': 'reject',
}).configure({ ref: 'addDevicesRequestBodyExternalDeviceVariant' })

export type AddDevicesRequestBodyExternalDeviceVariant =
  typeof AddDevicesRequestBodyExternalDeviceVariantSchema.infer

export const AddDevicesRequestBodyProvisionedVariantSchema = type({
  'areaBased?': type('boolean').describe(
    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
  ),
  deviceId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Device ID of a provisioned device'),
  'distanceM?': type('number >= 0').describe(
    'Send an update if the device has moved farther than the specified distance in meters',
  ),
  'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
    .and(type('unknown[] <= 10'))
    .describe('Geofence IDs to be associated with the device'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the device. Must be unique within a project.'),
  'rules?': type(type(type('string.uuid').describe('An ID of a rule or a sensor rule')).array())
    .and(type('unknown[] <= 10'))
    .describe('Rule or sensor rule IDs to be associated with the device'),
  'sampleMs?': type('number >= 0').describe('The rate at which to sample signals in milliseconds'),
  'sendMs?': type('number >= 0').describe(
    'The rate at which to send sample results in milliseconds',
  ),
  'tags?': type(type(type('string').describe('Arbitrary tag to be assigned to the device')).array())
    .and(type('unknown[] <= 10'))
    .describe('Arbitrary tags to be assigned to the device'),
  'type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
    ),
  '+': 'reject',
}).configure({ ref: 'addDevicesRequestBodyProvisionedVariant' })

export type AddDevicesRequestBodyProvisionedVariant =
  typeof AddDevicesRequestBodyProvisionedVariantSchema.infer

export const AddDevicesRequestBodyUnprovisionedVariantSchema = type({
  'areaBased?': type('boolean').describe(
    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
  ),
  'distanceM?': type('number >= 0').describe(
    'Send an update if the device has moved farther than the specified distance in meters',
  ),
  'geofences?': type(type(type('string.uuid').describe('Geofence ID')).array())
    .and(type('unknown[] <= 10'))
    .describe('Geofence IDs to be associated with the device'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the device. Must be unique within a project.'),
  'rules?': type(type(type('string.uuid').describe('An ID of a rule or a sensor rule')).array())
    .and(type('unknown[] <= 10'))
    .describe('Rule or sensor rule IDs to be associated with the device'),
  'sampleMs?': type('number >= 0').describe('The rate at which to sample signals in milliseconds'),
  'sendMs?': type('number >= 0').describe(
    'The rate at which to send sample results in milliseconds',
  ),
  'tags?': type(type(type('string').describe('Arbitrary tag to be assigned to the device')).array())
    .and(type('unknown[] <= 10'))
    .describe('Arbitrary tags to be assigned to the device'),
  'type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
    ),
  '+': 'reject',
}).configure({ ref: 'addDevicesRequestBodyUnprovisionedVariant' })

export type AddDevicesRequestBodyUnprovisionedVariant =
  typeof AddDevicesRequestBodyUnprovisionedVariantSchema.infer

export const AddressSchema = type({
  'city?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('City'),
  'country?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Country'),
  'postalCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('Postal code'),
  'state?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('State'),
  'street?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Street address'),
})
  .describe('Location address.')
  .configure({ ref: 'address' })

export type Address = typeof AddressSchema.infer

export const AreaBasedSchema = type('boolean')
  .describe(
    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
  )
  .configure({ ref: 'areaBased' })

export type AreaBased = typeof AreaBasedSchema.infer

export const AssociationConfigSchema = type({
  geofenceIds: type(type(type('string.uuid').describe('Geofence ID')).array())
    .and(type('unknown[] <= 15'))
    .describe('Array of geofence IDs'),
  ruleIds: type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
    .and(type('unknown[] <= 15'))
    .describe('Array of rule IDs'),
  '+': 'reject',
}).configure({ ref: 'associationConfig' })

export type AssociationConfig = typeof AssociationConfigSchema.infer

export const AutoStartSchema = type('boolean')
  .describe(
    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
  )
  .configure({ ref: 'autoStart' })

export type AutoStart = typeof AutoStartSchema.infer

export const AvailableDriversInfoSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      'autoProvisionCallbackDevices?': type('boolean').describe(
        'If true, it indicates that this one is a self-provisioning callback driver.',
      ),
      driverId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Identifier of the driver.'),
      driverSyncMethod: type("'push' | 'pull' | 'none'").describe('Driver synchronization method'),
      driverType: type("'tracker-device' | 'transporter' | 'internal'").describe('Driver type.'),
      externalCloudInfoSchema: type(
        type({
          'hidden?': type('boolean').describe('Indicates whether cloud info parameter is hidden.'),
          key: type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('Key of external cloud info parameter.'),
          label: type('string').describe('Label of external cloud info parameter.'),
        }),
      ).array(),
      provider: type('string').describe(
        'Name/description of the external cloud that the driver represents.\n',
      ),
      strategy: type({
        'managerId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Identifier of the manager.'),
        'name?': type('string').describe('A strategy name'),
      }),
      version: type('number.integer').describe('Version number of the driver.'),
      '+': 'reject',
    }),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  '+': 'reject',
}).configure({ ref: 'availableDriversInfo' })

export type AvailableDriversInfo = typeof AvailableDriversInfoSchema.infer

export const BatchCreateBodySchema = type({
  geofenceIds: type(type(type('string.uuid').describe('Geofence ID')).array())
    .and(type('unknown[] <= 15'))
    .describe('Array of geofence IDs'),
  ruleIds: type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
    .and(type('unknown[] <= 15'))
    .describe('Array of rule IDs'),
  '+': 'reject',
})
  .describe(
    'Body containing arrays of ruleIds and geofenceIds to associate with the shipment or device.',
  )
  .configure({ ref: 'batchCreateBody' })

export type BatchCreateBody = typeof BatchCreateBodySchema.infer

export const BatchDeleteBodySchema = type({
  geofenceIds: type(type(type('string.uuid').describe('Geofence ID')).array())
    .and(type('unknown[] <= 15'))
    .describe('Array of geofence IDs'),
  ruleIds: type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
    .and(type('unknown[] <= 15'))
    .describe('Array of rule IDs'),
  '+': 'reject',
})
  .describe(
    'Body containing arrays of ruleIds and geofenceIds to disassociate from the shipment or device.',
  )
  .configure({ ref: 'batchDeleteBody' })

export type BatchDeleteBody = typeof BatchDeleteBodySchema.infer

export const BatchProvisionedAndClaimedDeviceSchema = type({
  deviceId: type('string').describe(
    'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
  ),
  'deviceSecret?': type('string').describe(
    'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
  ),
  'externalId?': type('string').describe(
    'Virtual device external ID, only present when provisioning virtual devices.',
  ),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    ),
  '+': 'reject',
})
  .describe('A JSON object containing the newly created device credentials')
  .configure({ ref: 'batchProvisionedAndClaimedDevice' })

export type BatchProvisionedAndClaimedDevice = typeof BatchProvisionedAndClaimedDeviceSchema.infer

export const BatchUpdateDeviceAssociationsBodySchema = type({
  newRules: type({
    geofenceIds: type(type(type('string.uuid').describe('Geofence ID')).array())
      .and(type('unknown[] <= 15'))
      .describe('Array of geofence IDs'),
    ruleIds: type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
      .and(type('unknown[] <= 15'))
      .describe('Array of rule IDs'),
    '+': 'reject',
  }).describe('Rules to be associated to the devices'),
  oldRules: type({
    geofenceIds: type(type(type('string.uuid').describe('Geofence ID')).array())
      .and(type('unknown[] <= 15'))
      .describe('Array of geofence IDs'),
    ruleIds: type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
      .and(type('unknown[] <= 15'))
      .describe('Array of rule IDs'),
    '+': 'reject',
  }).describe('Rules to be disassociated from the devices'),
  trackingIds: type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 50'))
    .describe('Array of tracking IDs (external IDs are also permitted here)'),
  '+': 'reject',
})
  .describe(
    'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the devices identified\nin trackingIds array.\n',
  )
  .configure({ ref: 'batchUpdateDeviceAssociationsBody' })

export type BatchUpdateDeviceAssociationsBody = typeof BatchUpdateDeviceAssociationsBodySchema.infer

export const BatchUpdateShipmentAssociationsBodySchema = type({
  newRules: type({
    geofenceIds: type(type(type('string.uuid').describe('Geofence ID')).array())
      .and(type('unknown[] <= 15'))
      .describe('Array of geofence IDs'),
    ruleIds: type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
      .and(type('unknown[] <= 15'))
      .describe('Array of rule IDs'),
    '+': 'reject',
  }).describe('Rules to be associated to the shipments'),
  oldRules: type({
    geofenceIds: type(type(type('string.uuid').describe('Geofence ID')).array())
      .and(type('unknown[] <= 15'))
      .describe('Array of geofence IDs'),
    ruleIds: type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
      .and(type('unknown[] <= 15'))
      .describe('Array of rule IDs'),
    '+': 'reject',
  }).describe('Rules to be disassociated from the shipments'),
  shipmentIds: type(
    type('string')
      .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .describe('Shipment ID'),
  )
    .array()
    .describe('Array of shipment IDs'),
  '+': 'reject',
})
  .describe(
    'Body containing arrays of ruleIds and geofenceIds to disassociate\n(oldRules) from and associate (newRules) to the shipments identified\nin shipmentIds array.\n',
  )
  .configure({ ref: 'batchUpdateShipmentAssociationsBody' })

export type BatchUpdateShipmentAssociationsBody =
  typeof BatchUpdateShipmentAssociationsBodySchema.infer

export const BooleanCountSchema = type(
  type({
    FALSE_TO_TRUE: type('number').describe('Number of devices currently in this event state.\n'),
    TRUE_TO_FALSE: type('number').describe('Number of devices currently in this event state.\n'),
    eventSource: "'attach' | 'tamper' | 'online'",
  }),
)
  .and(
    type({
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      total: type('number').describe(
        'Number of devices associated to the respective rule or rules.',
      ),
    }),
  )
  .configure({ ref: 'booleanCount' })

export type BooleanCount = typeof BooleanCountSchema.infer

export const ChannelTypeSchema = type("'webhook' | 'email' | 'browserPull'")
  .describe('The type of notification channel.')
  .configure({ ref: 'channelType' })

export type ChannelType = typeof ChannelTypeSchema.infer

export const CircleSchema = type({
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
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('The building ID'),
    'level?': type('number >= -999 & number <= 999').describe(
      'The floor of the geofence in integer format',
    ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('The building name'),
  }).describe('The building associated with the geofence'),
  radius: type('number >= 0').describe('The radius of the circle in meters.'),
})
  .describe('An object that defines the area of a circular geofence')
  .configure({ ref: 'circle' })

export type Circle = typeof CircleSchema.infer

export const ClaimedDeviceSchema = type({
  trackingId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    ),
  '+': 'reject',
}).configure({ ref: 'claimedDevice' })

export type ClaimedDevice = typeof ClaimedDeviceSchema.infer

export const CommonDeviceCountsSchema = type({
  'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
  total: type('number').describe('Number of devices associated to the respective rule or rules.'),
}).configure({ ref: 'commonDeviceCounts' })

export type CommonDeviceCounts = typeof CommonDeviceCountsSchema.infer

export const CompleteConnectorInfoSchema = type(
  type(
    type(
      type(
        type({
          'connectorId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Identifier of the connector.'),
          'projectId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
        }),
      ).and(
        type({
          'description?': type('string')
            .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
            .describe('Brief description of the connector.'),
          driverId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Identifier of the driver to be used with this connector.'),
          enabled: type('boolean').describe(
            'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
          ),
          externalCloudInfo: type({}).describe(
            "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
          ),
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('Name of the connector.'),
          'refreshIntervalS?': type('number.integer >= 60').describe(
            "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
          ),
        }),
      ),
    ).and(
      type({
        'lastExecTs?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Timestamp of the last connection execution.'),
      }),
    ),
  ).and(
    type({
      totalAddedDevices: type('number.integer >= 0').describe(
        'Number of external devices added to the connector.',
      ),
    }),
  ),
)
  .and(
    type({
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp of the connector creation.'),
    }),
  )
  .configure({ ref: 'completeConnectorInfo' })

export type CompleteConnectorInfo = typeof CompleteConnectorInfoSchema.infer

export const ConnectorExecStatsSchema = type({
  isRunning: type('boolean').describe('The result of checking if connector is currently running.'),
  'lastExecTs?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last connector execution time.'),
}).configure({ ref: 'connectorExecStats' })

export type ConnectorExecStats = typeof ConnectorExecStatsSchema.infer

export const ConnectorExternalDevicesSchema = type(
  type({
    enabled: type('boolean').describe(
      'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
    ),
    externalDeviceId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Identifier of the device on the external cloud.'),
    'externalDeviceInfo?': type({}).describe(
      'Other extra information related to the external device or shipment ID.',
    ),
    'info?': type({}).describe(
      "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
    ),
    'localDeviceId?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Device id in TC. Either trackingId or shipmentId.'),
    provisioning: type("'provisioning' | 'provisioned' | 'failed'").describe(
      'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
    ),
    '+': 'reject',
  }),
)
  .array()
  .configure({ ref: 'connectorExternalDevices' })

export type ConnectorExternalDevices = typeof ConnectorExternalDevicesSchema.infer

export const ConnectorIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('Identifier of the connector.')
  .configure({ ref: 'connectorId' })

export type ConnectorId = typeof ConnectorIdSchema.infer

export const ConnectorInfoSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Brief description of the connector.'),
  driverId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Identifier of the driver to be used with this connector.'),
  enabled: type('boolean').describe(
    'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
  ),
  externalCloudInfo: type({}).describe(
    "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name of the connector.'),
  'refreshIntervalS?': type('number.integer >= 60').describe(
    "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
  ),
}).configure({ ref: 'connectorInfo' })

export type ConnectorInfo = typeof ConnectorInfoSchema.infer

export const ConnectorLastExecTsSchema = type({
  'lastExecTs?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Timestamp of the last connection execution.'),
}).configure({ ref: 'connectorLastExecTs' })

export type ConnectorLastExecTs = typeof ConnectorLastExecTsSchema.infer

export const CountrySchema = type({
  mcc: type('number.integer >= 200 & number.integer <= 999').describe('Mobile Country Code'),
})
  .describe(
    'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
  )
  .configure({ ref: 'country' })

export type Country = typeof CountrySchema.infer

export const CreateLocationBodySchema = type('unknown | unknown')
  .describe('Body for creating a location.')
  .configure({ ref: 'createLocationBody' })

export type CreateLocationBody = typeof CreateLocationBodySchema.infer

export const CreateResponseSchema = type({
  jobId: type('string')
    .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Bulk upload job ID'),
  '+': 'reject',
}).configure({ ref: 'createResponse' })

export type CreateResponse = typeof CreateResponseSchema.infer

export const CreateSegmentBodySchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the segment'),
  destination: type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Destination location of this segment'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the segment'),
  origin: type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Origin location of this segment'),
  'providedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ETA for the segment'),
  'providedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ETD for the segment'),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('ID of the tracking device that produces data for this segment'),
  transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
    'Transport mode of the segment',
  ),
  '+': 'reject',
})
  .describe('A segment of a shipment.')
  .configure({ ref: 'createSegmentBody' })

export type CreateSegmentBody = typeof CreateSegmentBodySchema.infer

export const CreateSegmentPlanBodySchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the segment'),
  destination: type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Destination location of this segment'),
  'durationS?': type('number.integer >= 0').describe('Segment duration in seconds.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the segment'),
  origin: type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Origin location of this segment'),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('ID of the tracking device that produces data for this segment'),
  transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
    'Transport mode of the segment',
  ),
  '+': 'reject',
})
  .describe('A segment of a shipment.')
  .configure({ ref: 'createSegmentPlanBody' })

export type CreateSegmentPlanBody = typeof CreateSegmentPlanBodySchema.infer

export const CreateShipmentBodySchema = type(
  type({
    'autoStart?': type('boolean').describe(
      'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
    ),
    'description?': type('string')
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
      .describe('Description of the shipment'),
    'name?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Name of the shipment'),
    'providedEta?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ETA for the shipment'),
    'providedEtd?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('ETD for the shipment'),
    'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
      .and(type('unknown[] <= 10'))
      .describe('Array of `ruleId`s to associate with the shipment'),
    segments: type(
      type(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Description of the segment'),
          destination: type('string')
            .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Destination location of this segment'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Name of the segment'),
          origin: type('string')
            .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Origin location of this segment'),
          'providedEta?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('ETA for the segment'),
          'providedEtd?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('ETD for the segment'),
          'trackingId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('ID of the tracking device that produces data for this segment'),
          transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
            'Transport mode of the segment',
          ),
          '+': 'reject',
        }).describe('A segment of a shipment.'),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 20'))
      .describe('Array of objects each defining the origin and destination of the segment'),
    'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
    '+': 'reject',
  }).describe('Body for creating a shipment'),
)
  .or(
    type({
      'shipmentDeparture?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
      ),
      shipmentPlanId: type('string')
        .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Shipment plan ID'),
      '+': 'reject',
    }).describe('Create shipment from an existing shipment plan'),
  )
  .configure({ ref: 'createShipmentBody' })

export type CreateShipmentBody = typeof CreateShipmentBodySchema.infer

export const CreateShipmentPlanBodySchema = type(
  type({
    'autoStart?': type('boolean').describe(
      'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
    ),
    'description?': type('string')
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
      .describe('Description of the shipment'),
    'name?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Name of the shipment'),
    'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
      .and(type('unknown[] <= 10'))
      .describe('Array of `ruleId`s to associate with the shipment'),
    segments: type(
      type(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Description of the segment'),
          destination: type('string')
            .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Destination location of this segment'),
          'durationS?': type('number.integer >= 0').describe('Segment duration in seconds.'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Name of the segment'),
          origin: type('string')
            .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Origin location of this segment'),
          'trackingId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('ID of the tracking device that produces data for this segment'),
          transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
            'Transport mode of the segment',
          ),
          '+': 'reject',
        }).describe('A segment of a shipment.'),
      ).array(),
    )
      .and(type('1 <= unknown[] <= 20'))
      .describe('Array of objects each defining the origin and destination of the segment'),
    'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
    '+': 'reject',
  }),
)
  .or(
    type({
      'options?': type({
        'calculateDurationsFrom?': type(
          "'actuals' | 'providedEstimate' | 'calculatedEstimate'",
        ).describe(
          'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
        ),
        'copyTrackingIds?': type('boolean').describe(
          'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
        ),
      }).describe('Optional parameters for plan creation'),
      shipmentId: type('string')
        .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Shipment ID'),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'createShipmentPlanBody' })

export type CreateShipmentPlanBody = typeof CreateShipmentPlanBodySchema.infer

export const CreateShipmentReportBodySchema = type({
  'endedAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
  ),
  'endedBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
  ),
  'shipmentPlanIds?': type(
    type(
      type('string')
        .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Shipment plan ID'),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
    ),
  'startedAfter?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
  ),
  'startedBefore?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
  ),
  '+': 'reject',
}).configure({ ref: 'createShipmentReportBody' })

export type CreateShipmentReportBody = typeof CreateShipmentReportBodySchema.infer

export const CreateShipmentReportResponseSchema = type({
  shipmentReportId: type('string')
    .and(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment report ID'),
  '+': 'reject',
}).configure({ ref: 'createShipmentReportResponse' })

export type CreateShipmentReportResponse = typeof CreateShipmentReportResponseSchema.infer

export const CreateUploadRequestSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Large data object description'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Large data object name'),
})
  .describe('Data upload creation request')
  .configure({ ref: 'createUploadRequest' })

export type CreateUploadRequest = typeof CreateUploadRequestSchema.infer

export const CreateUploadResponseSchema = type({
  dataId: type('string')
    .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Large data object identifier'),
})
  .describe('Response to data upload creation request')
  .configure({ ref: 'createUploadResponse' })

export type CreateUploadResponse = typeof CreateUploadResponseSchema.infer

export const DataSchema = type({}).describe('Metadata JSON object\n').configure({ ref: 'data' })

export type Data = typeof DataSchema.infer

export const DataCountSchema = type('number.integer >= 1 & number.integer <= 10485760')
  .describe('Number of bytes of the data to download')
  .configure({ ref: 'dataCount' })

export type DataCount = typeof DataCountSchema.infer

export const DataDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .describe('Large data object description')
  .configure({ ref: 'dataDescription' })

export type DataDescription = typeof DataDescriptionSchema.infer

export const DataIdSchema = type('string')
  .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .describe('Large data object identifier')
  .configure({ ref: 'dataId' })

export type DataId = typeof DataIdSchema.infer

export const DataNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('Large data object name')
  .configure({ ref: 'dataName' })

export type DataName = typeof DataNameSchema.infer

export const DataOffsetSchema = type('number.integer >= 0')
  .describe('Byte offset to the data to be downloaded (inclusive, starts at zero)')
  .configure({ ref: 'dataOffset' })

export type DataOffset = typeof DataOffsetSchema.infer

export const DataSizeSchema = type('number.integer >= 0')
  .describe('Total size of the data in bytes')
  .configure({ ref: 'dataSize' })

export type DataSize = typeof DataSizeSchema.infer

export const DataUploadStatusSchema = type(
  "'preparing' | 'pending' | 'ongoing' | 'completed' | 'failed'",
)
  .describe('State of the data upload')
  .configure({ ref: 'dataUploadStatus' })

export type DataUploadStatus = typeof DataUploadStatusSchema.infer

export const DateV4Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'dateV4' })

export type DateV4 = typeof DateV4Schema.infer

export const DeleteDevicesRequestBodySchema = type(
  type(
    type(
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('This is a unique ID associated with the device data in HERE Tracking.'),
        'unclaimOnly?': type('boolean').describe(
          'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
        ),
        '+': 'reject',
      }),
    ).or(
      type({
        externalId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Virtual device external ID, only present when the device is virtual'),
        'unclaimOnly?': type('boolean').describe(
          'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
        ),
        '+': 'reject',
      }),
    ),
  ).or(
    type({
      connectorId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Identifier of the connector.'),
      externalDeviceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Identifier of the device on the external cloud.'),
      'removeFromConnectorOnly?': type('boolean').describe(
        'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
      ),
      'unclaimOnly?': type('boolean').describe(
        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
      ),
      '+': 'reject',
    }),
  ),
)
  .array()
  .configure({ ref: 'deleteDevicesRequestBody' })

export type DeleteDevicesRequestBody = typeof DeleteDevicesRequestBodySchema.infer

export const DeleteDevicesRequestBodyConnectorIdVariantSchema = type({
  connectorId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Identifier of the connector.'),
  externalDeviceId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Identifier of the device on the external cloud.'),
  'removeFromConnectorOnly?': type('boolean').describe(
    'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
  ),
  'unclaimOnly?': type('boolean').describe(
    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
  ),
  '+': 'reject',
}).configure({ ref: 'deleteDevicesRequestBodyConnectorIdVariant' })

export type DeleteDevicesRequestBodyConnectorIdVariant =
  typeof DeleteDevicesRequestBodyConnectorIdVariantSchema.infer

export const DeleteDevicesRequestBodyExternalIdVariantSchema = type({
  externalId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Virtual device external ID, only present when the device is virtual'),
  'unclaimOnly?': type('boolean').describe(
    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
  ),
  '+': 'reject',
}).configure({ ref: 'deleteDevicesRequestBodyExternalIdVariant' })

export type DeleteDevicesRequestBodyExternalIdVariant =
  typeof DeleteDevicesRequestBodyExternalIdVariantSchema.infer

export const DeleteDevicesRequestBodyTrackingIdVariantSchema = type({
  trackingId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('This is a unique ID associated with the device data in HERE Tracking.'),
  'unclaimOnly?': type('boolean').describe(
    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
  ),
  '+': 'reject',
}).configure({ ref: 'deleteDevicesRequestBodyTrackingIdVariant' })

export type DeleteDevicesRequestBodyTrackingIdVariant =
  typeof DeleteDevicesRequestBodyTrackingIdVariantSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'description' })

export type Description = typeof DescriptionSchema.infer

export const DestinationSchema = type('string')
  .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .describe('Destination location of this segment')
  .configure({ ref: 'destination' })

export type Destination = typeof DestinationSchema.infer

export const DetentionCountSchema = type(
  type({
    DETENTION_ENDED: type('number').describe('Number of devices currently in this event state.\n'),
    DETENTION_STARTED: type('number').describe(
      'Number of devices currently in this event state.\n',
    ),
    eventSource: "'detention'",
  }),
)
  .and(
    type({
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      total: type('number').describe(
        'Number of devices associated to the respective rule or rules.',
      ),
    }),
  )
  .configure({ ref: 'detentionCount' })

export type DetentionCount = typeof DetentionCountSchema.infer

export const DeviceSchema = type({
  'appId?': type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .describe('Virtual device application ID, only present when the device is virtual'),
  'externalId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Virtual device external ID, only present when the device is virtual'),
  trackingId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    ),
})
  .describe('Response body contains a single device object.\n')
  .configure({ ref: 'device' })

export type Device = typeof DeviceSchema.infer

export const DeviceCountsResponseJsonSchema = type(
  type({
    'count?': type('number.integer >= 0 & number.integer <= 1000').describe(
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
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          FALSE_TO_TRUE: type('number').describe(
                            'Number of devices currently in this event state.\n',
                          ),
                          TRUE_TO_FALSE: type('number').describe(
                            'Number of devices currently in this event state.\n',
                          ),
                          eventSource: "'attach' | 'tamper' | 'online'",
                        }),
                      ).and(
                        type({
                          'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                          total: type('number').describe(
                            'Number of devices associated to the respective rule or rules.',
                          ),
                        }),
                      ),
                    ).or(
                      type(
                        type({
                          ABOVE_RANGE: type('number').describe(
                            'Number of devices currently in this event state.\n',
                          ),
                          BELOW_RANGE: type('number').describe(
                            'Number of devices currently in this event state.\n',
                          ),
                          IN_RANGE: type('number').describe(
                            'Number of devices currently in this event state.\n',
                          ),
                          eventSource: "'battery' | 'humidity' | 'pressure' | 'temperature'",
                        }),
                      ).and(
                        type({
                          'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                          total: type('number').describe(
                            'Number of devices associated to the respective rule or rules.',
                          ),
                        }),
                      ),
                    ),
                  ).or(
                    type(
                      type({
                        EVENT: type('number').describe(
                          'Number of devices currently in this event state.\n',
                        ),
                        eventSource: "'acceleration'",
                      }),
                    ).and(
                      type({
                        'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                        total: type('number').describe(
                          'Number of devices associated to the respective rule or rules.',
                        ),
                      }),
                    ),
                  ),
                ).or(
                  type(
                    type({
                      INSIDE_GEOFENCE: type('number').describe(
                        'Number of devices currently in this event state.\n',
                      ),
                      OUTSIDE_GEOFENCE: type('number').describe(
                        'Number of devices currently in this event state.\n',
                      ),
                      eventSource: "'geofence'",
                    }),
                  ).and(
                    type({
                      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                      total: type('number').describe(
                        'Number of devices associated to the respective rule or rules.',
                      ),
                    }),
                  ),
                ),
              ).or(
                type(
                  type({
                    DWELLING_ENDED: type('number').describe(
                      'Number of devices currently in this event state.\n',
                    ),
                    DWELLING_STARTED: type('number').describe(
                      'Number of devices currently in this event state.\n',
                    ),
                    eventSource: "'dwelling'",
                  }),
                ).and(
                  type({
                    'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                    total: type('number').describe(
                      'Number of devices associated to the respective rule or rules.',
                    ),
                  }),
                ),
              ),
            ).or(
              type(
                type({
                  DETENTION_ENDED: type('number').describe(
                    'Number of devices currently in this event state.\n',
                  ),
                  DETENTION_STARTED: type('number').describe(
                    'Number of devices currently in this event state.\n',
                  ),
                  eventSource: "'detention'",
                }),
              ).and(
                type({
                  'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                  total: type('number').describe(
                    'Number of devices associated to the respective rule or rules.',
                  ),
                }),
              ),
            ),
          ).or(
            type(
              type({
                UNUTILIZED: type('number').describe(
                  'Number of devices currently in this event state.\n',
                ),
                UTILIZED: type('number').describe(
                  'Number of devices currently in this event state.\n',
                ),
                eventSource: "'utilization'",
              }),
            ).and(
              type({
                'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                total: type('number').describe(
                  'Number of devices associated to the respective rule or rules.',
                ),
              }),
            ),
          ),
        ).or(
          type(
            type({
              SHIPMENT_DELAYED: type('number').describe(
                'Number of devices currently in this event state.\n',
              ),
              SHIPMENT_EARLY: type('number').describe(
                'Number of devices currently in this event state.\n',
              ),
              SHIPMENT_ON_TIME: type('number').describe(
                'Number of devices currently in this event state.\n',
              ),
              eventSource: "'shipmentSchedule'",
            }),
          ).and(
            type({
              'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
              total: type('number').describe(
                'Number of devices associated to the respective rule or rules.',
              ),
            }),
          ),
        ),
      ).array(),
    }),
  )
  .configure({ ref: 'deviceCountsResponseJson' })

export type DeviceCountsResponseJson = typeof DeviceCountsResponseJsonSchema.infer

export const DeviceEnabledSchema = type('boolean')
  .describe(
    'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
  )
  .configure({ ref: 'deviceEnabled' })

export type DeviceEnabled = typeof DeviceEnabledSchema.infer

export const DeviceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('Device ID of a provisioned device')
  .configure({ ref: 'deviceId' })

export type DeviceId = typeof DeviceIdSchema.infer

export const DeviceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('The name of the device. Must be unique within a project.')
  .configure({ ref: 'deviceName' })

export type DeviceName = typeof DeviceNameSchema.infer

export const DeviceSecretSchema = type('string')
  .describe(
    'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
  )
  .configure({ ref: 'deviceSecret' })

export type DeviceSecret = typeof DeviceSecretSchema.infer

export const DistanceMSchema = type('number >= 0')
  .describe('Send an update if the device has moved farther than the specified distance in meters')
  .configure({ ref: 'distanceM' })

export type DistanceM = typeof DistanceMSchema.infer

export const DriverIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('Identifier of the driver.')
  .configure({ ref: 'driverId' })

export type DriverId = typeof DriverIdSchema.infer

export const DriverInfoSchema = type({
  'autoProvisionCallbackDevices?': type('boolean').describe(
    'If true, it indicates that this one is a self-provisioning callback driver.',
  ),
  driverId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Identifier of the driver.'),
  driverSyncMethod: type("'push' | 'pull' | 'none'").describe('Driver synchronization method'),
  driverType: type("'tracker-device' | 'transporter' | 'internal'").describe('Driver type.'),
  externalCloudInfoSchema: type(
    type({
      'hidden?': type('boolean').describe('Indicates whether cloud info parameter is hidden.'),
      key: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Key of external cloud info parameter.'),
      label: type('string').describe('Label of external cloud info parameter.'),
    }),
  ).array(),
  provider: type('string').describe(
    'Name/description of the external cloud that the driver represents.\n',
  ),
  strategy: type({
    'managerId?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Identifier of the manager.'),
    'name?': type('string').describe('A strategy name'),
  }),
  version: type('number.integer').describe('Version number of the driver.'),
  '+': 'reject',
}).configure({ ref: 'driverInfo' })

export type DriverInfo = typeof DriverInfoSchema.infer

export const DurationSSchema = type('number.integer >= 0')
  .describe('Segment duration in seconds.')
  .configure({ ref: 'durationS' })

export type DurationS = typeof DurationSSchema.infer

export const DwellingCountSchema = type(
  type({
    DWELLING_ENDED: type('number').describe('Number of devices currently in this event state.\n'),
    DWELLING_STARTED: type('number').describe('Number of devices currently in this event state.\n'),
    eventSource: "'dwelling'",
  }),
)
  .and(
    type({
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      total: type('number').describe(
        'Number of devices associated to the respective rule or rules.',
      ),
    }),
  )
  .configure({ ref: 'dwellingCount' })

export type DwellingCount = typeof DwellingCountSchema.infer

export const EmailBounceSchema = type('boolean')
  .describe(
    "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
  )
  .configure({ ref: 'emailBounce' })

export type EmailBounce = typeof EmailBounceSchema.infer

export const EndIndexSchema = type('number.integer >= 0')
  .describe('End of returned block from a list. Default 100.')
  .configure({ ref: 'endIndex' })

export type EndIndex = typeof EndIndexSchema.infer

export const EndedAfterSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe(
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
  )
  .configure({ ref: 'endedAfter' })

export type EndedAfter = typeof EndedAfterSchema.infer

export const EndedBeforeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe(
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
  )
  .configure({ ref: 'endedBefore' })

export type EndedBefore = typeof EndedBeforeSchema.infer

export const EpoSliceSchema = type('number.integer >= 1 & number.integer <= 10')
  .describe(
    'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
  )
  .configure({ ref: 'epoSlice' })

export type EpoSlice = typeof EpoSliceSchema.infer

export const EpoTypeEpoSchema = type("'epo'")
  .describe('3-30 days prediction orbit (ephemeris)')
  .configure({ ref: 'epoTypeEpo' })

export type EpoTypeEpo = typeof EpoTypeEpoSchema.infer

export const EpoTypeQepoSchema = type("'qepo'")
  .describe('6-hour prediction orbit (ephemeris)')
  .configure({ ref: 'epoTypeQepo' })

export type EpoTypeQepo = typeof EpoTypeQepoSchema.infer

export const EventSourceWithoutStockSchema = type(
  "'attach' | 'battery' | 'geofence' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration' | 'dwelling' | 'detention' | 'utilization' | 'online' | 'shipmentSchedule'",
)
  .describe('Source of the event.\n')
  .configure({ ref: 'eventSourceWithoutStock' })

export type EventSourceWithoutStock = typeof EventSourceWithoutStockSchema.infer

export const EventTypeDeviceCountSchema = type('number')
  .describe('Number of devices currently in this event state.\n')
  .configure({ ref: 'eventTypeDeviceCount' })

export type EventTypeDeviceCount = typeof EventTypeDeviceCountSchema.infer

export const ExternalCloudInfoSchema = type({})
  .describe(
    "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
  )
  .configure({ ref: 'externalCloudInfo' })

export type ExternalCloudInfo = typeof ExternalCloudInfoSchema.infer

export const ExternalCloudInfoSchemaSchema = type(
  type({
    'hidden?': type('boolean').describe('Indicates whether cloud info parameter is hidden.'),
    key: type('string')
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('Key of external cloud info parameter.'),
    label: type('string').describe('Label of external cloud info parameter.'),
  }),
)
  .array()
  .configure({ ref: 'externalCloudInfoSchema' })

export type ExternalCloudInfoSchema = typeof ExternalCloudInfoSchemaSchema.infer

export const ExternalCloudInfoSchemaItemSchema = type({
  'hidden?': type('boolean').describe('Indicates whether cloud info parameter is hidden.'),
  key: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Key of external cloud info parameter.'),
  label: type('string').describe('Label of external cloud info parameter.'),
}).configure({ ref: 'externalCloudInfoSchemaItem' })

export type ExternalCloudInfoSchemaItem = typeof ExternalCloudInfoSchemaItemSchema.infer

export const ExternalDeviceSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
  ),
  externalDeviceId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'externalDeviceInfo?': type({}).describe(
    'Other extra information related to the external device or shipment ID.',
  ),
  '+': 'reject',
}).configure({ ref: 'externalDevice' })

export type ExternalDevice = typeof ExternalDeviceSchema.infer

export const ExternalDeviceDetailsSchema = type({
  enabled: type('boolean').describe(
    'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
  ),
  externalDeviceId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Identifier of the device on the external cloud.'),
  'externalDeviceInfo?': type({}).describe(
    'Other extra information related to the external device or shipment ID.',
  ),
  'info?': type({}).describe(
    "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
  ),
  'localDeviceId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Device id in TC. Either trackingId or shipmentId.'),
  provisioning: type("'provisioning' | 'provisioned' | 'failed'").describe(
    'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
  ),
  '+': 'reject',
}).configure({ ref: 'externalDeviceDetails' })

export type ExternalDeviceDetails = typeof ExternalDeviceDetailsSchema.infer

export const ExternalDeviceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('Identifier of the device on the external cloud.')
  .configure({ ref: 'externalDeviceId' })

export type ExternalDeviceId = typeof ExternalDeviceIdSchema.infer

export const ExternalDeviceInfoSchema = type({})
  .describe('Other extra information related to the external device or shipment ID.')
  .configure({ ref: 'externalDeviceInfo' })

export type ExternalDeviceInfo = typeof ExternalDeviceInfoSchema.infer

export const ExternalIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('Virtual device external ID, only present when the device is virtual')
  .configure({ ref: 'externalId' })

export type ExternalId = typeof ExternalIdSchema.infer

export const ExternalLocationIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe('External location id in external cloud')
  .configure({ ref: 'externalLocationId' })

export type ExternalLocationId = typeof ExternalLocationIdSchema.infer

export const FailedSchema = type('number.integer')
  .describe('The number of devices for which all planned upload operations failed.')
  .configure({ ref: 'failed' })

export type Failed = typeof FailedSchema.infer

export const FileNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('The name of the upload file.')
  .configure({ ref: 'fileName' })

export type FileName = typeof FileNameSchema.infer

export const GeofenceCountSchema = type(
  type({
    INSIDE_GEOFENCE: type('number').describe('Number of devices currently in this event state.\n'),
    OUTSIDE_GEOFENCE: type('number').describe('Number of devices currently in this event state.\n'),
    eventSource: "'geofence'",
  }),
)
  .and(
    type({
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      total: type('number').describe(
        'Number of devices associated to the respective rule or rules.',
      ),
    }),
  )
  .configure({ ref: 'geofenceCount' })

export type GeofenceCount = typeof GeofenceCountSchema.infer

export const GeofenceIdSchema = type('string.uuid')
  .describe('Geofence ID')
  .configure({ ref: 'geofenceId' })

export type GeofenceId = typeof GeofenceIdSchema.infer

export const GeofenceIdValueSchema = type({
  geofenceId: type('string.uuid').describe('Geofence ID on which the `value` is calculated\n'),
  value: type('number').describe(
    'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
  ),
}).configure({ ref: 'geofenceIdValue' })

export type GeofenceIdValue = typeof GeofenceIdValueSchema.infer

export const GeofencesSchema = type(type(type('string.uuid').describe('Geofence ID')).array())
  .and(type('unknown[] <= 10'))
  .describe('Geofence IDs to be associated with the device')
  .configure({ ref: 'geofences' })

export type Geofences = typeof GeofencesSchema.infer

export const GetConnectorExternalDevicesResponseSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      enabled: type('boolean').describe(
        'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
      ),
      externalDeviceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Identifier of the device on the external cloud.'),
      'externalDeviceInfo?': type({}).describe(
        'Other extra information related to the external device or shipment ID.',
      ),
      'info?': type({}).describe(
        "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
      ),
      'localDeviceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Device id in TC. Either trackingId or shipmentId.'),
      provisioning: type("'provisioning' | 'provisioned' | 'failed'").describe(
        'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
      ),
      '+': 'reject',
    }),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  '+': 'reject',
}).configure({ ref: 'getConnectorExternalDevicesResponse' })

export type GetConnectorExternalDevicesResponse =
  typeof GetConnectorExternalDevicesResponseSchema.infer

export const GetConnectorForExternalDeviceResponseSchema = type({
  items: type(
    type({
      connectorId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Identifier of the connector.'),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'getConnectorForExternalDeviceResponse' })

export type GetConnectorForExternalDeviceResponse =
  typeof GetConnectorForExternalDeviceResponseSchema.infer

export const GetMetadataResponseSchema = type({
  'completedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when data upload was completed'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when data upload was created'),
  dataId: type('string')
    .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Large data object identifier'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Large data object description'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Large data object name'),
  numberOfParts: type('number.integer').describe('Number of parts'),
  'size?': type('number.integer >= 0').describe('Total size of the data in bytes'),
  status: type("'preparing' | 'pending' | 'ongoing' | 'completed' | 'failed'").describe(
    'State of the data upload',
  ),
  trackingId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('ID of the device that produced this data'),
})
  .describe('Metadata for a large data object')
  .configure({ ref: 'getMetadataResponse' })

export type GetMetadataResponse = typeof GetMetadataResponseSchema.infer

export const GetResultsResponseSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      'connectorId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Identifier of the connector.'),
      'deviceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Device ID of a provisioned device'),
      'deviceSecret?': type('string').describe(
        'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
      ),
      'errors?': type(
        type({
          'code?': type('number.integer').describe('Error code'),
          'details?': type('string').describe('Error details'),
          'message?': type('string').describe('Error description'),
          '+': 'reject',
        }),
      ).array(),
      'externalDeviceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Identifier of the device on the external cloud.'),
      'externalId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Virtual device external ID, only present when the device is virtual'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the device. Must be unique within a project.'),
      'trackingId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      '+': 'reject',
    }),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  status: type(
    "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
  ).describe('Status of the bulk upload.'),
  'type?': type("'create' | 'delete'").describe('Type of bulk job (either `create` or `delete`)'),
  '+': 'reject',
}).configure({ ref: 'getResultsResponse' })

export type GetResultsResponse = typeof GetResultsResponseSchema.infer

export const GetShipmentReportResultForMetricResponseSchema = type({
  'count?': type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  'items?': type(
    type({
      'ids?': type({
        'locationId?': type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Location ID'),
        'segmentId?': type('string')
          .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Segment ID'),
        'segmentPlanId?': type('string')
          .and(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Segment plan ID'),
        'shipmentId?': type('string')
          .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment ID'),
        'shipmentPlanId?': type('string')
          .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment plan ID'),
        '+': 'reject',
      }).describe(
        'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
      ),
      'statistics?': type({
        'avg?': type('number').describe('Average value taken over metric values.\n'),
        'val?': type('number').describe('Value of a metric.\n'),
        '+': 'reject',
      }).describe('Calculated statistics of the given metric.\n'),
      'statisticsCount?': type('number.integer').describe(
        'How many inputs were used to calculate the given metric.\n',
      ),
    }),
  ).array(),
  'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  'total?': type('number.integer >= 0').describe('Total number of items'),
}).configure({ ref: 'getShipmentReportResultForMetricResponse' })

export type GetShipmentReportResultForMetricResponse =
  typeof GetShipmentReportResultForMetricResponseSchema.infer

export const GetShipmentReportStatusResponseSchema = type({
  'error?': type({
    code: type('number.integer').describe('An HTTP status code'),
    'details?': type('unknown').describe(
      'An optional object containing more information about the error',
    ),
    error: type('string').describe('An HTTP error description'),
    id: type('string.uuid').describe('An error ID that allows you to trace the error details'),
    'message?': type('string').describe('Descriptive text that explains the error'),
  }),
  status: "'completed' | 'failed' | 'ongoing' | 'pending'",
  '+': 'reject',
}).configure({ ref: 'getShipmentReportStatusResponse' })

export type GetShipmentReportStatusResponse = typeof GetShipmentReportStatusResponseSchema.infer

export const GetShipmentReportSummaryResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When generation of the shipment report was completed.\n'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When generation of the shipment report was started.\n'),
  totalLocationCount: type('number.integer').describe(
    'Count of locations over all segment plans in the shipment report.\n',
  ),
  totalSegmentPlanCount: type('number.integer').describe(
    'Count of segment plans in the shipments report.\n',
  ),
  totalSegmentsCount: type('number.integer').describe(
    'Count of segments over all segment plans in the shipment report.\n',
  ),
  totalShipmentPlanCount: type('number.integer').describe(
    'Count of shipment plans in the shipments report.\n',
  ),
  totalShipmentsCount: type('number.integer').describe(
    'Count of shipments over all shipment plans in the shipment report.\n',
  ),
  '+': 'reject',
}).configure({ ref: 'getShipmentReportSummaryResponse' })

export type GetShipmentReportSummaryResponse = typeof GetShipmentReportSummaryResponseSchema.infer

export const GetStatusResponseSchema = type({
  failed: type('number.integer').describe(
    'The number of devices for which all planned upload operations failed.',
  ),
  'fileName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the upload file.'),
  partiallySucceeded: type('number.integer').describe(
    'The number of devices for which some upload operations succeeded.',
  ),
  pending: type('number.integer').describe(
    'The number of devices that are still waiting upload operations to be done.',
  ),
  progress: type('number >= 0 & number <= 100').describe(
    'The percentage of the job that was completed at the time of the request.',
  ),
  status: type(
    "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
  ).describe('Status of the bulk upload.'),
  succeeded: type('number.integer').describe(
    'The number of devices for which all planned upload operations succeeded.',
  ),
  total: type('number.integer').describe('The total number of devices to be uploaded in this job.'),
  'type?': type("'create' | 'delete'").describe('Type of bulk job (either `create` or `delete`)'),
  '+': 'reject',
}).configure({ ref: 'getStatusResponse' })

export type GetStatusResponse = typeof GetStatusResponseSchema.infer

export const GnssTypeSchema = type("'gps' | 'gpsAndGlonass'")
  .describe(
    'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
  )
  .configure({ ref: 'gnssType' })

export type GnssType = typeof GnssTypeSchema.infer

export const IdsSchema = type({
  'locationId?': type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Location ID'),
  'segmentId?': type('string')
    .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Segment ID'),
  'segmentPlanId?': type('string')
    .and(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Segment plan ID'),
  'shipmentId?': type('string')
    .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment ID'),
  'shipmentPlanId?': type('string')
    .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment plan ID'),
  '+': 'reject',
}).configure({ ref: 'ids' })

export type Ids = typeof IdsSchema.infer

export const IngestSegmentBodySchema = type({
  'calculatedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated time of arrival for the segment'),
  'calculatedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated time of departure for the segment'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the segment'),
  destination: type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Destination location of this segment'),
  'endedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when the segment ended'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the segment'),
  origin: type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Origin location of this segment'),
  'providedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('User provided ETA for the segment'),
  'providedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('User provided ETD for the segment'),
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when the segment started'),
  status: type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
    'Status of the segment',
  ),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('ID of the tracking device that produces data for this segment'),
  transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
    'Transport mode of the segment',
  ),
  '+': 'reject',
})
  .describe('Last known segments for a shipment')
  .configure({ ref: 'ingestSegmentBody' })

export type IngestSegmentBody = typeof IngestSegmentBodySchema.infer

export const IngestShipmentBodySchema = type({
  'segments?': type(
    type(
      type({
        'calculatedEta?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Estimated time of arrival for the segment'),
        'calculatedEtd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Estimated time of departure for the segment'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the segment'),
        destination: type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Destination location of this segment'),
        'endedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp indicating when the segment ended'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the segment'),
        origin: type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Origin location of this segment'),
        'providedEta?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('User provided ETA for the segment'),
        'providedEtd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('User provided ETD for the segment'),
        'startedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp indicating when the segment started'),
        status: type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
          'Status of the segment',
        ),
        'trackingId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('ID of the tracking device that produces data for this segment'),
        transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
          'Transport mode of the segment',
        ),
        '+': 'reject',
      }).describe('Last known segments for a shipment'),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 20'))
    .describe('Array of objects each defining the origin and destination of the segment'),
  '+': 'reject',
})
  .describe('Last known shipment data')
  .configure({ ref: 'ingestShipmentBody' })

export type IngestShipmentBody = typeof IngestShipmentBodySchema.infer

export const JobIdSchema = type('string')
  .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .describe('Bulk upload job ID')
  .configure({ ref: 'jobId' })

export type JobId = typeof JobIdSchema.infer

export const LicenseInfoResultSchema = type({
  end: type('number.integer >= 0').describe('End of returned block from a list. Default 100.'),
  licenses: type(
    type({
      'appId?': type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .describe('A project application id.'),
      'expired?': type('boolean').describe('True if a license has expired.'),
      'expiryDate?': type('string').describe('A license expiration date.'),
      'features?': type('string[]').describe('Features supported by the license plan.'),
      'projectDescription?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('Project description'),
      'projectHrn?': type('string')
        .and(/^hrn:here.*$/)
        .describe('Project HRN'),
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      'projectName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Project name'),
      'quota?': type({
        'provisioning?': type('number').describe(
          'The number of devices that can still be provisioned.',
        ),
      }),
      'realm?': type('string').describe('Platform application realm.'),
      'type?': type("'evaluation' | 'commercial' | 'platformApp' | 'platform'").describe(
        'A license type.',
      ),
    }),
  )
    .array()
    .describe('Developer plan licenses for HERE Tracking'),
  start: type('number.integer >= 0').describe('Start of returned block from a list. Default 0.'),
  total: type('number.integer >= 0').describe(
    'Total number of elements that can be received with current query.',
  ),
}).configure({ ref: 'licenseInfoResult' })

export type LicenseInfoResult = typeof LicenseInfoResultSchema.infer

export const ListMetadatasResponseSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      'completedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Time when data upload was completed'),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Time when data upload was created'),
      dataId: type('string')
        .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Large data object identifier'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Large data object description'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Large data object name'),
      numberOfParts: type('number.integer').describe('Number of parts'),
      'size?': type('number.integer >= 0').describe('Total size of the data in bytes'),
      status: type("'preparing' | 'pending' | 'ongoing' | 'completed' | 'failed'").describe(
        'State of the data upload',
      ),
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('ID of the device that produced this data'),
    }).describe('Metadata for a large data object'),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  '+': 'reject',
}).configure({ ref: 'listMetadatasResponse' })

export type ListMetadatasResponse = typeof ListMetadatasResponseSchema.infer

export const ListOfPeriodsSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the beginning of the event\n'),
  trackingId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    ),
  value: type('number').describe('Duration of the event in seconds'),
}).configure({ ref: 'listOfPeriods' })

export type ListOfPeriods = typeof ListOfPeriodsSchema.infer

export const ListPartsResponseSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      'md5?': type('string')
        .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
        .describe('MD5 digest of the data (hexadecimal representation)'),
      'partNumber?': type('number.integer >= 1 & number.integer <= 10000').describe(
        'Part number for a large data object',
      ),
      'size?': type('number.integer >= 0').describe('Part size in bytes'),
      'status?': type("'pending' | 'ongoing' | 'completed' | 'failed'").describe(
        'State of the data part upload',
      ),
    }).describe('Information about uploaded part'),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  '+': 'reject',
}).configure({ ref: 'listPartsResponse' })

export type ListPartsResponse = typeof ListPartsResponseSchema.infer

export const ListProjectsJobsResponseSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      jobId: type('string')
        .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Bulk upload job ID'),
      status: type(
        "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
      ).describe('Status of the bulk upload.'),
      'type?': type("'create' | 'delete'").describe(
        'Type of bulk job (either `create` or `delete`)',
      ),
      '+': 'reject',
    }),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  '+': 'reject',
}).configure({ ref: 'listProjectsJobsResponse' })

export type ListProjectsJobsResponse = typeof ListProjectsJobsResponseSchema.infer

export const LocalDeviceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('Device id in TC. Either trackingId or shipmentId.')
  .configure({ ref: 'localDeviceId' })

export type LocalDeviceId = typeof LocalDeviceIdSchema.infer

export const ManagerIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('Identifier of the manager.')
  .configure({ ref: 'managerId' })

export type ManagerId = typeof ManagerIdSchema.infer

export const Md5DigestSchema = type('string')
  .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
  .describe('MD5 digest of the data (hexadecimal representation)')
  .configure({ ref: 'md5Digest' })

export type Md5Digest = typeof Md5DigestSchema.infer

export const MediatekEpoConfigSchema = type({
  epoSlice: type('number.integer >= 1 & number.integer <= 10').describe(
    'When getting 3-30 days prediction orbit data, it is sliced to 10 separate files, 3 days for\neach file:\n\n* epoSlice 1 for days 1-3,\n* epoSlice 2 for days 4-6,\n* ...\n* epoSlice 10 for days 28-30.\n',
  ),
  epoType: type("'epo'").describe('3-30 days prediction orbit (ephemeris)'),
  gnssType: type("'gps' | 'gpsAndGlonass'").describe(
    'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
  ),
  provider: type("'mediatek'").describe('Assistance data provider MediaTek'),
}).configure({ ref: 'mediatekEpoConfig' })

export type MediatekEpoConfig = typeof MediatekEpoConfigSchema.infer

export const MediatekQepoConfigSchema = type({
  epoType: type("'qepo'").describe('6-hour prediction orbit (ephemeris)'),
  gnssType: type("'gps' | 'gpsAndGlonass'").describe(
    'GNSS type. `gps` for GPS data only, `gpsAndGlonass` for both GPS and GLONASS assistance data.\n',
  ),
  provider: type("'mediatek'").describe('Assistance data provider MediaTek'),
}).configure({ ref: 'mediatekQepoConfig' })

export type MediatekQepoConfig = typeof MediatekQepoConfigSchema.infer

export const MetadataItemSchema = type({
  'completedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when data upload was completed'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when data upload was created'),
  dataId: type('string')
    .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Large data object identifier'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Large data object description'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Large data object name'),
  numberOfParts: type('number.integer').describe('Number of parts'),
  'size?': type('number.integer >= 0').describe('Total size of the data in bytes'),
  status: type("'preparing' | 'pending' | 'ongoing' | 'completed' | 'failed'").describe(
    'State of the data upload',
  ),
  trackingId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('ID of the device that produced this data'),
})
  .describe('Metadata for a large data object')
  .configure({ ref: 'metadataItem' })

export type MetadataItem = typeof MetadataItemSchema.infer

export const MetricSchema = type(
  "'shipmentPlanPunctualityAtOrigin' | 'shipmentPlanPunctualityAtDestination' | 'segmentPlanPunctualityAtOrigin' | 'segmentPlanPunctualityAtDestination' | 'shipmentPunctualityAtOrigin' | 'shipmentPunctualityAtDestination' | 'segmentPunctualityAtOrigin' | 'segmentPunctualityAtDestination' | 'locationDwelling'",
).configure({ ref: 'metric' })

export type Metric = typeof MetricSchema.infer

export const MetricStatisticsSchema = type({
  'avg?': type('number').describe('Average value taken over metric values.\n'),
  'val?': type('number').describe('Value of a metric.\n'),
  '+': 'reject',
}).configure({ ref: 'metricStatistics' })

export type MetricStatistics = typeof MetricStatisticsSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'name' })

export type Name = typeof NameSchema.infer

export const NumberOfPartsSchema = type('number.integer')
  .describe('Number of parts')
  .configure({ ref: 'numberOfParts' })

export type NumberOfParts = typeof NumberOfPartsSchema.infer

export const OriginSchema = type('string')
  .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .describe('Origin location of this segment')
  .configure({ ref: 'origin' })

export type Origin = typeof OriginSchema.infer

export const Paginated1000ResponseCountSchema = type('number.integer >= 0 & number.integer <= 1000')
  .describe('Number of items returned in the response')
  .configure({ ref: 'paginated1000ResponseCount' })

export type Paginated1000ResponseCount = typeof Paginated1000ResponseCountSchema.infer

export const Paginated1000ResponseLimitSchema = type('number.integer >= 1 & number.integer <= 1000')
  .describe('Maximum number of items as specified in request')
  .configure({ ref: 'paginated1000ResponseLimit' })

export type Paginated1000ResponseLimit = typeof Paginated1000ResponseLimitSchema.infer

export const PaginatedResponseTotalSchema = type('number.integer >= 0')
  .describe('Total number of items')
  .configure({ ref: 'paginatedResponseTotal' })

export type PaginatedResponseTotal = typeof PaginatedResponseTotalSchema.infer

export const PartItemSchema = type({
  'md5?': type('string')
    .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
    .describe('MD5 digest of the data (hexadecimal representation)'),
  'partNumber?': type('number.integer >= 1 & number.integer <= 10000').describe(
    'Part number for a large data object',
  ),
  'size?': type('number.integer >= 0').describe('Part size in bytes'),
  'status?': type("'pending' | 'ongoing' | 'completed' | 'failed'").describe(
    'State of the data part upload',
  ),
})
  .describe('Information about uploaded part')
  .configure({ ref: 'partItem' })

export type PartItem = typeof PartItemSchema.infer

export const PartNumberSchema = type('number.integer >= 1 & number.integer <= 10000')
  .describe('Part number for a large data object')
  .configure({ ref: 'partNumber' })

export type PartNumber = typeof PartNumberSchema.infer

export const PartSizeSchema = type('number.integer >= 0')
  .describe('Part size in bytes')
  .configure({ ref: 'partSize' })

export type PartSize = typeof PartSizeSchema.infer

export const PartStatusSchema = type("'pending' | 'ongoing' | 'completed' | 'failed'")
  .describe('State of the data part upload')
  .configure({ ref: 'partStatus' })

export type PartStatus = typeof PartStatusSchema.infer

export const PartiallySucceededSchema = type('number.integer')
  .describe('The number of devices for which some upload operations succeeded.')
  .configure({ ref: 'partiallySucceeded' })

export type PartiallySucceeded = typeof PartiallySucceededSchema.infer

export const PendingSchema = type('number.integer')
  .describe('The number of devices that are still waiting upload operations to be done.')
  .configure({ ref: 'pending' })

export type Pending = typeof PendingSchema.infer

export const PlanFromBodySchema = type({
  'autoStart?': type('boolean').describe(
    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the shipment'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the shipment'),
  'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
    .and(type('unknown[] <= 10'))
    .describe('Array of `ruleId`s to associate with the shipment'),
  segments: type(
    type(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the segment'),
        destination: type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Destination location of this segment'),
        'durationS?': type('number.integer >= 0').describe('Segment duration in seconds.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the segment'),
        origin: type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Origin location of this segment'),
        'trackingId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('ID of the tracking device that produces data for this segment'),
        transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
          'Transport mode of the segment',
        ),
        '+': 'reject',
      }).describe('A segment of a shipment.'),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 20'))
    .describe('Array of objects each defining the origin and destination of the segment'),
  'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
  '+': 'reject',
}).configure({ ref: 'planFromBody' })

export type PlanFromBody = typeof PlanFromBodySchema.infer

export const PlanFromShipmentIdSchema = type({
  'options?': type({
    'calculateDurationsFrom?': type(
      "'actuals' | 'providedEstimate' | 'calculatedEstimate'",
    ).describe(
      'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
    ),
    'copyTrackingIds?': type('boolean').describe(
      'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
    ),
  }).describe('Optional parameters for plan creation'),
  shipmentId: type('string')
    .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment ID'),
  '+': 'reject',
}).configure({ ref: 'planFromShipmentId' })

export type PlanFromShipmentId = typeof PlanFromShipmentIdSchema.infer

export const PolygonSchema = type({
  'floor?': type({
    id: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('The building ID'),
    'level?': type('number >= -999 & number <= 999').describe(
      'The floor of the geofence in integer format',
    ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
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
})
  .describe('An object that defines the area of a polygonal geofence.')
  .configure({ ref: 'polygon' })

export type Polygon = typeof PolygonSchema.infer

export const PostRequestBodySchema = type({
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End date of the report period. The end date should be greater than the start date.'),
  ruleId: type('string.uuid').describe('Rule ID of a dwelling or detention rule.'),
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Start date and time of the report period. When getting reports per interval, this timestamp\ndefines the start of the interval day, week or month.\n\nFor example, to make the report week start on Monday midnight 1st March 2021 in timezone UTC+1:00,\nset the `start` parameter to be `2021-02-28T23:00:00.000Z` (GMT). Now when getting interval reports,\nthe first week would contain data between `2021-02-28T23:00:00.000Z` and `2021-03-07T23:00:00.000Z` (GMT).\n',
  ),
}).configure({ ref: 'postRequestBody' })

export type PostRequestBody = typeof PostRequestBodySchema.infer

export const PostResponseBodySchema = type({
  reportId: type('string')
    .and(/^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Report ID'),
}).configure({ ref: 'postResponseBody' })

export type PostResponseBody = typeof PostResponseBodySchema.infer

export const ProgressSchema = type('number >= 0 & number <= 100')
  .describe('The percentage of the job that was completed at the time of the request.')
  .configure({ ref: 'progress' })

export type Progress = typeof ProgressSchema.infer

export const ProjectIdsSchema = type(
  type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      ),
  ).array(),
)
  .and(type('1 <= unknown[] <= 20'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe('Project id list')
  .configure({ ref: 'projectIds' })

export type ProjectIds = typeof ProjectIdsSchema.infer

export const ProjectTypeSchema = type("'indoor' | 'tracking' | 'trackingAzure' | 'lastmile'")
  .describe('Project type')
  .configure({ ref: 'projectType' })

export type ProjectType = typeof ProjectTypeSchema.infer

export const ProjectTypesSchema = type(
  type(
    type("'indoor' | 'tracking' | 'trackingAzure' | 'lastmile'").describe('Project type'),
  ).array(),
)
  .and(type('1 <= unknown[] <= 4'))
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .describe('Project types array')
  .configure({ ref: 'projectTypes' })

export type ProjectTypes = typeof ProjectTypesSchema.infer

export const ProviderMediatekSchema = type("'mediatek'")
  .describe('Assistance data provider MediaTek')
  .configure({ ref: 'providerMediatek' })

export type ProviderMediatek = typeof ProviderMediatekSchema.infer

export const ProvisionedAndClaimedDeviceSchema = type({
  deviceId: type('string').describe('A newly created device ID.'),
  'deviceSecret?': type('string').describe(
    'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
  ),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    ),
  '+': 'reject',
})
  .describe('A JSON object containing the newly created device credentials')
  .configure({ ref: 'provisionedAndClaimedDevice' })

export type ProvisionedAndClaimedDevice = typeof ProvisionedAndClaimedDeviceSchema.infer

export const ProvisionedDeviceSchema = type({
  deviceId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'A newly created device ID. A physical device license is a pair of `deviceId` and `deviceSecret` credentials.',
    ),
  deviceSecret: type('string').describe(
    'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
  ),
  '+': 'reject',
})
  .describe('A JSON object containing the newly created device credentials')
  .configure({ ref: 'provisionedDevice' })

export type ProvisionedDevice = typeof ProvisionedDeviceSchema.infer

export const ProvisionedDevicesResultsSchema = type(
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
      data: type(
        type({
          'appId?': type('string').describe(
            'Virtual device application ID, only present when the device is virtual',
          ),
          deviceId: type('string').describe('The provisioned device ID'),
          'externalId?': type('string').describe(
            'Virtual device external ID, only present when the device is virtual',
          ),
          timestamp: type('number.integer').describe(
            'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
          ),
          '+': 'reject',
        }),
      ).array(),
    }),
  )
  .configure({ ref: 'provisionedDevicesResults' })

export type ProvisionedDevicesResults = typeof ProvisionedDevicesResultsSchema.infer

export const RangeCountSchema = type(
  type({
    ABOVE_RANGE: type('number').describe('Number of devices currently in this event state.\n'),
    BELOW_RANGE: type('number').describe('Number of devices currently in this event state.\n'),
    IN_RANGE: type('number').describe('Number of devices currently in this event state.\n'),
    eventSource: "'battery' | 'humidity' | 'pressure' | 'temperature'",
  }),
)
  .and(
    type({
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      total: type('number').describe(
        'Number of devices associated to the respective rule or rules.',
      ),
    }),
  )
  .configure({ ref: 'rangeCount' })

export type RangeCount = typeof RangeCountSchema.infer

export const RegisterRequestBodyV3Schema = type({
  channelType: type("'webhook' | 'email' | 'browserPull'").describe(
    'The type of notification channel.',
  ),
  'eventSource?': type(
    "'attach' | 'battery' | 'geofence' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration' | 'dwelling' | 'stock' | 'detention' | 'utilization' | 'online' | 'shipmentSchedule'",
  ).describe('The event source rule type.\n'),
  'eventType?': type
    .enumerated(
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
    )
    .describe(
      'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
    ),
  'initialState?': type('boolean').describe(
    'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
  ),
  'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
  'url?': type('string').describe('A webhook URL that will receive notifications POST requests.\n'),
}).configure({ ref: 'registerRequestBodyV3' })

export type RegisterRequestBodyV3 = typeof RegisterRequestBodyV3Schema.infer

export const RegisterResponseBodyV3Schema = type({
  'registration?': type(
    type(
      type({
        channelId: type('string.uuid').describe('channel ID\n'),
        channelType: "'webhook'",
        'eventSource?': type(
          "'attach' | 'battery' | 'geofence' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration' | 'dwelling' | 'stock' | 'detention' | 'utilization' | 'online' | 'shipmentSchedule'",
        ).describe('The event source rule type.\n'),
        'eventType?': type
          .enumerated(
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
          )
          .describe(
            'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
          ),
        'initialState?': type('boolean').describe(
          'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        ),
        'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
        url: type('string').describe(
          'A URL for webhook notifications capable of receiving POST requests.\n',
        ),
      }),
    ).or(
      type({
        channelId: type('string.uuid').describe('channel ID\n'),
        channelType: "'email'",
        'emailBounce?': type('boolean').describe(
          "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
        ),
        'eventSource?': type(
          "'attach' | 'battery' | 'geofence' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration' | 'dwelling' | 'stock' | 'detention' | 'utilization' | 'online' | 'shipmentSchedule'",
        ).describe('The event source rule type.\n'),
        'eventType?': type
          .enumerated(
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
          )
          .describe(
            'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
          ),
        'initialState?': type('boolean').describe(
          'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
        ),
        'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
        userId: type('string')
          .and(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('User Id.\n'),
      }),
    ),
  ).or(
    type({
      channelId: type('string.uuid').describe('channel ID\n'),
      channelType: "'browserPull'",
      'eventSource?': type(
        "'attach' | 'battery' | 'geofence' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration' | 'dwelling' | 'stock' | 'detention' | 'utilization' | 'online' | 'shipmentSchedule'",
      ).describe('The event source rule type.\n'),
      'eventType?': type
        .enumerated(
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
        )
        .describe(
          'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
        ),
      'initialState?': type('boolean').describe(
        'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
      ),
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      userId: type('string')
        .and(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('User Id.\n'),
    }),
  ),
}).configure({ ref: 'registerResponseBodyV3' })

export type RegisterResponseBodyV3 = typeof RegisterResponseBodyV3Schema.infer

export const RegistrationInfoSchema = type(
  type(
    type({
      channelId: type('string.uuid').describe('channel ID\n'),
      channelType: "'webhook'",
      'eventSource?': type(
        "'attach' | 'battery' | 'geofence' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration' | 'dwelling' | 'stock' | 'detention' | 'utilization' | 'online' | 'shipmentSchedule'",
      ).describe('The event source rule type.\n'),
      'eventType?': type
        .enumerated(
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
        )
        .describe(
          'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
        ),
      'initialState?': type('boolean').describe(
        'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
      ),
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      url: type('string').describe(
        'A URL for webhook notifications capable of receiving POST requests.\n',
      ),
    }),
  ).or(
    type({
      channelId: type('string.uuid').describe('channel ID\n'),
      channelType: "'email'",
      'emailBounce?': type('boolean').describe(
        "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
      ),
      'eventSource?': type(
        "'attach' | 'battery' | 'geofence' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration' | 'dwelling' | 'stock' | 'detention' | 'utilization' | 'online' | 'shipmentSchedule'",
      ).describe('The event source rule type.\n'),
      'eventType?': type
        .enumerated(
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
        )
        .describe(
          'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
        ),
      'initialState?': type('boolean').describe(
        'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
      ),
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      userId: type('string')
        .and(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('User Id.\n'),
    }),
  ),
)
  .or(
    type({
      channelId: type('string.uuid').describe('channel ID\n'),
      channelType: "'browserPull'",
      'eventSource?': type(
        "'attach' | 'battery' | 'geofence' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration' | 'dwelling' | 'stock' | 'detention' | 'utilization' | 'online' | 'shipmentSchedule'",
      ).describe('The event source rule type.\n'),
      'eventType?': type
        .enumerated(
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
        )
        .describe(
          'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
        ),
      'initialState?': type('boolean').describe(
        'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
      ),
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      userId: type('string')
        .and(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('User Id.\n'),
    }),
  )
  .configure({ ref: 'registrationInfo' })

export type RegistrationInfo = typeof RegistrationInfoSchema.infer

export const RemoveExternalDeviceBatchSchema = type({
  'externalDeviceIds?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Identifier of the device on the external cloud.'),
    ).array(),
  ).and(type('1 <= unknown[] <= 100')),
}).configure({ ref: 'removeExternalDeviceBatch' })

export type RemoveExternalDeviceBatch = typeof RemoveExternalDeviceBatchSchema.infer

export const RemoveFromConnectorOnlySchema = type('boolean')
  .describe(
    'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
  )
  .configure({ ref: 'removeFromConnectorOnly' })

export type RemoveFromConnectorOnly = typeof RemoveFromConnectorOnlySchema.infer

export const ReportIdSchema = type('string')
  .and(/^REP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('Report ID')
  .configure({ ref: 'reportId' })

export type ReportId = typeof ReportIdSchema.infer

export const ReportItemsSchema = type(
  type(
    type(
      type({
        timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp of the beginning of the interval\n'),
        value: type('number').describe(
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
        ),
      }),
    ).or(
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Tracking ID on which the `value` is calculated\n'),
        value: type('number').describe(
          'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
        ),
      }),
    ),
  ).or(
    type({
      geofenceId: type('string.uuid').describe('Geofence ID on which the `value` is calculated\n'),
      value: type('number').describe(
        'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
      ),
    }),
  ),
)
  .or(
    type({
      timestamp: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp of the beginning of the event\n'),
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      value: type('number').describe('Duration of the event in seconds'),
    }),
  )
  .configure({ ref: 'reportItems' })

export type ReportItems = typeof ReportItemsSchema.infer

export const RequestBodyProjectFeaturesSchema = type(
  type({ 'data?': type({}).describe('Object describing project features') }),
)
  .or(
    type({
      'indoorPositioning?': type('boolean').describe(
        'Flag telling if indoor positioning is enabled. Can be updated only by a HITA user.',
      ),
    }),
  )
  .configure({ ref: 'requestBodyProjectFeatures' })

export type RequestBodyProjectFeatures = typeof RequestBodyProjectFeaturesSchema.infer

export const RequestBodyResourcesSchema = type({
  filters: type(
    type(
      type(type({ key: "'onlyShipments' | 'onlyShipmentPlans'", '+': 'reject' })).or(
        type({
          key: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('aliasType|labelKey'),
          storage: "'aliases' | 'labels'",
          value: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('value with wildcards'),
          '+': 'reject',
        }),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 10')),
  '+': 'reject',
}).configure({ ref: 'requestBodyResources' })

export type RequestBodyResources = typeof RequestBodyResourcesSchema.infer

export const RequestLoginSchema = type({
  email: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The email address of the user'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The password of the user'),
  'realm?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('A case-insensitive requested realm ID'),
})
  .describe(
    "An object containing user's email address, password and (optionally) requested realm ID.",
  )
  .configure({ ref: 'requestLogin' })

export type RequestLogin = typeof RequestLoginSchema.infer

export const RequestRefreshSchema = type({
  accessToken: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The access token obtained in a previous login'),
  refreshToken: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The refresh token obtained in a previous login'),
})
  .describe('An object containing an accessToken and a refreshToken')
  .configure({ ref: 'requestRefresh' })

export type RequestRefresh = typeof RequestRefreshSchema.infer

export const RequestRetrieveBatchSchema = type(
  type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      ),
  ).array(),
)
  .and(type('1 <= unknown[] <= 100'))
  .describe('An array of trackingIds of devices')
  .configure({ ref: 'requestRetrieveBatch' })

export type RequestRetrieveBatch = typeof RequestRetrieveBatchSchema.infer

export const RequestTokenExchangeSchema = type({
  accessToken: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('HERE Account user access token, obtained from login endpoint.'),
  scope: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
    ),
})
  .describe('An object containing user access token and requested scope of the access token.')
  .configure({ ref: 'requestTokenExchange' })

export type RequestTokenExchange = typeof RequestTokenExchangeSchema.infer

export const ResourceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n')
  .configure({ ref: 'resourceId' })

export type ResourceId = typeof ResourceIdSchema.infer

export const ResourceTypeSchema = type(
  "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
)
  .describe('The resource type, for example "device", "geofence".')
  .configure({ ref: 'resourceType' })

export type ResourceType = typeof ResourceTypeSchema.infer

export const ResponseAliasesSchema = type(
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
      'data?': type({}).describe(
        'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
      ),
    }),
  )
  .configure({ ref: 'responseAliases' })

export type ResponseAliases = typeof ResponseAliasesSchema.infer

export const ResponseAllAliasesSchema = type(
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
          aliases: type({}).describe(
            'A map of key-value pairs where the key is the type of the alias\nand the value is an array of externalIds.\n',
          ),
          trackingId: 'string',
        }),
      ).array(),
    }),
  )
  .configure({ ref: 'responseAllAliases' })

export type ResponseAllAliases = typeof ResponseAllAliasesSchema.infer

export const ResponseAllLocationsSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      'address?': type({
        'city?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('City'),
        'country?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Country'),
        'postalCode?': type('string')
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe('Postal code'),
        'state?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('State'),
        'street?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Street address'),
      }).describe('Location address.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of the location.'),
      'externalLocationId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('External location id in external cloud'),
      'geofenceId?': type('string.uuid').describe(
        'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
      ),
      'location?': type({
        lat: type('number >= -90 & number <= 90').describe(
          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        ),
        lng: type('number >= -180 & number <= 180').describe(
          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        ),
      }).describe('Location coordinates.'),
      locationId: type('string')
        .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Location ID'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Name of the location.'),
      '+': 'reject',
    }).describe('Location object body.'),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  'total?': type('number.integer').describe('Total number of locations for query'),
  '+': 'reject',
}).configure({ ref: 'responseAllLocations' })

export type ResponseAllLocations = typeof ResponseAllLocationsSchema.infer

export const ResponseAllShadowsV4Schema = type({
  count: type('number.integer >= 0 & number.integer <= 1000').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      'appId?': type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .describe('Virtual device application ID, only present when the device is virtual'),
      'externalId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Virtual device external ID, only present when the device is virtual'),
      shadow: type({
        desired: type({
          'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
          'system?': type({
            'detectOutliers?': type('boolean').describe(
              'A boolean value that sets outlier detection on or off',
            ),
            'disableTracking?': type({
              'periods?': type(
                type(
                  type({
                    'begin?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                    ),
                    'end?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                    ),
                  }),
                ).array(),
              )
                .and(type('0 <= unknown[] <= 1'))
                .describe(
                  'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                ),
              'position?': type(
                type(
                  type("'all'").describe(
                    'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                  ),
                ).or(
                  type(
                    type(
                      type(
                        "'bt' | 'country' | 'gsm' | 'wcdma' | 'tdscdma' | 'lte' | 'cdma' | 'wlan' | 'gps'",
                      ).describe(
                        'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                      ),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                ),
              )
                .or(
                  type("''").describe(
                    'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                  ),
                )
                .describe('Define position methods to be disabled'),
              'sensors?': type(
                type(
                  type("'all'").describe(
                    'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                  ),
                ).or(
                  type(
                    type(
                      type(
                        "'accelerationG' | 'deviceIsAttached' | 'deviceIsStationary' | 'batteryIsCharging' | 'batteryLevel' | 'pressureHpa' | 'relativeHumidity' | 'deviceIsTampered' | 'temperatureC' | 'tiltDegree'",
                      ).describe(
                        'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                      ),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                ),
              )
                .or(
                  type("''").describe(
                    'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                  ),
                )
                .describe('Define sensors to be disabled'),
            }).describe(
              'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
            ),
            lastModifiedGeofenceTimestamp: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
            ),
            'rate?': type({
              'distanceM?': type('number >= 0').describe(
                'Send an update if the device has moved farther than the specified distance in meters',
              ),
              'sampleMs?': type('number >= 0').describe(
                'The rate at which to sample signals in milliseconds',
              ),
              'sendMs?': type('number >= 0').describe(
                'The rate at which to send sample results in milliseconds',
              ),
            }).describe(
              'This can be used to specify the rates at which the device performs certain tasks.',
            ),
            'sensorAlarmConfig?': type({
              'alertAccelerationGMax?': type('number').describe(
                'An upper threshold value for acceleration in g-forces.',
              ),
              'alertAccelerationGMin?': type('number').describe(
                'A lower threshold value for acceleration in g-forces.',
              ),
              'alertBatteryLevelPMax?': type('number').describe(
                'An upper threshold value for battery level percentage.',
              ),
              'alertBatteryLevelPMin?': type('number').describe(
                'A lower threshold value for battery level percentage.',
              ),
              'alertPressureHpaMax?': type('number').describe(
                'An upper threshold value for pressure in hectopascals.',
              ),
              'alertPressureHpaMin?': type('number').describe(
                'A lower threshold value for pressure in hectopascals.',
              ),
              'alertRelativeHumidityMax?': type('number').describe(
                'An upper threshold value for relative humidity percentage.',
              ),
              'alertRelativeHumidityMin?': type('number').describe(
                'A lower threshold value for relative humidity percentage.',
              ),
              'alertTemperatureCMax?': type('number').describe(
                'An upper threshold value for temperature in degrees Celsius.',
              ),
              'alertTemperatureCMin?': type('number').describe(
                'A lower threshold value for temperature in degrees Celsius.',
              ),
              'alertTiltDegreeMax?': type('number').describe(
                'An upper threshold value for tilt in degrees.',
              ),
              'alertTiltDegreeMin?': type('number').describe(
                'A lower threshold value for tilt in degrees.',
              ),
              'isAttachAlertEnabled?': type('boolean').describe(
                'True if attach sensor alert in device is enabled.',
              ),
              'isTamperAlertEnabled?': type('boolean').describe(
                'True if tamper sensor alert in device is enabled.',
              ),
            }).describe('The device sensors alarm configuration.\n'),
            'sensorLoggingConfigurations?': type(
              type(
                type({
                  'samplingFrequency?': type('number >= 1').describe(
                    'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                  ),
                  type: type(
                    "'acceleration' | 'pressure' | 'temperature' | 'humidity' | 'gnss'",
                  ).describe('Type of single sensor logging configuration'),
                  '+': 'reject',
                }),
              ).array(),
            )
              .and(type('0 <= unknown[] <= 5'))
              .describe('An array of objects that holds sensor logging configurations'),
            'sensorLoggingEnabled?': type('boolean').describe(
              'Flag that sets sensor logging on or off',
            ),
            stateVersion: type('number.integer >= 0').describe(
              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
            ),
            'syncGeofences?': type('boolean').describe(
              'A boolean value that sets efficient geofencing on or off',
            ),
            'wlanConfigurations?': type(
              type(
                type({
                  'password?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                    )
                    .describe(
                      "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                    ),
                  securityMode: type("'none' | 'wpa2psk'").describe('Selected security mode'),
                  ssid: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                    )
                    .describe(
                      'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                    ),
                  'ssidIsHidden?': type('boolean').describe('Flag that informs if SSID is hidden'),
                  '+': 'reject',
                }),
              ).array(),
            )
              .and(type('0 <= unknown[] <= 10'))
              .describe('An array of objects that holds wlan configurations'),
            'wlanConnectivityEnabled?': type('boolean').describe(
              'A boolean value that sets wlan connectivity on or off',
            ),
          }).describe('Contains device configuration settings.\n'),
          'timestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time of the last update to the desired shadow.\n'),
        }).describe('The desired shadow of the device.\n'),
        reported: type({
          'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
          'position?': type({
            accuracy: type('number >= 0').describe(
              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
            ),
            'alt?': type('number').describe(
              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
            ),
            'altaccuracy?': type('number >= 0').describe(
              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
            ),
            'confidence?': type('number.integer >= 50 & number.integer <= 95').describe(
              'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
            ),
            'floor?': type({
              id: type('string').describe('The building id'),
              level: type('number >= -999 & number <= 999').describe(
                'The floor in the building in integer format',
              ),
              name: type('string').describe('The building name'),
            }).describe('The building where the measurements were taken'),
            'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
            ),
            lat: type('number >= -90 & number <= 90').describe(
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
            ),
            lng: type('number >= -180 & number <= 180').describe(
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
            ),
            'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
            ),
            'speed?': type('number.integer >= 0').describe(
              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
            ),
            'timestamp?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp of the position'),
            'type?': type('string').describe(
              "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
            ),
            'wlancount?': type('number.integer >= 1 & number.integer <= 254').describe(
              "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
            ),
          }).describe('The device location'),
          'system?': type({
            'client?': type({
              'accelerometerSensorRange?': type(
                type('number.integer >= -1000 & number.integer <= 1000').array(),
              )
                .and(type('unknown[] <= 5'))
                .describe(
                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                ),
              'diagnosticscode?': type('number').describe('Device diagnostics code.'),
              'diskquota?': type('number >= 0').describe('Available disk quota in kilobytes.'),
              'firmware?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
                )
                .describe('Device firmware version information'),
              'hasAccelerometerSensor?': type('boolean').describe(
                'True if a device has a sensor to measure acceleration.',
              ),
              'hasAttachSensor?': type('boolean').describe(
                'True if a device has a sensor to detect if the device is attached to or detached from an object.',
              ),
              'hasHumiditySensor?': type('boolean').describe(
                'True if a device has a sensor to measure humidity.',
              ),
              'hasNoBattery?': type('boolean').describe('False if a device has a battery.'),
              'hasPressureSensor?': type('boolean').describe(
                'True if a device has a sensor to measure pressure.',
              ),
              'hasTamperSensor?': type('boolean').describe(
                'True if a device has a sensor to detect if device is disassembled.',
              ),
              'hasTemperatureSensor?': type('boolean').describe(
                'True if a device has a sensor to measure temperature.',
              ),
              'homenetwork?': type(
                type(
                  type({
                    'mcc?': type('number.integer >= 200 & number.integer <= 999').describe(
                      'Mobile Country Code',
                    ),
                    'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
                      'Mobile Network Code',
                    ),
                    'nid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                      'Network Id, NID',
                    ),
                    'sid?': type('number.integer >= 1 & number.integer <= 32767').describe(
                      'System Id, SID',
                    ),
                  }).describe(
                    'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 2'))
                .describe(
                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                ),
              'manufacturer?': type('string')
                .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Manufacturer of the device (hardware)'),
              'model?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Model of the device (hardware)'),
              'modules?': type(
                type(
                  type({
                    'firmwareVersion?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                      )
                      .describe('Installed firmware version'),
                    'manufacturer?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Manufacturer name'),
                    'model?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Model or chip name'),
                  }).describe('Software information of an updateable chip.'),
                ).array(),
              )
                .and(type('unknown[] <= 10'))
                .describe('Software information of all updateable chips.'),
              'name?': type('string')
                .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Name of the client software accessing the HERE API'),
              'platform?': type('string')
                .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe(
                  'Software platform information of the device, for example operating system name and version.',
                ),
              'version?': type('string')
                .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                )
                .describe(
                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                ),
            }).describe('Information about the client device.\n'),
            'computed?': type({
              'lastMovedTimestamp?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
              ),
              'moving?': type('boolean').describe(
                'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
              ),
              'online?': type('boolean').describe(
                "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
              ),
              'outlier?': type({
                'correctedPosition?': type({
                  accuracy: type('number >= 0').describe(
                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                  ),
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                  'timestamp?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp for the corrected position'),
                }).describe('HERE Tracking estimate of more correct position.'),
                reason: type('string').describe(
                  'Reason why position was considered to be an outlier.',
                ),
              }).describe(
                'Indicates that HERE Tracking detected position to be a possible outlier.\n',
              ),
            }).describe('Values computed by HERE Tracking based on other data available.'),
            'iccid?': type('string')
              .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
              .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
              .describe('SIM card integrated circuit card identifier (ICCID)'),
            'imsi?': type('string')
              .and(/^[0-9]{1,15}$/)
              .describe("The IMSI of the device's SIM card.\n"),
            'mode?': type("'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'").describe(
              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
            ),
            'phoneNumber?': type('string')
              .and(/^\+[1-9]\d{1,14}$/)
              .describe(
                'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
              ),
            'reportedSensorData?': type({
              'accelerationG?': type('number >= -100 & number <= 100').describe(
                'A g-force value of acceleration.',
              ),
              'batteryIsCharging?': type('boolean').describe('True if device battery is charging.'),
              'batteryLevel?': type('number.integer >= 0 & number.integer <= 100').describe(
                'A value of percentage battery level.',
              ),
              'deviceIsAttached?': type('boolean').describe(
                'True if device is attached to an object.',
              ),
              'deviceIsStationary?': type('boolean').describe(
                "True if device hasn't detected movement.",
              ),
              'deviceIsTampered?': type('boolean').describe('True if device is tampered.'),
              'pressureHpa?': type('number >= 300 & number <= 1500').describe(
                'A value of pressure in hectopascal.',
              ),
              'relativeHumidity?': type('number >= 0 & number <= 100').describe(
                'A value of relative humidity in percent.',
              ),
              'temperatureC?': type('number >= -70 & number <= 100').describe(
                'A value of temperature in celcius.',
              ),
              'tiltDegree?': type('number').describe('A value of tilt in degrees.'),
            }).describe('The last known device sensor data reported by the device.\n'),
            'stateVersion?': type('number.integer >= 0').describe(
              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
            ),
          }).describe(
            'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
          ),
          'timestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('This describes when the reported measurements were taken.\n'),
        }).describe(
          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
        ),
      }),
      'trackingId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
    }),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 1000').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  '+': 'reject',
}).configure({ ref: 'responseAllShadowsV4' })

export type ResponseAllShadowsV4 = typeof ResponseAllShadowsV4Schema.infer

export const ResponseAllShipmentPlansSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      'autoStart?': type('boolean').describe(
        'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      ),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when the shipment plan has been created'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of the shipment'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Name of the shipment'),
      'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
        .and(type('unknown[] <= 10'))
        .describe('Array of `ruleId`s to associate with the shipment'),
      segments: type(
        type(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Description of the segment'),
            'destination?': type('string')
              .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Destination location of this segment'),
            'durationS?': type('number.integer >= 0').describe('Segment duration in seconds.'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Name of the segment'),
            'origin?': type('string')
              .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Origin location of this segment'),
            'segmentPlanId?': type('string')
              .and(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Segment plan ID'),
            'trackingId?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
              'Transport mode of the segment',
            ),
            '+': 'reject',
          }).describe('Segment plan details'),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 20'))
        .describe('Array of objects each defining the origin and destination of the segment'),
      shipmentPlanId: type('string')
        .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Shipment plan ID'),
      'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
      '+': 'reject',
    }),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  total: type('number.integer >= 0').describe('Total count of matching results'),
  '+': 'reject',
}).configure({ ref: 'responseAllShipmentPlans' })

export type ResponseAllShipmentPlans = typeof ResponseAllShipmentPlansSchema.infer

export const ResponseAllShipmentsSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      autoStart: type('boolean').describe(
        'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      ),
      'calculatedEta?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Calculated  ETA for the shipment'),
      'calculatedEtd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Calculated ETD for the shipment'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when the shipment has been created'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of the shipment'),
      'endedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when the shipment ended'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Name of the shipment'),
      'providedEta?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User provided ETA for the shipment'),
      'providedEtd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User provided ETD for the shipment'),
      'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
        .and(type('unknown[] <= 10'))
        .describe('Array of `ruleId`s to associate with the shipment'),
      segments: type(
        type({
          'calculatedEta?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Calculated  ETA for the segment'),
          'calculatedEtd?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Calculated ETD for the segment'),
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp indicating when this segment created'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Description of the segment'),
          'destination?': type('string')
            .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Destination location of this segment'),
          'endedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp indicating when this segment ended'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Name of the segment'),
          'origin?': type('string')
            .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Origin location of this segment'),
          'providedEta?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('User provided ETA for the segment'),
          'providedEtd?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('User provided ETD for the segment'),
          'segmentId?': type('string')
            .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Segment ID'),
          'startedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp indicating when this segment started'),
          'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
            'Status of the segment',
          ),
          'trackingId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            ),
          'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
            'Transport mode of the segment',
          ),
          '+': 'reject',
        }).describe('Segment details'),
      )
        .array()
        .describe('Array containing the segment details'),
      shipmentId: type('string')
        .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Shipment ID'),
      'shipmentPlanId?': type('string')
        .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe("A shipment plan's id that the shipment was generated from."),
      'startedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when the shipment started'),
      status: type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
        'Status of the shipment',
      ),
      'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
      '+': 'reject',
    }).describe('Shipment details'),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  'total?': type('number.integer').describe('Total number of shipments for query'),
  '+': 'reject',
}).configure({ ref: 'responseAllShipments' })

export type ResponseAllShipments = typeof ResponseAllShipmentsSchema.infer

export const ResponseAssociationRuleSchema = type({
  rule: type(
    type(
      type(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Rule description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Rule name'),
          threshold: type({
            durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Duration in seconds',
            ),
            '+': 'reject',
          }).describe(
            'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
          ),
          type: type("'detention'").describe('The rule type'),
          '+': 'reject',
        }),
      ).or(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Rule description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Rule name'),
          threshold: type({
            durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Duration in seconds',
            ),
            '+': 'reject',
          }).describe(
            'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
          ),
          type: type("'dwelling'").describe('The rule type'),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Rule description'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Rule name'),
        threshold: type({
          durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
            'Duration in seconds',
          ),
          '+': 'reject',
        }).describe(
          'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
        ),
        type: type("'utilization'").describe('The rule type'),
        '+': 'reject',
      }),
    ),
  ).or(
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Rule description'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Rule name'),
      type: type("'online'").describe('The rule type'),
      '+': 'reject',
    }),
  ),
  ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
}).configure({ ref: 'responseAssociationRule' })

export type ResponseAssociationRule = typeof ResponseAssociationRuleSchema.infer

export const ResponseCountSchema = type({
  count: type('number >= 0').describe('The number of created device licenses for given `appId`'),
  updatedAt: type('string').describe('Timestamp of the last `count` update'),
  '+': 'reject',
}).configure({ ref: 'responseCount' })

export type ResponseCount = typeof ResponseCountSchema.infer

export const ResponseCreateDeviceLicensesSchema = type({
  jobId: type('string.uuid').describe(
    'The batch job ID, needed for subsequent requests. Valid for 24 hours.',
  ),
  '+': 'reject',
}).configure({ ref: 'responseCreateDeviceLicenses' })

export type ResponseCreateDeviceLicenses = typeof ResponseCreateDeviceLicensesSchema.infer

export const ResponseCreateGeofenceSchema = type({
  id: type('string.uuid').describe('Geofence ID'),
  'message?': 'string',
}).configure({ ref: 'responseCreateGeofence' })

export type ResponseCreateGeofence = typeof ResponseCreateGeofenceSchema.infer

export const ResponseCreateLocationSchema = type({
  locationId: type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Location ID'),
}).configure({ ref: 'responseCreateLocation' })

export type ResponseCreateLocation = typeof ResponseCreateLocationSchema.infer

export const ResponseCreateRuleSchema = type({
  id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
  'message?': type('string').describe(
    'Set to `created` if the sensor rule creation was successful.',
  ),
}).configure({ ref: 'responseCreateRule' })

export type ResponseCreateRule = typeof ResponseCreateRuleSchema.infer

export const ResponseCreateShipmentSchema = type({
  shipmentId: type('string')
    .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment ID'),
  '+': 'reject',
}).configure({ ref: 'responseCreateShipment' })

export type ResponseCreateShipment = typeof ResponseCreateShipmentSchema.infer

export const ResponseCreateShipmentPlanSchema = type({
  shipmentPlanId: type('string')
    .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment plan ID'),
  '+': 'reject',
}).configure({ ref: 'responseCreateShipmentPlan' })

export type ResponseCreateShipmentPlan = typeof ResponseCreateShipmentPlanSchema.infer

export const ResponseDevicesAssociatedWithRuleSchema = type(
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
          'appId?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .describe('Virtual device application ID, only present when the device is virtual'),
          'externalId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Virtual device external ID, only present when the device is virtual'),
          trackingId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
        }).describe('Response body contains a single device object.\n'),
      ).array(),
    }),
  )
  .describe(
    'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
  )
  .configure({ ref: 'responseDevicesAssociatedWithRule' })

export type ResponseDevicesAssociatedWithRule = typeof ResponseDevicesAssociatedWithRuleSchema.infer

export const ResponseGetMetadataBatchDevicesSchema = type(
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
      data: type(
        type({
          data: type({}).describe('Metadata JSON object\n'),
          id: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            ),
          '+': 'reject',
        }),
      ).array(),
    }),
  )
  .configure({ ref: 'responseGetMetadataBatchDevices' })

export type ResponseGetMetadataBatchDevices = typeof ResponseGetMetadataBatchDevicesSchema.infer

export const ResponseGetMetadataBatchGeofencesSchema = type(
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
      data: type(
        type({
          data: type({}).describe('Metadata JSON object\n'),
          id: type('string.uuid').describe('Geofence ID'),
          '+': 'reject',
        }),
      ).array(),
    }),
  )
  .configure({ ref: 'responseGetMetadataBatchGeofences' })

export type ResponseGetMetadataBatchGeofences = typeof ResponseGetMetadataBatchGeofencesSchema.infer

export const ResponseGetMetadataBatchSensorRulesSchema = type(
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
      data: type(
        type({
          data: type({}).describe('Metadata JSON object\n'),
          id: type('string.uuid').describe('Sensor rule ID'),
          '+': 'reject',
        }),
      ).array(),
    }),
  )
  .configure({ ref: 'responseGetMetadataBatchSensorRules' })

export type ResponseGetMetadataBatchSensorRules =
  typeof ResponseGetMetadataBatchSensorRulesSchema.infer

export const ResponseGetMetadataDevicesSchema = type({
  data: type({}).describe('Metadata JSON object\n'),
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    ),
  '+': 'reject',
}).configure({ ref: 'responseGetMetadataDevices' })

export type ResponseGetMetadataDevices = typeof ResponseGetMetadataDevicesSchema.infer

export const ResponseGetMetadataGeofencesSchema = type({
  data: type({}).describe('Metadata JSON object\n'),
  id: type('string.uuid').describe('Geofence ID'),
  '+': 'reject',
}).configure({ ref: 'responseGetMetadataGeofences' })

export type ResponseGetMetadataGeofences = typeof ResponseGetMetadataGeofencesSchema.infer

export const ResponseGetMetadataSensorRulesSchema = type({
  data: type({}).describe('Metadata JSON object\n'),
  id: type('string.uuid').describe('Sensor rule ID'),
  '+': 'reject',
}).configure({ ref: 'responseGetMetadataSensorRules' })

export type ResponseGetMetadataSensorRules = typeof ResponseGetMetadataSensorRulesSchema.infer

export const ResponseGetMetadataUserSchema = type({
  data: type({}).describe('Metadata JSON object\n'),
  id: type('string')
    .and(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('The HERE Account ID of a user.'),
}).configure({ ref: 'responseGetMetadataUser' })

export type ResponseGetMetadataUser = typeof ResponseGetMetadataUserSchema.infer

export const ResponseGetconnectorsSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type(
      type(
        type(
          type(
            type({
              'connectorId?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Identifier of the connector.'),
              'projectId?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe(
                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                ),
            }),
          ).and(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe('Brief description of the connector.'),
              driverId: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Identifier of the driver to be used with this connector.'),
              enabled: type('boolean').describe(
                'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
              ),
              externalCloudInfo: type({}).describe(
                "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
              ),
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('Name of the connector.'),
              'refreshIntervalS?': type('number.integer >= 60').describe(
                "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
              ),
            }),
          ),
        ).and(
          type({
            'lastExecTs?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Timestamp of the last connection execution.'),
          }),
        ),
      ).and(
        type({
          totalAddedDevices: type('number.integer >= 0').describe(
            'Number of external devices added to the connector.',
          ),
        }),
      ),
    ).and(
      type({
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp of the connector creation.'),
      }),
    ),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  '+': 'reject',
}).configure({ ref: 'responseGetconnectors' })

export type ResponseGetconnectors = typeof ResponseGetconnectorsSchema.infer

export const ResponseJobResultsSchema = type(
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
          deviceId: type('string').describe(
            'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
          ),
          'deviceSecret?': type('string').describe(
            'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
          ),
          'externalId?': type('string').describe(
            'Virtual device external ID, only present when provisioning virtual devices.',
          ),
          'trackingId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          '+': 'reject',
        }).describe('A JSON object containing the newly created device credentials'),
      ).array(),
      'errors?': type(
        type({
          'error?': type({
            code: type('number.integer').describe('An HTTP status code'),
            'details?': type('unknown').describe(
              'An optional object containing more information about the error',
            ),
            error: type('string').describe('An HTTP error description'),
            id: type('string.uuid').describe(
              'An error ID that allows you to trace the error details',
            ),
            'message?': type('string').describe('Descriptive text that explains the error'),
          }),
          'id?': type('string').describe('ID for the device to which error occurred'),
        }),
      ).array(),
    }),
  )
  .configure({ ref: 'responseJobResults' })

export type ResponseJobResults = typeof ResponseJobResultsSchema.infer

export const ResponseJobStatusSchema = type({
  percent: type('number >= 0 & number <= 100').describe(
    'The percentage of the job that was completed at the time of the request.',
  ),
  status: type("'started' | 'complete'").describe(
    'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
  ),
  '+': 'reject',
}).configure({ ref: 'responseJobStatus' })

export type ResponseJobStatus = typeof ResponseJobStatusSchema.infer

export const ResponseLabelByJsonSchema = type({
  'labels?': type({}).describe('An object containing label key-value pairs.'),
  resourceId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n'),
  'resourceType?': type(
    "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
  ).describe('The resource type, for example "device", "geofence".'),
}).configure({ ref: 'responseLabelByJson' })

export type ResponseLabelByJson = typeof ResponseLabelByJsonSchema.infer

export const ResponseLabelsByJsonSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      'labels?': type({}).describe('An object containing label key-value pairs.'),
      resourceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n'),
      'resourceType?': type(
        "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
      ).describe('The resource type, for example "device", "geofence".'),
    }),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  '+': 'reject',
}).configure({ ref: 'responseLabelsByJson' })

export type ResponseLabelsByJson = typeof ResponseLabelsByJsonSchema.infer

export const ResponseListDevicesSchema = type(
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
          'appId?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .describe('Virtual device application ID, only present when the device is virtual'),
          'externalId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Virtual device external ID, only present when the device is virtual'),
          'shadow?': type({
            'desired?': type({
              'payload?': type({}).describe(
                'A free format JSON object.\nThe maximum size is 1000B.\n',
              ),
              'system?': type({
                'detectOutliers?': type('boolean').describe(
                  'A boolean value that sets outlier detection on or off',
                ),
                'disableTracking?': type({
                  'periods?': type(
                    type(
                      type({
                        'begin?': type(
                          'number.integer >= 2 & number.integer <= 4102448400000',
                        ).describe(
                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                        ),
                        'end?': type(
                          'number.integer >= 2 & number.integer <= 4102448400000',
                        ).describe(
                          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('0 <= unknown[] <= 1'))
                    .describe(
                      'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                    ),
                  'position?': type(
                    type(
                      type("'all'").describe(
                        'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                      ),
                    ).or(
                      type(
                        type(
                          type(
                            "'bt' | 'country' | 'gsm' | 'wcdma' | 'tdscdma' | 'lte' | 'cdma' | 'wlan' | 'gps'",
                          ).describe(
                            'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                          ),
                        ).array(),
                      ).and(type('unknown[] >= 1')),
                    ),
                  )
                    .or(
                      type("''").describe(
                        'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                      ),
                    )
                    .describe('Define position methods to be disabled'),
                  'sensors?': type(
                    type(
                      type("'all'").describe(
                        'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                      ),
                    ).or(
                      type(
                        type(
                          type(
                            "'accelerationG' | 'deviceIsAttached' | 'deviceIsStationary' | 'batteryIsCharging' | 'batteryLevel' | 'pressureHpa' | 'relativeHumidity' | 'deviceIsTampered' | 'temperatureC' | 'tiltDegree'",
                          ).describe(
                            'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                          ),
                        ).array(),
                      ).and(type('unknown[] >= 1')),
                    ),
                  )
                    .or(
                      type("''").describe(
                        'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                      ),
                    )
                    .describe('Define sensors to be disabled'),
                }).describe(
                  'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                ),
                lastModifiedGeofenceTimestamp: type(
                  'number.integer >= 0 & number.integer <= 4102448400000',
                ).describe(
                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                ),
                'rate?': type({
                  'distanceM?': type('number >= 0').describe(
                    'Send an update if the device has moved farther than the specified distance in meters',
                  ),
                  'sampleMs?': type('number >= 0').describe(
                    'The rate at which to sample signals in milliseconds',
                  ),
                  'sendMs?': type('number >= 0').describe(
                    'The rate at which to send sample results in milliseconds',
                  ),
                }).describe(
                  'This can be used to specify the rates at which the device performs certain tasks.',
                ),
                'sensorAlarmConfig?': type({
                  'alertAccelerationGMax?': type('number').describe(
                    'An upper threshold value for acceleration in g-forces.',
                  ),
                  'alertAccelerationGMin?': type('number').describe(
                    'A lower threshold value for acceleration in g-forces.',
                  ),
                  'alertBatteryLevelPMax?': type('number').describe(
                    'An upper threshold value for battery level percentage.',
                  ),
                  'alertBatteryLevelPMin?': type('number').describe(
                    'A lower threshold value for battery level percentage.',
                  ),
                  'alertPressureHpaMax?': type('number').describe(
                    'An upper threshold value for pressure in hectopascals.',
                  ),
                  'alertPressureHpaMin?': type('number').describe(
                    'A lower threshold value for pressure in hectopascals.',
                  ),
                  'alertRelativeHumidityMax?': type('number').describe(
                    'An upper threshold value for relative humidity percentage.',
                  ),
                  'alertRelativeHumidityMin?': type('number').describe(
                    'A lower threshold value for relative humidity percentage.',
                  ),
                  'alertTemperatureCMax?': type('number').describe(
                    'An upper threshold value for temperature in degrees Celsius.',
                  ),
                  'alertTemperatureCMin?': type('number').describe(
                    'A lower threshold value for temperature in degrees Celsius.',
                  ),
                  'alertTiltDegreeMax?': type('number').describe(
                    'An upper threshold value for tilt in degrees.',
                  ),
                  'alertTiltDegreeMin?': type('number').describe(
                    'A lower threshold value for tilt in degrees.',
                  ),
                  'isAttachAlertEnabled?': type('boolean').describe(
                    'True if attach sensor alert in device is enabled.',
                  ),
                  'isTamperAlertEnabled?': type('boolean').describe(
                    'True if tamper sensor alert in device is enabled.',
                  ),
                }).describe('The device sensors alarm configuration.\n'),
                'sensorLoggingConfigurations?': type(
                  type(
                    type({
                      'samplingFrequency?': type('number >= 1').describe(
                        'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                      ),
                      type: type(
                        "'acceleration' | 'pressure' | 'temperature' | 'humidity' | 'gnss'",
                      ).describe('Type of single sensor logging configuration'),
                      '+': 'reject',
                    }),
                  ).array(),
                )
                  .and(type('0 <= unknown[] <= 5'))
                  .describe('An array of objects that holds sensor logging configurations'),
                'sensorLoggingEnabled?': type('boolean').describe(
                  'Flag that sets sensor logging on or off',
                ),
                stateVersion: type('number.integer >= 0').describe(
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                ),
                'syncGeofences?': type('boolean').describe(
                  'A boolean value that sets efficient geofencing on or off',
                ),
                'wlanConfigurations?': type(
                  type(
                    type({
                      'password?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                        )
                        .describe(
                          "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        ),
                      securityMode: type("'none' | 'wpa2psk'").describe('Selected security mode'),
                      ssid: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                        )
                        .describe(
                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                        ),
                      'ssidIsHidden?': type('boolean').describe(
                        'Flag that informs if SSID is hidden',
                      ),
                      '+': 'reject',
                    }),
                  ).array(),
                )
                  .and(type('0 <= unknown[] <= 10'))
                  .describe('An array of objects that holds wlan configurations'),
                'wlanConnectivityEnabled?': type('boolean').describe(
                  'A boolean value that sets wlan connectivity on or off',
                ),
              }).describe('Contains device configuration settings.\n'),
              'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
              ),
            }).describe('The desired shadow of the device.\n'),
            'reported?': type({
              'payload?': type({}).describe(
                'A free format JSON object.\nThe maximum size is 1000B.\n',
              ),
              'position?': type({
                accuracy: type('number >= 0').describe(
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                ),
                'alt?': type('number').describe(
                  'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                ),
                'altaccuracy?': type('number >= 0').describe(
                  "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                ),
                'confidence?': type('number.integer >= 50 & number.integer <= 95').describe(
                  'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                ),
                'floor?': type({
                  id: type('string').describe('The building id'),
                  level: type('number >= -999 & number <= 999').describe(
                    'The floor in the building in integer format',
                  ),
                  name: type('string').describe('The building name'),
                }).describe('The building where the measurements were taken'),
                'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
                  'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                ),
                lat: type('number >= -90 & number <= 90').describe(
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                ),
                lng: type('number >= -180 & number <= 180').describe(
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                ),
                'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
                  "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                ),
                'speed?': type('number.integer >= 0').describe(
                  'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                ),
                'timestamp?': type(
                  'number.integer >= 2 & number.integer <= 4102448400000',
                ).describe('Timestamp of the position'),
                'type?': type('string').describe(
                  "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                ),
                'wlancount?': type('number.integer >= 1 & number.integer <= 254').describe(
                  "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                ),
              }).describe('The device location'),
              'system?': type({
                'client?': type({
                  'accelerometerSensorRange?': type(
                    type('number.integer >= -1000 & number.integer <= 1000').array(),
                  )
                    .and(type('unknown[] <= 5'))
                    .describe(
                      'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                    ),
                  'diagnosticscode?': type('number').describe('Device diagnostics code.'),
                  'diskquota?': type('number >= 0').describe('Available disk quota in kilobytes.'),
                  'firmware?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
                    )
                    .describe('Device firmware version information'),
                  'hasAccelerometerSensor?': type('boolean').describe(
                    'True if a device has a sensor to measure acceleration.',
                  ),
                  'hasAttachSensor?': type('boolean').describe(
                    'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                  ),
                  'hasHumiditySensor?': type('boolean').describe(
                    'True if a device has a sensor to measure humidity.',
                  ),
                  'hasNoBattery?': type('boolean').describe('False if a device has a battery.'),
                  'hasPressureSensor?': type('boolean').describe(
                    'True if a device has a sensor to measure pressure.',
                  ),
                  'hasTamperSensor?': type('boolean').describe(
                    'True if a device has a sensor to detect if device is disassembled.',
                  ),
                  'hasTemperatureSensor?': type('boolean').describe(
                    'True if a device has a sensor to measure temperature.',
                  ),
                  'homenetwork?': type(
                    type(
                      type({
                        'mcc?': type('number.integer >= 200 & number.integer <= 999').describe(
                          'Mobile Country Code',
                        ),
                        'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
                          'Mobile Network Code',
                        ),
                        'nid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                          'Network Id, NID',
                        ),
                        'sid?': type('number.integer >= 1 & number.integer <= 32767').describe(
                          'System Id, SID',
                        ),
                      }).describe(
                        'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                      ),
                    ).array(),
                  )
                    .and(type('unknown[] <= 2'))
                    .describe(
                      'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                    ),
                  'manufacturer?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Manufacturer of the device (hardware)'),
                  'model?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Model of the device (hardware)'),
                  'modules?': type(
                    type(
                      type({
                        'firmwareVersion?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                          )
                          .describe('Installed firmware version'),
                        'manufacturer?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Manufacturer name'),
                        'model?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Model or chip name'),
                      }).describe('Software information of an updateable chip.'),
                    ).array(),
                  )
                    .and(type('unknown[] <= 10'))
                    .describe('Software information of all updateable chips.'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Name of the client software accessing the HERE API'),
                  'platform?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe(
                      'Software platform information of the device, for example operating system name and version.',
                    ),
                  'version?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                    )
                    .describe(
                      'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                    ),
                }).describe('Information about the client device.\n'),
                'computed?': type({
                  'lastMovedTimestamp?': type('number.integer').describe(
                    'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                  ),
                  'moving?': type('boolean').describe(
                    'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                  ),
                  'online?': type('boolean').describe(
                    "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
                  ),
                  'outlier?': type({
                    'correctedPosition?': type({
                      accuracy: type('number >= 0').describe(
                        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                      ),
                      lat: type('number >= -90 & number <= 90').describe(
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      ),
                      lng: type('number >= -180 & number <= 180').describe(
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      ),
                      'timestamp?': type(
                        'number.integer >= 2 & number.integer <= 4102448400000',
                      ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                    }).describe('HERE Tracking estimate of more correct position.'),
                    reason: type('string').describe(
                      'Reason why position was considered to be an outlier.',
                    ),
                  }).describe(
                    'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                  ),
                }).describe('Values computed by HERE Tracking based on other data available.'),
                'iccid?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'),
                  )
                  .describe('SIM card integrated circuit card identifier (ICCID)'),
                'imsi?': type('string')
                  .and(/^[0-9]{1,15}$/)
                  .describe("The IMSI of the device's SIM card.\n"),
                'mode?': type("'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'").describe(
                  "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                ),
                'phoneNumber?': type('string')
                  .and(/^\+[1-9]\d{1,14}$/)
                  .describe(
                    'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                  ),
                'reportedSensorData?': type({
                  'accelerationG?': type('number >= -100 & number <= 100').describe(
                    'A g-force value of acceleration.',
                  ),
                  'batteryIsCharging?': type('boolean').describe(
                    'True if device battery is charging.',
                  ),
                  'batteryLevel?': type('number.integer >= 0 & number.integer <= 100').describe(
                    'A value of percentage battery level.',
                  ),
                  'deviceIsAttached?': type('boolean').describe(
                    'True if device is attached to an object.',
                  ),
                  'deviceIsStationary?': type('boolean').describe(
                    "True if device hasn't detected movement.",
                  ),
                  'deviceIsTampered?': type('boolean').describe('True if device is tampered.'),
                  'pressureHpa?': type('number >= 300 & number <= 1500').describe(
                    'A value of pressure in hectopascal.',
                  ),
                  'relativeHumidity?': type('number >= 0 & number <= 100').describe(
                    'A value of relative humidity in percent.',
                  ),
                  'temperatureC?': type('number >= -70 & number <= 100').describe(
                    'A value of temperature in celcius.',
                  ),
                  'tiltDegree?': type('number').describe('A value of tilt in degrees.'),
                }).describe('The last known device sensor data reported by the device.\n'),
                'stateVersion?': type('number.integer >= 0').describe(
                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                ),
              }).describe(
                'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
              ),
              'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
              ),
            }).describe(
              'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
            ),
          }).describe('The data that Shadows persists for each device.\n'),
          'trackingId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
        }),
      ).array(),
    }),
  )
  .configure({ ref: 'responseListDevices' })

export type ResponseListDevices = typeof ResponseListDevicesSchema.infer

export const ResponseLocationBodySchema = type({
  'address?': type({
    'city?': type('string')
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('City'),
    'country?': type('string')
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('Country'),
    'postalCode?': type('string')
      .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
      .describe('Postal code'),
    'state?': type('string')
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('State'),
    'street?': type('string')
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('Street address'),
  }).describe('Location address.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the location.'),
  'externalLocationId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('External location id in external cloud'),
  'geofenceId?': type('string.uuid').describe(
    'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
  ),
  'location?': type({
    lat: type('number >= -90 & number <= 90').describe(
      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
    ),
    lng: type('number >= -180 & number <= 180').describe(
      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
    ),
  }).describe('Location coordinates.'),
  locationId: type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Location ID'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the location.'),
  '+': 'reject',
})
  .describe('Location object body.')
  .configure({ ref: 'responseLocationBody' })

export type ResponseLocationBody = typeof ResponseLocationBodySchema.infer

export const ResponseLoginSchema = type({
  'accessToken?': 'string',
  'expiresIn?': type('number.integer').describe(
    'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
  ),
  'realm?': type('string').describe('Current realm ID'),
  'refreshToken?': 'string',
  'tokenType?': type('string').describe('The token type is bearer'),
  'userId?': type('string')
    .and(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('The HERE Account ID of a user.'),
}).configure({ ref: 'responseLogin' })

export type ResponseLogin = typeof ResponseLoginSchema.infer

export const ResponseProjectFeaturesSchema = type({
  'data?': type({}).describe('Project specific data that can be set by a project admin'),
  indoorPositioning: type('boolean').describe(
    'Flag telling if indoor positioning is enabled for the project.',
  ),
  licenseStatus: type({
    expired: type('boolean').describe('True if a license has expired.'),
    'expiryDate?': type('string').describe('A license expiration date.'),
  }).describe('License status of the project'),
  licenseType: type('string').describe('License type of the project'),
  '+': 'reject',
}).configure({ ref: 'responseProjectFeatures' })

export type ResponseProjectFeatures = typeof ResponseProjectFeaturesSchema.infer

export const ResponseRegistrationsSchema = type({
  'count?': 'number',
  'data?': 'string[]',
}).configure({ ref: 'responseRegistrations' })

export type ResponseRegistrations = typeof ResponseRegistrationsSchema.infer

export const ResponseRegistrationsV3Schema = type(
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
        type(
          type(
            type({
              channelId: type('string.uuid').describe('channel ID\n'),
              channelType: "'webhook'",
              'eventSource?': type(
                "'attach' | 'battery' | 'geofence' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration' | 'dwelling' | 'stock' | 'detention' | 'utilization' | 'online' | 'shipmentSchedule'",
              ).describe('The event source rule type.\n'),
              'eventType?': type
                .enumerated(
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
                )
                .describe(
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                ),
              'initialState?': type('boolean').describe(
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
              ),
              'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
              url: type('string').describe(
                'A URL for webhook notifications capable of receiving POST requests.\n',
              ),
            }),
          ).or(
            type({
              channelId: type('string.uuid').describe('channel ID\n'),
              channelType: "'email'",
              'emailBounce?': type('boolean').describe(
                "emailBounce property is set `true` if emails to the user's email address bounce. For those\nemails the notifications can no longer be sent. Such channel cannot be re-activated but it needs\nto be deleted and created again after the email has been changed in HERE Account.\n",
              ),
              'eventSource?': type(
                "'attach' | 'battery' | 'geofence' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration' | 'dwelling' | 'stock' | 'detention' | 'utilization' | 'online' | 'shipmentSchedule'",
              ).describe('The event source rule type.\n'),
              'eventType?': type
                .enumerated(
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
                )
                .describe(
                  'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
                ),
              'initialState?': type('boolean').describe(
                'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
              ),
              'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
              userId: type('string')
                .and(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .describe('User Id.\n'),
            }),
          ),
        ).or(
          type({
            channelId: type('string.uuid').describe('channel ID\n'),
            channelType: "'browserPull'",
            'eventSource?': type(
              "'attach' | 'battery' | 'geofence' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration' | 'dwelling' | 'stock' | 'detention' | 'utilization' | 'online' | 'shipmentSchedule'",
            ).describe('The event source rule type.\n'),
            'eventType?': type
              .enumerated(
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
              )
              .describe(
                'Type of the event.\n\nAn event is created every time an associated rule or geofence is triggered by a device ingestion.\nThe event type depends on the data the device sends.\n\nSensors that report numerical data (such as battery, humidity, pressure and temperature sensors),\ngenerate an event when the reported sensor reading of the device goes in or out of range, which is configured in the rule.\nThis produces events of BELOW_RANGE, IN_RANGE and ABOVE_RANGE types.\n\nSensors that report boolean data (such as attach and tamper sensors), generate events when the device \ntransitions from one state to another, either from `false` to `true` or vice versa.\nThis produces events of FALSE_TO_TRUE and TRUE_TO_FALSE types.\nThe same event types are also generated by the online rule when the device state changes from `offline` \n(when the device has stopped ingesting data) to `online` (when the device data ingestion has resumed) \nor vice versa.\n\nThe acceleration sensor generates events whenever the reported sensor reading \ncrosses the acceleration threshold (for example, when the device was dropped).\nThis produces events of the type EVENT. \nSuch events are stateless.\n\nEvents of INSIDE_GEOFENCE and OUTSIDE_GEOFENCE types are generated when the device enters or exits\na geofence associated with the device.\n\nEvents of DWELLING_STARTED type are generated when the device has\nstayed inside an associated geofence for longer than the threshold duration. \nDWELLING_ENDED type events are generated when dwelling of the device has ended.\n\nEvents of DETENTION_STARTED type are generated when the device has been\nstationary for longer than the threshold duration, regardless whether the device is inside \nor outside of any geofence. \nDETENTION_ENDED type events will be generated when the device starts moving again.\n\nEvents of UNUTILIZED type are generated when the device has been stationary for longer than the\nthreshold duration.\nUTILIZED type events are generated when the device starts moving again after having been stationary.\n\nEvents of OVERSTOCK, NORMAL_VOLUME and UNDERSTOCK types are generated when the number of assets\ninside a geofence crosses the `minVolume` and `maxVolume` thresholds of an associated stock rule.\n\nEvents of SHIPMENT_EARLY, SHIPMENT_ON_TIME and SHIPMENT_DELAYED types are generated when a shipment\nis too early, on time or delayed.\n',
              ),
            'initialState?': type('boolean').describe(
              'Events with the `initialState` property set as `true` are generated when the rule is \nevaluated for the first time. It indicates the fact that this is the initial evaluation \nstate, which would serve as a starting point for the subsequent rule evaluations.\nThe rest of the rule events would represent a transition of a device or a shipment or \na geofence from one state to another and their `initialState` property will be set to `false`.\n',
            ),
            'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
            userId: type('string')
              .and(/^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('User Id.\n'),
          }),
        ),
      ).array(),
    }),
  )
  .describe(
    'Response body contains an array of notification registration objects, count indicating the number of registrations,\nand pageToken if available. If no registrations are found, an object with empty data array is returned.\n',
  )
  .configure({ ref: 'responseRegistrationsV3' })

export type ResponseRegistrationsV3 = typeof ResponseRegistrationsV3Schema.infer

export const ResponseRelevantShipmentsSchema = type({
  'items?': type(
    type({
      'currentSegmentCalculatedEta?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'currentSegmentCalculatedEtd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'currentSegmentId?': type('string')
        .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Segment ID'),
      'currentSegmentProvidedEta?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'currentSegmentProvidedEtd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'currentSegmentStartedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'currentSegmentStatus?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
        'Status of the segment',
      ),
      'shipmentId?': type('string')
        .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Shipment ID'),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'responseRelevantShipments' })

export type ResponseRelevantShipments = typeof ResponseRelevantShipmentsSchema.infer

export const ResponseReportsByJsonSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type(
      type(
        type(
          type({
            timestamp: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp of the beginning of the interval\n'),
            value: type('number').describe(
              'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
            ),
          }),
        ).or(
          type({
            trackingId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Tracking ID on which the `value` is calculated\n'),
            value: type('number').describe(
              'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
            ),
          }),
        ),
      ).or(
        type({
          geofenceId: type('string.uuid').describe(
            'Geofence ID on which the `value` is calculated\n',
          ),
          value: type('number').describe(
            'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
          ),
        }),
      ),
    ).or(
      type({
        timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp of the beginning of the event\n'),
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        value: type('number').describe('Duration of the event in seconds'),
      }),
    ),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  status: type("'pending' | 'started' | 'completed' | 'failed'").describe(
    "Status of the report creation. \nWhen the status is `pending` or `started`, re-check the status later again. \nThe actual reports can be queried only when the report creation status is 'completed'.\n",
  ),
  '+': 'reject',
}).configure({ ref: 'responseReportsByJson' })

export type ResponseReportsByJson = typeof ResponseReportsByJsonSchema.infer

export const ResponseResourcesSchema = type({
  count: type('number.integer').describe('number of items returned in the response'),
  items: type(type({ resourceId: 'string' }).describe('matching resource id'))
    .array()
    .describe('Array of matching resource ids'),
  limit: type('number.integer').describe('number of items as specified in request'),
  'nextPageToken?': type('string').describe('token to fetch the next page'),
  total: type('number.integer').describe(
    'total number of items at the moment when the first page was requested',
  ),
  '+': 'reject',
}).configure({ ref: 'responseResources' })

export type ResponseResources = typeof ResponseResourcesSchema.infer

export const ResponseRetrieveBatchSchema = type(
  type({
    'appId?': type('string')
      .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
      .describe('Virtual device application ID, only present when the device is virtual'),
    'body?': type({
      'desired?': type({
        'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
        'system?': type({
          'detectOutliers?': type('boolean').describe(
            'A boolean value that sets outlier detection on or off',
          ),
          'disableTracking?': type({
            'periods?': type(
              type(
                type({
                  'begin?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                  ),
                  'end?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                  ),
                }),
              ).array(),
            )
              .and(type('0 <= unknown[] <= 1'))
              .describe(
                'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
              ),
            'position?': type(
              type(
                type("'all'").describe(
                  'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                ),
              ).or(
                type(
                  type(
                    type(
                      "'bt' | 'country' | 'gsm' | 'wcdma' | 'tdscdma' | 'lte' | 'cdma' | 'wlan' | 'gps'",
                    ).describe(
                      'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                    ),
                  ).array(),
                ).and(type('unknown[] >= 1')),
              ),
            )
              .or(
                type("''").describe(
                  'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                ),
              )
              .describe('Define position methods to be disabled'),
            'sensors?': type(
              type(
                type("'all'").describe(
                  'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                ),
              ).or(
                type(
                  type(
                    type(
                      "'accelerationG' | 'deviceIsAttached' | 'deviceIsStationary' | 'batteryIsCharging' | 'batteryLevel' | 'pressureHpa' | 'relativeHumidity' | 'deviceIsTampered' | 'temperatureC' | 'tiltDegree'",
                    ).describe(
                      'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                    ),
                  ).array(),
                ).and(type('unknown[] >= 1')),
              ),
            )
              .or(
                type("''").describe(
                  'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                ),
              )
              .describe('Define sensors to be disabled'),
          }).describe(
            'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
          ),
          lastModifiedGeofenceTimestamp: type(
            'number.integer >= 0 & number.integer <= 4102448400000',
          ).describe(
            "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
          ),
          'rate?': type({
            'distanceM?': type('number >= 0').describe(
              'Send an update if the device has moved farther than the specified distance in meters',
            ),
            'sampleMs?': type('number >= 0').describe(
              'The rate at which to sample signals in milliseconds',
            ),
            'sendMs?': type('number >= 0').describe(
              'The rate at which to send sample results in milliseconds',
            ),
          }).describe(
            'This can be used to specify the rates at which the device performs certain tasks.',
          ),
          'sensorAlarmConfig?': type({
            'alertAccelerationGMax?': type('number').describe(
              'An upper threshold value for acceleration in g-forces.',
            ),
            'alertAccelerationGMin?': type('number').describe(
              'A lower threshold value for acceleration in g-forces.',
            ),
            'alertBatteryLevelPMax?': type('number').describe(
              'An upper threshold value for battery level percentage.',
            ),
            'alertBatteryLevelPMin?': type('number').describe(
              'A lower threshold value for battery level percentage.',
            ),
            'alertPressureHpaMax?': type('number').describe(
              'An upper threshold value for pressure in hectopascals.',
            ),
            'alertPressureHpaMin?': type('number').describe(
              'A lower threshold value for pressure in hectopascals.',
            ),
            'alertRelativeHumidityMax?': type('number').describe(
              'An upper threshold value for relative humidity percentage.',
            ),
            'alertRelativeHumidityMin?': type('number').describe(
              'A lower threshold value for relative humidity percentage.',
            ),
            'alertTemperatureCMax?': type('number').describe(
              'An upper threshold value for temperature in degrees Celsius.',
            ),
            'alertTemperatureCMin?': type('number').describe(
              'A lower threshold value for temperature in degrees Celsius.',
            ),
            'alertTiltDegreeMax?': type('number').describe(
              'An upper threshold value for tilt in degrees.',
            ),
            'alertTiltDegreeMin?': type('number').describe(
              'A lower threshold value for tilt in degrees.',
            ),
            'isAttachAlertEnabled?': type('boolean').describe(
              'True if attach sensor alert in device is enabled.',
            ),
            'isTamperAlertEnabled?': type('boolean').describe(
              'True if tamper sensor alert in device is enabled.',
            ),
          }).describe('The device sensors alarm configuration.\n'),
          'sensorLoggingConfigurations?': type(
            type(
              type({
                'samplingFrequency?': type('number >= 1').describe(
                  'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                ),
                type: type(
                  "'acceleration' | 'pressure' | 'temperature' | 'humidity' | 'gnss'",
                ).describe('Type of single sensor logging configuration'),
                '+': 'reject',
              }),
            ).array(),
          )
            .and(type('0 <= unknown[] <= 5'))
            .describe('An array of objects that holds sensor logging configurations'),
          'sensorLoggingEnabled?': type('boolean').describe(
            'Flag that sets sensor logging on or off',
          ),
          stateVersion: type('number.integer >= 0').describe(
            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
          ),
          'syncGeofences?': type('boolean').describe(
            'A boolean value that sets efficient geofencing on or off',
          ),
          'wlanConfigurations?': type(
            type(
              type({
                'password?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                  )
                  .describe(
                    "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                  ),
                securityMode: type("'none' | 'wpa2psk'").describe('Selected security mode'),
                ssid: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                  )
                  .describe(
                    'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                  ),
                'ssidIsHidden?': type('boolean').describe('Flag that informs if SSID is hidden'),
                '+': 'reject',
              }),
            ).array(),
          )
            .and(type('0 <= unknown[] <= 10'))
            .describe('An array of objects that holds wlan configurations'),
          'wlanConnectivityEnabled?': type('boolean').describe(
            'A boolean value that sets wlan connectivity on or off',
          ),
        }).describe('Contains device configuration settings.\n'),
        'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
        ),
      }).describe('The desired shadow of the device.\n'),
      'reported?': type({
        'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
        'position?': type({
          accuracy: type('number >= 0').describe(
            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
          ),
          'alt?': type('number').describe(
            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
          ),
          'altaccuracy?': type('number >= 0').describe(
            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
          ),
          'confidence?': type('number.integer >= 50 & number.integer <= 95').describe(
            'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
          ),
          'floor?': type({
            id: type('string').describe('The building id'),
            level: type('number >= -999 & number <= 999').describe(
              'The floor in the building in integer format',
            ),
            name: type('string').describe('The building name'),
          }).describe('The building where the measurements were taken'),
          'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
          ),
          lat: type('number >= -90 & number <= 90').describe(
            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          ),
          lng: type('number >= -180 & number <= 180').describe(
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          ),
          'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
          ),
          'speed?': type('number.integer >= 0').describe(
            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
          ),
          'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
            'Timestamp of the position',
          ),
          'type?': type('string').describe(
            "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
          ),
          'wlancount?': type('number.integer >= 1 & number.integer <= 254').describe(
            "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
          ),
        }).describe('The device location'),
        'system?': type({
          'client?': type({
            'accelerometerSensorRange?': type(
              type('number.integer >= -1000 & number.integer <= 1000').array(),
            )
              .and(type('unknown[] <= 5'))
              .describe(
                'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
              ),
            'diagnosticscode?': type('number').describe('Device diagnostics code.'),
            'diskquota?': type('number >= 0').describe('Available disk quota in kilobytes.'),
            'firmware?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
              )
              .describe('Device firmware version information'),
            'hasAccelerometerSensor?': type('boolean').describe(
              'True if a device has a sensor to measure acceleration.',
            ),
            'hasAttachSensor?': type('boolean').describe(
              'True if a device has a sensor to detect if the device is attached to or detached from an object.',
            ),
            'hasHumiditySensor?': type('boolean').describe(
              'True if a device has a sensor to measure humidity.',
            ),
            'hasNoBattery?': type('boolean').describe('False if a device has a battery.'),
            'hasPressureSensor?': type('boolean').describe(
              'True if a device has a sensor to measure pressure.',
            ),
            'hasTamperSensor?': type('boolean').describe(
              'True if a device has a sensor to detect if device is disassembled.',
            ),
            'hasTemperatureSensor?': type('boolean').describe(
              'True if a device has a sensor to measure temperature.',
            ),
            'homenetwork?': type(
              type(
                type({
                  'mcc?': type('number.integer >= 200 & number.integer <= 999').describe(
                    'Mobile Country Code',
                  ),
                  'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
                    'Mobile Network Code',
                  ),
                  'nid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                    'Network Id, NID',
                  ),
                  'sid?': type('number.integer >= 1 & number.integer <= 32767').describe(
                    'System Id, SID',
                  ),
                }).describe(
                  'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                ),
              ).array(),
            )
              .and(type('unknown[] <= 2'))
              .describe(
                'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
              ),
            'manufacturer?': type('string')
              .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Manufacturer of the device (hardware)'),
            'model?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Model of the device (hardware)'),
            'modules?': type(
              type(
                type({
                  'firmwareVersion?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                    )
                    .describe('Installed firmware version'),
                  'manufacturer?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Manufacturer name'),
                  'model?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Model or chip name'),
                }).describe('Software information of an updateable chip.'),
              ).array(),
            )
              .and(type('unknown[] <= 10'))
              .describe('Software information of all updateable chips.'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Name of the client software accessing the HERE API'),
            'platform?': type('string')
              .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe(
                'Software platform information of the device, for example operating system name and version.',
              ),
            'version?': type('string')
              .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
              .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
              .describe(
                'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
              ),
          }).describe('Information about the client device.\n'),
          'computed?': type({
            'lastMovedTimestamp?': type('number.integer').describe(
              'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
            ),
            'moving?': type('boolean').describe(
              'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
            ),
            'online?': type('boolean').describe(
              "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
            ),
            'outlier?': type({
              'correctedPosition?': type({
                accuracy: type('number >= 0').describe(
                  "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                ),
                lat: type('number >= -90 & number <= 90').describe(
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                ),
                lng: type('number >= -180 & number <= 180').describe(
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                ),
                'timestamp?': type(
                  'number.integer >= 2 & number.integer <= 4102448400000',
                ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
              }).describe('HERE Tracking estimate of more correct position.'),
              reason: type('string').describe(
                'Reason why position was considered to be an outlier.',
              ),
            }).describe(
              'Indicates that HERE Tracking detected position to be a possible outlier.\n',
            ),
          }).describe('Values computed by HERE Tracking based on other data available.'),
          'iccid?': type('string')
            .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
            .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
            .describe('SIM card integrated circuit card identifier (ICCID)'),
          'imsi?': type('string')
            .and(/^[0-9]{1,15}$/)
            .describe("The IMSI of the device's SIM card.\n"),
          'mode?': type("'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'").describe(
            "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
          ),
          'phoneNumber?': type('string')
            .and(/^\+[1-9]\d{1,14}$/)
            .describe(
              'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
            ),
          'reportedSensorData?': type({
            'accelerationG?': type('number >= -100 & number <= 100').describe(
              'A g-force value of acceleration.',
            ),
            'batteryIsCharging?': type('boolean').describe('True if device battery is charging.'),
            'batteryLevel?': type('number.integer >= 0 & number.integer <= 100').describe(
              'A value of percentage battery level.',
            ),
            'deviceIsAttached?': type('boolean').describe(
              'True if device is attached to an object.',
            ),
            'deviceIsStationary?': type('boolean').describe(
              "True if device hasn't detected movement.",
            ),
            'deviceIsTampered?': type('boolean').describe('True if device is tampered.'),
            'pressureHpa?': type('number >= 300 & number <= 1500').describe(
              'A value of pressure in hectopascal.',
            ),
            'relativeHumidity?': type('number >= 0 & number <= 100').describe(
              'A value of relative humidity in percent.',
            ),
            'temperatureC?': type('number >= -70 & number <= 100').describe(
              'A value of temperature in celcius.',
            ),
            'tiltDegree?': type('number').describe('A value of tilt in degrees.'),
          }).describe('The last known device sensor data reported by the device.\n'),
          'stateVersion?': type('number.integer >= 0').describe(
            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
          ),
        }).describe(
          'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
        ),
        'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
        ),
      }).describe(
        'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
      ),
    }).describe('The data that Shadows persists for each device.\n'),
    'externalId?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Virtual device external ID, only present when the device is virtual'),
    'statusCode?': 'number.integer',
    'trackingId?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      ),
  }),
)
  .array()
  .configure({ ref: 'responseRetrieveBatch' })

export type ResponseRetrieveBatch = typeof ResponseRetrieveBatchSchema.infer

export const ResponseRuleByJsonSchema = type({
  rule: type(
    type(
      type(
        type(
          type(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              threshold: type({
                durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                  'Duration in seconds',
                ),
                '+': 'reject',
              }).describe(
                'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
              ),
              type: type("'utilization'").describe('The rule type'),
              '+': 'reject',
            }),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              threshold: type({
                durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                  'Duration in seconds',
                ),
                '+': 'reject',
              }).describe(
                'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
              ),
              type: type("'detention'").describe('The rule type'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            threshold: type({
              durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                'Duration in seconds',
              ),
              '+': 'reject',
            }).describe(
              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
            ),
            type: type("'dwelling'").describe('The rule type'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Rule description'),
          geofenceId: type('string.uuid').describe('Geofence ID'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Rule name'),
          threshold: type({
            'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
            'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
            '+': 'reject',
          }),
          type: type("'stock'").describe('The rule type'),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Rule description'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Rule name'),
        type: type("'online'").describe('The rule type'),
        '+': 'reject',
      }),
    ),
  ).or(
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Rule description'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Rule name'),
      threshold: type({
        'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
        ),
        'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
        ),
        '+': 'reject',
      }),
      type: type("'shipmentSchedule'").describe('The rule type'),
      '+': 'reject',
    }),
  ),
  ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
}).configure({ ref: 'responseRuleByJson' })

export type ResponseRuleByJson = typeof ResponseRuleByJsonSchema.infer

export const ResponseRulesByJsonSchema = type({
  count: type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  items: type(
    type({
      rule: type(
        type(
          type(
            type(
              type(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                  ),
                  type: type("'utilization'").describe('The rule type'),
                  '+': 'reject',
                }),
              ).or(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                  ),
                  type: type("'detention'").describe('The rule type'),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                  )
                  .describe('Rule description'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Rule name'),
                threshold: type({
                  durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                    'Duration in seconds',
                  ),
                  '+': 'reject',
                }).describe(
                  'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                ),
                type: type("'dwelling'").describe('The rule type'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              geofenceId: type('string.uuid').describe('Geofence ID'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              threshold: type({
                'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
                'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
                '+': 'reject',
              }),
              type: type("'stock'").describe('The rule type'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            type: type("'online'").describe('The rule type'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Rule description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Rule name'),
          threshold: type({
            'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
            ),
            'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
            ),
            '+': 'reject',
          }),
          type: type("'shipmentSchedule'").describe('The rule type'),
          '+': 'reject',
        }),
      ),
      ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
    }),
  ).array(),
  limit: type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
  '+': 'reject',
}).configure({ ref: 'responseRulesByJson' })

export type ResponseRulesByJson = typeof ResponseRulesByJsonSchema.infer

export const ResponseSegmentBodySchema = type({
  'calculatedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Calculated  ETA for the segment'),
  'calculatedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Calculated ETD for the segment'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when this segment created'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the segment'),
  'destination?': type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Destination location of this segment'),
  'endedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when this segment ended'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the segment'),
  'origin?': type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Origin location of this segment'),
  'providedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('User provided ETA for the segment'),
  'providedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('User provided ETD for the segment'),
  'segmentId?': type('string')
    .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Segment ID'),
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when this segment started'),
  'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
    'Status of the segment',
  ),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    ),
  'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
    'Transport mode of the segment',
  ),
  '+': 'reject',
})
  .describe('Segment details')
  .configure({ ref: 'responseSegmentBody' })

export type ResponseSegmentBody = typeof ResponseSegmentBodySchema.infer

export const ResponseSegmentPlanBodySchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the segment'),
  'destination?': type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Destination location of this segment'),
  'durationS?': type('number.integer >= 0').describe('Segment duration in seconds.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the segment'),
  'origin?': type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Origin location of this segment'),
  'segmentPlanId?': type('string')
    .and(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Segment plan ID'),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    ),
  'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
    'Transport mode of the segment',
  ),
  '+': 'reject',
})
  .describe('Segment plan details')
  .configure({ ref: 'responseSegmentPlanBody' })

export type ResponseSegmentPlanBody = typeof ResponseSegmentPlanBodySchema.infer

export const ResponseSegmentsWithShipmentIdSchema = type({
  'count?': type('number.integer >= 0 & number.integer <= 100').describe(
    'Number of items returned in the response',
  ),
  'items?': type(
    type({
      'calculatedEta?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Calculated  ETA for the segment'),
      'calculatedEtd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Calculated ETD for the segment'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when this segment created'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of the segment'),
      'destination?': type('string')
        .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Destination location of this segment'),
      'endedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when this segment ended'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Name of the segment'),
      'origin?': type('string')
        .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Origin location of this segment'),
      'providedEta?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User provided ETA for the segment'),
      'providedEtd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User provided ETD for the segment'),
      'segmentId?': type('string')
        .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Segment ID'),
      'shipmentId?': type('string')
        .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Shipment ID'),
      'startedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when this segment started'),
      'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
        'Status of the segment',
      ),
      'trackingId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
        'Transport mode of the segment',
      ),
    }).describe('Segment details with shipmentId'),
  ).array(),
  'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of items as specified in request',
  ),
  'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
}).configure({ ref: 'responseSegmentsWithShipmentId' })

export type ResponseSegmentsWithShipmentId = typeof ResponseSegmentsWithShipmentIdSchema.infer

export const ResponseSensorRuleByJsonSchema = type({
  'description?': 'string',
  id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
  'name?': 'string',
  'range?': type({
    begin: type('number').describe('The lower threshold value.'),
    end: type('number').describe('The upper threshold value.'),
  }),
  'threshold?': type({ value: type('number').describe('Threshold value') }),
  type: type(
    "'attach' | 'battery' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration'",
  ).describe('The sensor type.'),
})
  .describe('Response body contains a single sensor rule object')
  .configure({ ref: 'responseSensorRuleByJson' })

export type ResponseSensorRuleByJson = typeof ResponseSensorRuleByJsonSchema.infer

export const ResponseSensorRulesByJsonSchema = type(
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
          'description?': 'string',
          id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
          'name?': 'string',
          'range?': type({
            begin: type('number').describe('The lower threshold value.'),
            end: type('number').describe('The upper threshold value.'),
          }),
          'threshold?': type({ value: type('number').describe('Threshold value') }),
          type: type(
            "'attach' | 'battery' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration'",
          ).describe('The sensor type.'),
        }).describe('Response body contains a single sensor rule object'),
      ).array(),
    }),
  )
  .describe(
    'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
  )
  .configure({ ref: 'responseSensorRulesByJson' })

export type ResponseSensorRulesByJson = typeof ResponseSensorRulesByJsonSchema.infer

export const ResponseShipmentBodySchema = type({
  autoStart: type('boolean').describe(
    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
  ),
  'calculatedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Calculated  ETA for the shipment'),
  'calculatedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Calculated ETD for the shipment'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when the shipment has been created'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the shipment'),
  'endedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when the shipment ended'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the shipment'),
  'providedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('User provided ETA for the shipment'),
  'providedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('User provided ETD for the shipment'),
  'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
    .and(type('unknown[] <= 10'))
    .describe('Array of `ruleId`s to associate with the shipment'),
  segments: type(
    type({
      'calculatedEta?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Calculated  ETA for the segment'),
      'calculatedEtd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Calculated ETD for the segment'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when this segment created'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of the segment'),
      'destination?': type('string')
        .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Destination location of this segment'),
      'endedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when this segment ended'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Name of the segment'),
      'origin?': type('string')
        .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Origin location of this segment'),
      'providedEta?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User provided ETA for the segment'),
      'providedEtd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User provided ETD for the segment'),
      'segmentId?': type('string')
        .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Segment ID'),
      'startedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp indicating when this segment started'),
      'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
        'Status of the segment',
      ),
      'trackingId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
        'Transport mode of the segment',
      ),
      '+': 'reject',
    }).describe('Segment details'),
  )
    .array()
    .describe('Array containing the segment details'),
  shipmentId: type('string')
    .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment ID'),
  'shipmentPlanId?': type('string')
    .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe("A shipment plan's id that the shipment was generated from."),
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when the shipment started'),
  status: type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
    'Status of the shipment',
  ),
  'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
  '+': 'reject',
})
  .describe('Shipment details')
  .configure({ ref: 'responseShipmentBody' })

export type ResponseShipmentBody = typeof ResponseShipmentBodySchema.infer

export const ResponseShipmentPlanSchema = type({
  'autoStart?': type('boolean').describe(
    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when the shipment plan has been created'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the shipment'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the shipment'),
  'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
    .and(type('unknown[] <= 10'))
    .describe('Array of `ruleId`s to associate with the shipment'),
  segments: type(
    type(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the segment'),
        'destination?': type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Destination location of this segment'),
        'durationS?': type('number.integer >= 0').describe('Segment duration in seconds.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the segment'),
        'origin?': type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Origin location of this segment'),
        'segmentPlanId?': type('string')
          .and(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Segment plan ID'),
        'trackingId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
          'Transport mode of the segment',
        ),
        '+': 'reject',
      }).describe('Segment plan details'),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 20'))
    .describe('Array of objects each defining the origin and destination of the segment'),
  shipmentPlanId: type('string')
    .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment plan ID'),
  'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
  '+': 'reject',
}).configure({ ref: 'responseShipmentPlan' })

export type ResponseShipmentPlan = typeof ResponseShipmentPlanSchema.infer

export const ResponseShipmentsAssociatedWithRuleSchema = type(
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
        type('string')
          .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Shipment ID'),
      )
        .array()
        .describe('Array of shipment IDs'),
    }),
  )
  .describe(
    'Response body contains an array of shipment IDs, count indicating the number of returned devices,\nand pageToken if available. If no shipments are found, an object with empty data array is returned.\n',
  )
  .configure({ ref: 'responseShipmentsAssociatedWithRule' })

export type ResponseShipmentsAssociatedWithRule =
  typeof ResponseShipmentsAssociatedWithRuleSchema.infer

export const ResponseTelemetrySchema = type({
  'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
  'system?': type({
    'detectOutliers?': type('boolean').describe(
      'A boolean value that sets outlier detection on or off',
    ),
    'disableTracking?': type({
      'periods?': type(
        type(
          type({
            'begin?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
            ),
            'end?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
            ),
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 1'))
        .describe(
          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
        ),
      'position?': type(
        type(
          type("'all'").describe(
            'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
          ),
        ).or(
          type(
            type(
              type(
                "'bt' | 'country' | 'gsm' | 'wcdma' | 'tdscdma' | 'lte' | 'cdma' | 'wlan' | 'gps'",
              ).describe(
                'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
              ),
            ).array(),
          ).and(type('unknown[] >= 1')),
        ),
      )
        .or(
          type("''").describe(
            'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
          ),
        )
        .describe('Define position methods to be disabled'),
      'sensors?': type(
        type(
          type("'all'").describe(
            'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
          ),
        ).or(
          type(
            type(
              type(
                "'accelerationG' | 'deviceIsAttached' | 'deviceIsStationary' | 'batteryIsCharging' | 'batteryLevel' | 'pressureHpa' | 'relativeHumidity' | 'deviceIsTampered' | 'temperatureC' | 'tiltDegree'",
              ).describe(
                'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
              ),
            ).array(),
          ).and(type('unknown[] >= 1')),
        ),
      )
        .or(
          type("''").describe(
            'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
          ),
        )
        .describe('Define sensors to be disabled'),
    }).describe(
      'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
    ),
    lastModifiedGeofenceTimestamp: type(
      'number.integer >= 0 & number.integer <= 4102448400000',
    ).describe(
      "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
    ),
    'rate?': type({
      'distanceM?': type('number >= 0').describe(
        'Send an update if the device has moved farther than the specified distance in meters',
      ),
      'sampleMs?': type('number >= 0').describe(
        'The rate at which to sample signals in milliseconds',
      ),
      'sendMs?': type('number >= 0').describe(
        'The rate at which to send sample results in milliseconds',
      ),
    }).describe(
      'This can be used to specify the rates at which the device performs certain tasks.',
    ),
    'sensorAlarmConfig?': type({
      'alertAccelerationGMax?': type('number').describe(
        'An upper threshold value for acceleration in g-forces.',
      ),
      'alertAccelerationGMin?': type('number').describe(
        'A lower threshold value for acceleration in g-forces.',
      ),
      'alertBatteryLevelPMax?': type('number').describe(
        'An upper threshold value for battery level percentage.',
      ),
      'alertBatteryLevelPMin?': type('number').describe(
        'A lower threshold value for battery level percentage.',
      ),
      'alertPressureHpaMax?': type('number').describe(
        'An upper threshold value for pressure in hectopascals.',
      ),
      'alertPressureHpaMin?': type('number').describe(
        'A lower threshold value for pressure in hectopascals.',
      ),
      'alertRelativeHumidityMax?': type('number').describe(
        'An upper threshold value for relative humidity percentage.',
      ),
      'alertRelativeHumidityMin?': type('number').describe(
        'A lower threshold value for relative humidity percentage.',
      ),
      'alertTemperatureCMax?': type('number').describe(
        'An upper threshold value for temperature in degrees Celsius.',
      ),
      'alertTemperatureCMin?': type('number').describe(
        'A lower threshold value for temperature in degrees Celsius.',
      ),
      'alertTiltDegreeMax?': type('number').describe(
        'An upper threshold value for tilt in degrees.',
      ),
      'alertTiltDegreeMin?': type('number').describe(
        'A lower threshold value for tilt in degrees.',
      ),
      'isAttachAlertEnabled?': type('boolean').describe(
        'True if attach sensor alert in device is enabled.',
      ),
      'isTamperAlertEnabled?': type('boolean').describe(
        'True if tamper sensor alert in device is enabled.',
      ),
    }).describe('The device sensors alarm configuration.\n'),
    'sensorLoggingConfigurations?': type(
      type(
        type({
          'samplingFrequency?': type('number >= 1').describe(
            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
          ),
          type: type("'acceleration' | 'pressure' | 'temperature' | 'humidity' | 'gnss'").describe(
            'Type of single sensor logging configuration',
          ),
          '+': 'reject',
        }),
      ).array(),
    )
      .and(type('0 <= unknown[] <= 5'))
      .describe('An array of objects that holds sensor logging configurations'),
    'sensorLoggingEnabled?': type('boolean').describe('Flag that sets sensor logging on or off'),
    stateVersion: type('number.integer >= 0').describe(
      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
    ),
    'syncGeofences?': type('boolean').describe(
      'A boolean value that sets efficient geofencing on or off',
    ),
    'wlanConfigurations?': type(
      type(
        type({
          'password?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe(
              "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
            ),
          securityMode: type("'none' | 'wpa2psk'").describe('Selected security mode'),
          ssid: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
            .describe(
              'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
            ),
          'ssidIsHidden?': type('boolean').describe('Flag that informs if SSID is hidden'),
          '+': 'reject',
        }),
      ).array(),
    )
      .and(type('0 <= unknown[] <= 10'))
      .describe('An array of objects that holds wlan configurations'),
    'wlanConnectivityEnabled?': type('boolean').describe(
      'A boolean value that sets wlan connectivity on or off',
    ),
  }).describe('Contains device configuration settings.\n'),
  'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
  ),
})
  .describe('The desired shadow of the device.\n')
  .configure({ ref: 'responseTelemetry' })

export type ResponseTelemetry = typeof ResponseTelemetrySchema.infer

export const ResponseTokenSchema = type({
  'accessToken?': 'string',
  'expiresIn?': 'number.integer',
}).configure({ ref: 'responseToken' })

export type ResponseToken = typeof ResponseTokenSchema.infer

export const ResponseTokenExchangeSchema = type({
  'accessToken?': type('string').describe('Project-scoped access token.'),
  'expiresIn?': type('number.integer').describe(
    'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
  ),
  'issuedTokenType?': type('string').describe(
    'The type of token issued when grantType is "urn:ietf:params:oauth:grant-type:token-exchange".',
  ),
  'scope?': type('string').describe(
    'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
  ),
  'tokenType?': type('string').describe("The token type is 'Bearer'."),
}).configure({ ref: 'responseTokenExchange' })

export type ResponseTokenExchange = typeof ResponseTokenExchangeSchema.infer

export const ResponseTracesSchema = type(
  type(
    type({
      'count?': type('number.integer >= 0 & number.integer <= 1000').describe(
        'The number of items in the response.',
      ),
      'pageToken?': type('string').describe(
        'A token that can be used to retrieve the next page of the response.',
      ),
    }),
  ).and(type({})),
)
  .and(
    type({
      'data?': type(
        type({
          'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
          'position?': type({
            accuracy: type('number >= 0').describe(
              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
            ),
            'alt?': type('number').describe(
              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
            ),
            'altaccuracy?': type('number >= 0').describe(
              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
            ),
            'confidence?': type('number.integer >= 50 & number.integer <= 95').describe(
              'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
            ),
            'floor?': type({
              id: type('string').describe('The building id'),
              level: type('number >= -999 & number <= 999').describe(
                'The floor in the building in integer format',
              ),
              name: type('string').describe('The building name'),
            }).describe('The building where the measurements were taken'),
            'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
            ),
            lat: type('number >= -90 & number <= 90').describe(
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
            ),
            lng: type('number >= -180 & number <= 180').describe(
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
            ),
            'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
            ),
            'speed?': type('number.integer >= 0').describe(
              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
            ),
            'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
              'Timestamp of the position',
            ),
            'type?': type('string').describe(
              "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
            ),
            'wlancount?': type('number.integer >= 1 & number.integer <= 254').describe(
              "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
            ),
          }).describe('The device location'),
          'serverTimestamp?': type(
            'number.integer >= 2 & number.integer <= 4102448400000',
          ).describe(
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThis describes when the measurements were processed by the backend.\n',
          ),
          'system?': type({
            'client?': type({
              'accelerometerSensorRange?': type(
                type('number.integer >= -1000 & number.integer <= 1000').array(),
              )
                .and(type('unknown[] <= 5'))
                .describe(
                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                ),
              'diagnosticscode?': type('number').describe('Device diagnostics code.'),
              'diskquota?': type('number >= 0').describe('Available disk quota in kilobytes.'),
              'firmware?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
                )
                .describe('Device firmware version information'),
              'hasAccelerometerSensor?': type('boolean').describe(
                'True if a device has a sensor to measure acceleration.',
              ),
              'hasAttachSensor?': type('boolean').describe(
                'True if a device has a sensor to detect if the device is attached to or detached from an object.',
              ),
              'hasHumiditySensor?': type('boolean').describe(
                'True if a device has a sensor to measure humidity.',
              ),
              'hasNoBattery?': type('boolean').describe('False if a device has a battery.'),
              'hasPressureSensor?': type('boolean').describe(
                'True if a device has a sensor to measure pressure.',
              ),
              'hasTamperSensor?': type('boolean').describe(
                'True if a device has a sensor to detect if device is disassembled.',
              ),
              'hasTemperatureSensor?': type('boolean').describe(
                'True if a device has a sensor to measure temperature.',
              ),
              'homenetwork?': type(
                type(
                  type({
                    'mcc?': type('number.integer >= 200 & number.integer <= 999').describe(
                      'Mobile Country Code',
                    ),
                    'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
                      'Mobile Network Code',
                    ),
                    'nid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                      'Network Id, NID',
                    ),
                    'sid?': type('number.integer >= 1 & number.integer <= 32767').describe(
                      'System Id, SID',
                    ),
                  }).describe(
                    'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 2'))
                .describe(
                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                ),
              'manufacturer?': type('string')
                .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Manufacturer of the device (hardware)'),
              'model?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Model of the device (hardware)'),
              'modules?': type(
                type(
                  type({
                    'firmwareVersion?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                      )
                      .describe('Installed firmware version'),
                    'manufacturer?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Manufacturer name'),
                    'model?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Model or chip name'),
                  }).describe('Software information of an updateable chip.'),
                ).array(),
              )
                .and(type('unknown[] <= 10'))
                .describe('Software information of all updateable chips.'),
              'name?': type('string')
                .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Name of the client software accessing the HERE API'),
              'platform?': type('string')
                .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe(
                  'Software platform information of the device, for example operating system name and version.',
                ),
              'version?': type('string')
                .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                )
                .describe(
                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                ),
            }).describe('Information about the client device.\n'),
            'computed?': type({
              'moving?': type('boolean').describe(
                'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
              ),
              'outlier?': type({
                'correctedPosition?': type({
                  accuracy: type('number >= 0').describe(
                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                  ),
                  lat: type('number >= -90 & number <= 90').describe(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                  lng: type('number >= -180 & number <= 180').describe(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                  'timestamp?': type(
                    'number.integer >= 2 & number.integer <= 4102448400000',
                  ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                }).describe('HERE Tracking estimate of more correct position.'),
                reason: type('string').describe(
                  'Reason why position was considered to be an outlier.',
                ),
              }).describe(
                'Indicates that HERE Tracking detected position to be a possible outlier.\n',
              ),
            }).describe('Values computed by HERE Tracking based on other data available.'),
            'iccid?': type('string')
              .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
              .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
              .describe('SIM card integrated circuit card identifier (ICCID)'),
            'imsi?': type('string')
              .and(/^[0-9]{1,15}$/)
              .describe("The IMSI of the device's SIM card.\n"),
            'mode?': type("'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'").describe(
              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
            ),
            'phoneNumber?': type('string')
              .and(/^\+[1-9]\d{1,14}$/)
              .describe(
                'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
              ),
            'reportedSensorData?': type({
              'accelerationG?': type('number >= -100 & number <= 100').describe(
                'A g-force value of acceleration.',
              ),
              'batteryIsCharging?': type('boolean').describe('True if device battery is charging.'),
              'batteryLevel?': type('number.integer >= 0 & number.integer <= 100').describe(
                'A value of percentage battery level.',
              ),
              'deviceIsAttached?': type('boolean').describe(
                'True if device is attached to an object.',
              ),
              'deviceIsStationary?': type('boolean').describe(
                "True if device hasn't detected movement.",
              ),
              'deviceIsTampered?': type('boolean').describe('True if device is tampered.'),
              'pressureHpa?': type('number >= 300 & number <= 1500').describe(
                'A value of pressure in hectopascal.',
              ),
              'relativeHumidity?': type('number >= 0 & number <= 100').describe(
                'A value of relative humidity in percent.',
              ),
              'temperatureC?': type('number >= -70 & number <= 100').describe(
                'A value of temperature in celcius.',
              ),
              'tiltDegree?': type('number').describe('A value of tilt in degrees.'),
            }).describe('The last known device sensor data reported by the device.\n'),
            'stateVersion?': type('number.integer >= 0').describe(
              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
            ),
          }).describe(
            'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
          ),
          'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
          ),
          'trackingDisabled?': type(
            type.enumerated(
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
            ),
          )
            .array()
            .describe(
              'Array containing the properties that were removed from the original device data as per disableTracking property in the device shadow. `position` refers to all positioning data and `sensors` to all reported sensor data.\n',
            ),
        }).describe('A trace sample reported by the device.'),
      ).array(),
    }),
  )
  .describe(
    'The response body contains an array of traces, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no traces are found, an object with an empty data array is returned.\n\nTraces are sorted in descending order based on their timestamps.\n',
  )
  .configure({ ref: 'responseTraces' })

export type ResponseTraces = typeof ResponseTracesSchema.infer

export const ResponseTrackingIdSchema = type({
  'appId?': type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .describe('Virtual device application ID, only present when the device is virtual'),
  'externalId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Virtual device external ID, only present when the device is virtual'),
  trackingId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    ),
  '+': 'reject',
}).configure({ ref: 'responseTrackingId' })

export type ResponseTrackingId = typeof ResponseTrackingIdSchema.infer

export const ResponseTransitionsSchema = type(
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
          'geofence?': type(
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
                        (data, ctx) =>
                          [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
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
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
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
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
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
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Address'),
                  'country?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe(
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
                ),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('A human-readable name of the geofence.'),
              type: type("'poi'").describe('The geofence type.'),
            }),
          ),
          geofenceId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
          inOut: "'PING_OUTSIDE_FENCE' | 'PING_IN_FENCE'",
          notificationStatus: "'SENT' | 'NOT_SENT'",
          timestamp: type('number.integer >= 2 & number.integer <= 4102448400000').describe(
            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
          ),
          trackingId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          '+': 'reject',
        }).describe(
          '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
        ),
      ).array(),
    }),
  )
  .describe(
    'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
  )
  .configure({ ref: 'responseTransitions' })

export type ResponseTransitions = typeof ResponseTransitionsSchema.infer

export const ResponseUpdateRuleSchema = type(
  type({
    'message?': type('string').describe(
      'The message text is "updated" if the sensor rule update was successful.',
    ),
  }),
)
  .and(
    type({
      'description?': 'string',
      id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      'name?': 'string',
      'range?': type({
        begin: type('number').describe('The lower threshold value.'),
        end: type('number').describe('The upper threshold value.'),
      }),
      'threshold?': type({ value: type('number').describe('Threshold value') }),
      type: type(
        "'attach' | 'battery' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration'",
      ).describe('The sensor type.'),
    }).describe('Response body contains a single sensor rule object'),
  )
  .configure({ ref: 'responseUpdateRule' })

export type ResponseUpdateRule = typeof ResponseUpdateRuleSchema.infer

export const ResultObjectSchema = type({
  'connectorId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Identifier of the connector.'),
  'deviceId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Device ID of a provisioned device'),
  'deviceSecret?': type('string').describe(
    'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
  ),
  'errors?': type(
    type({
      'code?': type('number.integer').describe('Error code'),
      'details?': type('string').describe('Error details'),
      'message?': type('string').describe('Error description'),
      '+': 'reject',
    }),
  ).array(),
  'externalDeviceId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Identifier of the device on the external cloud.'),
  'externalId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Virtual device external ID, only present when the device is virtual'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the device. Must be unique within a project.'),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    ),
  '+': 'reject',
}).configure({ ref: 'resultObject' })

export type ResultObject = typeof ResultObjectSchema.infer

export const RuleSchema = type(
  type(
    type(
      type(
        type(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            threshold: type({
              durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                'Duration in seconds',
              ),
              '+': 'reject',
            }).describe(
              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
            ),
            type: type("'utilization'").describe('The rule type'),
            '+': 'reject',
          }),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            threshold: type({
              durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                'Duration in seconds',
              ),
              '+': 'reject',
            }).describe(
              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
            ),
            type: type("'detention'").describe('The rule type'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Rule description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Rule name'),
          threshold: type({
            durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Duration in seconds',
            ),
            '+': 'reject',
          }).describe(
            'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
          ),
          type: type("'dwelling'").describe('The rule type'),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Rule description'),
        geofenceId: type('string.uuid').describe('Geofence ID'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Rule name'),
        threshold: type({
          'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
          'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
          '+': 'reject',
        }),
        type: type("'stock'").describe('The rule type'),
        '+': 'reject',
      }),
    ),
  ).or(
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Rule description'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Rule name'),
      type: type("'online'").describe('The rule type'),
      '+': 'reject',
    }),
  ),
)
  .or(
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Rule description'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Rule name'),
      threshold: type({
        'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
        ),
        'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
        ),
        '+': 'reject',
      }),
      type: type("'shipmentSchedule'").describe('The rule type'),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'rule' })

export type Rule = typeof RuleSchema.infer

export const RuleIdSchema = type('string.uuid')
  .describe('Must be a valid UUIDv4.\n')
  .configure({ ref: 'ruleId' })

export type RuleId = typeof RuleIdSchema.infer

export const RuleIdsSchema = type(
  type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array(),
)
  .and(type('unknown[] <= 10'))
  .describe('Array of `ruleId`s to associate with the shipment')
  .configure({ ref: 'ruleIds' })

export type RuleIds = typeof RuleIdsSchema.infer

export const RulesSchema = type(
  type(type('string.uuid').describe('An ID of a rule or a sensor rule')).array(),
)
  .and(type('unknown[] <= 10'))
  .describe('Rule or sensor rule IDs to be associated with the device')
  .configure({ ref: 'rules' })

export type Rules = typeof RulesSchema.infer

export const SampleMsSchema = type('number >= 0')
  .describe('The rate at which to sample signals in milliseconds')
  .configure({ ref: 'sampleMs' })

export type SampleMs = typeof SampleMsSchema.infer

export const ScanSchema = type({
  'bt?': type(
    type(
      type({
        'eddystoneId?': type('string')
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe(
            'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
          ),
        'iBeaconId?': type('string')
          .narrow((data, ctx) => [...data].length === 28 || ctx.mustBe('exactly 28 characters'))
          .describe(
            'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
          ),
        'mac?': type('string')
          .and(/^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/)
          .describe(
            'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
          ),
        rss: type('number.integer >= -128 & number.integer <= 0').describe(
          'Received signal strength (dBm) at the terminal',
        ),
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time of the measurement (UTC)'),
      }).describe(
        'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
      ),
    ).array(),
  )
    .and(type('unknown[] <= 128'))
    .describe('Bluetooth access points'),
  'cdma?': type(
    type(
      type({
        'baselat?': type('number >= -90 & number <= 90').describe(
          'Base station latitude (Optional)',
        ),
        'baselng?': type('number >= -180 & number <= 180').describe(
          'Base station longitude (Optional)',
        ),
        bsid: type('number.integer >= 0 & number.integer <= 65535').describe(
          'Base Station ID, BID',
        ),
        'channel?': type('number.integer >= 0 & number.integer <= 2047').describe(
          'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
        ),
        nid: type('number.integer >= 0 & number.integer <= 65535').describe('Network Id, NID'),
        'nmr?': type(
          type(
            type({
              'bsid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                'Base Station ID (Optional)',
              ),
              channel: type('number.integer >= 0 & number.integer <= 2047').describe(
                'CDMA channel frequency',
              ),
              'frequency?': type('number.integer >= 0 & number.integer <= 2047').describe(
                "Deprecated. Use 'channel' instead.",
              ),
              'pilotpower?': type('number.integer >= -142 & number.integer <= -49').describe(
                'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
              ),
              pnoffset: type('number.integer >= 0 & number.integer <= 511').describe(
                'Pseudonoise offset',
              ),
            }).describe('CDMA Network measurement'),
          ).array(),
        )
          .and(type('unknown[] <= 32'))
          .describe('CDMA Network measurements (Optional)'),
        'pilotpower?': type('number.integer >= -142 & number.integer <= -49').describe(
          'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
        ),
        'pnoffset?': type('number.integer >= 0 & number.integer <= 511').describe(
          'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
        ),
        'rz?': type('number.integer >= 0 & number.integer <= 4095').describe(
          'Registration zone (Optional)',
        ),
        sid: type('number.integer >= 1 & number.integer <= 32767').describe('System Id, SID'),
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time of the cell measurement (UTC) (Optional)'),
      }).describe('CDMA measurement'),
    ).array(),
  )
    .and(type('unknown[] <= 16'))
    .describe('CDMA cells'),
  'country?': type({
    mcc: type('number.integer >= 200 & number.integer <= 999').describe('Mobile Country Code'),
  }).describe(
    'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
  ),
  'gps?': type({
    accuracy: type('number >= 0').describe(
      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
    ),
    'alt?': type('number').describe(
      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
    ),
    'altaccuracy?': type('number >= 0').describe(
      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
    ),
    'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
    ),
    lat: type('number >= -90 & number <= 90').describe(
      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
    ),
    lng: type('number >= -180 & number <= 180').describe(
      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
    ),
    'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
    ),
    'speed?': type('number.integer >= 0').describe(
      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
    ),
    'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
    ),
  }).describe(
    "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
  ),
  'gsm?': type(
    type(
      type({
        'bcch?': type('number.integer >= 0 & number.integer <= 1023').describe(
          'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
        ),
        'bsic?': type('number.integer >= 0 & number.integer <= 63').describe(
          'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
        ),
        cid: type('number.integer >= 0 & number.integer <= 65535').describe(
          'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
        ),
        lac: type('number.integer >= 1 & number.integer <= 65535').describe('Location Area Code'),
        mcc: type('number.integer >= 200 & number.integer <= 999').describe('Mobile Country Code'),
        mnc: type('number.integer >= 0 & number.integer <= 999').describe('Mobile Network Code'),
        'nmr?': type(
          type(
            type({
              bcch: type('number.integer >= 0 & number.integer <= 1023').describe(
                'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
              ),
              bsic: type('number.integer >= 0 & number.integer <= 63').describe(
                'Base Station Identity Code (for instance, color code)',
              ),
              'cid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                'Cell Identifier (Optional)',
              ),
              'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
                'Location Area Code (Optional)',
              ),
              'rxlevel?': type('number.integer >= -110 & number.integer <= -25').describe(
                'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
              ),
            }).describe('GSM Network measurement'),
          ).array(),
        )
          .and(type('unknown[] <= 16'))
          .describe('Network measurements (Optional)'),
        'rxlevel?': type('number.integer >= -110 & number.integer <= -25').describe(
          'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
        ),
        'ta?': type('number.integer >= 0 & number.integer <= 63').describe(
          'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
        ),
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time of the cell measurement (UTC) (Optional)'),
      }).describe('GSM measurement'),
    ).array(),
  )
    .and(type('unknown[] <= 16'))
    .describe('GSM cells (GERAN)'),
  'lte?': type(
    type(
      type({
        cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
          'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
        ),
        'earfcn?': type('number.integer >= 0 & number.integer <= 65535').describe(
          'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
        ),
        mcc: type('number.integer >= 200 & number.integer <= 999').describe('Mobile Country Code'),
        mnc: type('number.integer >= 0 & number.integer <= 999').describe('Mobile Network Code'),
        'nmr?': type(
          type(
            type({
              'cid?': type('number.integer >= 0 & number.integer <= 268435455').describe(
                'E-UTRA Cell Identifier (Optional)',
              ),
              earfcn: type('number.integer >= 0 & number.integer <= 65535').describe(
                'Evolved Absolute Radio Frequency Channel',
              ),
              pci: type('number.integer >= 0 & number.integer <= 503').describe(
                'Physical Cell Identity',
              ),
              'rsrp?': type('number.integer >= -140 & number.integer <= -44').describe(
                'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
              ),
              'rsrq?': type('number >= -19.5 & number <= -3').describe(
                'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
              ),
            }).describe('LTE Network measurement'),
          ).array(),
        )
          .and(type('unknown[] <= 16'))
          .describe('Network measurements (Optional)'),
        'pci?': type('number.integer >= 0 & number.integer <= 503').describe(
          'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
        ),
        'rsrp?': type('number.integer >= -140 & number.integer <= -44').describe(
          'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
        ),
        'rsrq?': type('number >= -19.5 & number <= -3').describe(
          'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
        ),
        'ta?': type('number.integer >= 0 & number.integer <= 1282').describe(
          'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
        ),
        'tac?': type('number.integer >= 0 & number.integer <= 65535').describe(
          'Tracking Area Code (Optional)',
        ),
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time of the cell measurement (UTC) (Optional)'),
      }).describe('LTE measurement'),
    ).array(),
  )
    .and(type('unknown[] <= 16'))
    .describe('LTE cells (E-UTRA, 4G)'),
  'tdscdma?': type(
    type(
      type({
        'cellparams?': type('number.integer >= 0 & number.integer <= 127').describe(
          'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
        ),
        cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
          'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
        ),
        'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
          'Location Area Code (Optional)',
        ),
        mcc: type('number.integer >= 200 & number.integer <= 999').describe('Mobile Country Code'),
        mnc: type('number.integer >= 0 & number.integer <= 999').describe('Mobile Network Code'),
        'nmr?': type(
          type(
            type({
              cellparams: type('number.integer >= 0 & number.integer <= 127').describe(
                'Cell Parameters ID (CDMA Spreading Code ID)',
              ),
              'cid?': type('number.integer >= 0 & number.integer <= 268435455').describe(
                'Cell Identifier (uc-id) (Optional)',
              ),
              'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
                'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
              ),
              'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
                'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
              ),
              uarfcn: type('number.integer >= 0 & number.integer <= 16383').describe(
                'Carrier frequency of a UTRA-TDD Serving Cell',
              ),
            }).describe('TD-SCDMA Network measurement'),
          ).array(),
        )
          .and(type('unknown[] <= 256'))
          .describe(
            'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
          ),
        'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
          'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
        ),
        'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
          'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
        ),
        'ta?': type('number.integer >= 0 & number.integer <= 1530').describe(
          'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
        ),
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time of the cell measurement (UTC) (Optional)'),
        'uarfcn?': type('number.integer >= 0 & number.integer <= 16383').describe(
          'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
        ),
      }).describe('TD-SCDMA measurement'),
    ).array(),
  )
    .and(type('unknown[] <= 16'))
    .describe('TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)'),
  'wcdma?': type(
    type(
      type({
        cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
          'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
        ),
        'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
          'Location Area Code (Optional)',
        ),
        mcc: type('number.integer >= 200 & number.integer <= 999').describe('Mobile Country Code'),
        mnc: type('number.integer >= 0 & number.integer <= 999').describe('Mobile Network Code'),
        'nmr?': type(
          type(
            type({
              'cid?': type('number.integer >= 0 & number.integer <= 268435455').describe(
                'UTRAN Cell Identifier (uc-id) (Optional)',
              ),
              'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
                'UTRAN path loss (dB) (Optional).',
              ),
              psc: type('number.integer >= 0 & number.integer <= 511').describe(
                'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
              ),
              'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
                'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
              ),
              uarfcndl: type('number.integer >= 0 & number.integer <= 16383').describe(
                'Downlink frequency of a UTRA-FDD Serving Cell',
              ),
            }).describe('WCDMA Network measurement'),
          ).array(),
        )
          .and(type('unknown[] <= 256'))
          .describe(
            'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
          ),
        'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
          'UTRAN path loss (dB) (Optional).',
        ),
        'psc?': type('number.integer >= 0 & number.integer <= 511').describe(
          'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
        ),
        'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
          'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
        ),
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time of the cell measurement (UTC) (Optional)'),
        'uarfcndl?': type('number.integer >= 0 & number.integer <= 16383').describe(
          'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
        ),
      }).describe('WCDMA measurement'),
    ).array(),
  )
    .and(type('unknown[] <= 16'))
    .describe('WCDMA cells (UTRA-FDD, 3G UMTS)'),
  'wlan?': type(
    type(
      type({
        'band?': type('2.4 | 3.65 | 5').describe(
          'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
        ),
        mac: type('string')
          .and(/^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/)
          .describe(
            "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
          ),
        'powrx?': type('number.integer >= -128 & number.integer <= 0').describe(
          'Received signal level (dBm) at the terminal (Optional)',
        ),
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time of the wlan measurement (UTC) (Optional)'),
      }).describe('WLAN measurement'),
    ).array(),
  )
    .and(type('unknown[] <= 128'))
    .describe('WLAN access points'),
})
  .describe('Radio measurements used for positioning or radio map contribution.\n')
  .configure({ ref: 'scan' })

export type Scan = typeof ScanSchema.infer

export const SegmentDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .describe('Description of the segment')
  .configure({ ref: 'segmentDescription' })

export type SegmentDescription = typeof SegmentDescriptionSchema.infer

export const SegmentNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('Name of the segment')
  .configure({ ref: 'segmentName' })

export type SegmentName = typeof SegmentNameSchema.infer

export const SegmentStatusSchema = type("'pending' | 'ongoing' | 'completed' | 'cancelled'")
  .describe('Status of the segment')
  .configure({ ref: 'segmentStatus' })

export type SegmentStatus = typeof SegmentStatusSchema.infer

export const SegmentsWithShipmentIdSchema = type({
  'calculatedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Calculated  ETA for the segment'),
  'calculatedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Calculated ETD for the segment'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when this segment created'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the segment'),
  'destination?': type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Destination location of this segment'),
  'endedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when this segment ended'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the segment'),
  'origin?': type('string')
    .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Origin location of this segment'),
  'providedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('User provided ETA for the segment'),
  'providedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('User provided ETD for the segment'),
  'segmentId?': type('string')
    .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Segment ID'),
  'shipmentId?': type('string')
    .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment ID'),
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp indicating when this segment started'),
  'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
    'Status of the segment',
  ),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    ),
  'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
    'Transport mode of the segment',
  ),
})
  .describe('Segment details with shipmentId')
  .configure({ ref: 'segmentsWithShipmentId' })

export type SegmentsWithShipmentId = typeof SegmentsWithShipmentIdSchema.infer

export const SendMsSchema = type('number >= 0')
  .describe('The rate at which to send sample results in milliseconds')
  .configure({ ref: 'sendMs' })

export type SendMs = typeof SendMsSchema.infer

export const SensorRuleSchema = type(
  type(
    type(
      type(
        type(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Sensor rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Sensor rule name'),
            range: type({
              begin: type('number >= 0 & number <= 100').describe(
                'A minimum battery sensor alarm threshold value. Must be less than end.',
              ),
              end: type('number >= 0 & number <= 100').describe(
                'A maximum battery sensor alarm threshold value. Must be greater than begin.',
              ),
              '+': 'reject',
            }),
            type: type("'battery'").describe('The sensor type.'),
            '+': 'reject',
          }),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Sensor rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Sensor rule name'),
            range: type({
              begin: type('number >= 0 & number <= 100').describe(
                'A minimum humidity sensor alarm threshold value. Must be less than end.',
              ),
              end: type('number >= 0 & number <= 100').describe(
                'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
              ),
              '+': 'reject',
            }),
            type: type("'humidity'").describe('The sensor type.'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Sensor rule description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Sensor rule name'),
          range: type({
            begin: type('number >= 300 & number <= 1500').describe(
              'A minimum pressure sensor alarm threshold value. Must be less than end.',
            ),
            end: type('number >= 300 & number <= 1500').describe(
              'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
            ),
            '+': 'reject',
          }),
          type: type("'pressure'").describe('The sensor type.'),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Sensor rule description'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Sensor rule name'),
        range: type({
          begin: type('number >= -70 & number <= 100').describe(
            'A minimum temperature sensor alarm threshold value. Must be less than end.',
          ),
          end: type('number >= -70 & number <= 100').describe(
            'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
          ),
          '+': 'reject',
        }),
        type: type("'temperature'").describe('The sensor type.'),
        '+': 'reject',
      }),
    ),
  ).or(
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Sensor rule description'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Sensor rule name'),
      type: type("'attach' | 'tamper'").describe('The sensor type.'),
      '+': 'reject',
    }),
  ),
)
  .or(
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Sensor rule description'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Sensor rule name'),
      threshold: type({
        value: type('number >= 2 & number <= 100').describe(
          'An acceleration sensor alarm threshold value.',
        ),
        '+': 'reject',
      }),
      type: type("'acceleration'").describe('The sensor type.'),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'sensorRule' })

export type SensorRule = typeof SensorRuleSchema.infer

export const SensorRuleIdSchema = type('string.uuid')
  .describe('Must be a valid UUIDv4.\n')
  .configure({ ref: 'sensorRuleId' })

export type SensorRuleId = typeof SensorRuleIdSchema.infer

export const SensorThresholdRangeSchema = type({
  begin: type('number').describe('The lower threshold value.'),
  end: type('number').describe('The upper threshold value.'),
}).configure({ ref: 'sensorThresholdRange' })

export type SensorThresholdRange = typeof SensorThresholdRangeSchema.infer

export const SensorThresholdValueSchema = type({
  value: type('number').describe('Threshold value'),
}).configure({ ref: 'sensorThresholdValue' })

export type SensorThresholdValue = typeof SensorThresholdValueSchema.infer

export const SensorTypeSchema = type(
  "'attach' | 'battery' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration'",
)
  .describe('The sensor type.')
  .configure({ ref: 'sensorType' })

export type SensorType = typeof SensorTypeSchema.infer

export const ShadowStateResponseSchema = type(
  type({
    'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
    'system?': type({
      'detectOutliers?': type('boolean').describe(
        'A boolean value that sets outlier detection on or off',
      ),
      'disableTracking?': type({
        'periods?': type(
          type(
            type({
              'begin?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
              ),
              'end?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
              ),
            }),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 1'))
          .describe(
            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
          ),
        'position?': type(
          type(
            type("'all'").describe(
              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
            ),
          ).or(
            type(
              type(
                type(
                  "'bt' | 'country' | 'gsm' | 'wcdma' | 'tdscdma' | 'lte' | 'cdma' | 'wlan' | 'gps'",
                ).describe(
                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
        )
          .or(
            type("''").describe(
              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
            ),
          )
          .describe('Define position methods to be disabled'),
        'sensors?': type(
          type(
            type("'all'").describe(
              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
            ),
          ).or(
            type(
              type(
                type(
                  "'accelerationG' | 'deviceIsAttached' | 'deviceIsStationary' | 'batteryIsCharging' | 'batteryLevel' | 'pressureHpa' | 'relativeHumidity' | 'deviceIsTampered' | 'temperatureC' | 'tiltDegree'",
                ).describe(
                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
        )
          .or(
            type("''").describe(
              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
            ),
          )
          .describe('Define sensors to be disabled'),
      }).describe(
        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
      ),
      lastModifiedGeofenceTimestamp: type(
        'number.integer >= 0 & number.integer <= 4102448400000',
      ).describe(
        "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
      ),
      'rate?': type({
        'distanceM?': type('number >= 0').describe(
          'Send an update if the device has moved farther than the specified distance in meters',
        ),
        'sampleMs?': type('number >= 0').describe(
          'The rate at which to sample signals in milliseconds',
        ),
        'sendMs?': type('number >= 0').describe(
          'The rate at which to send sample results in milliseconds',
        ),
      }).describe(
        'This can be used to specify the rates at which the device performs certain tasks.',
      ),
      'sensorAlarmConfig?': type({
        'alertAccelerationGMax?': type('number').describe(
          'An upper threshold value for acceleration in g-forces.',
        ),
        'alertAccelerationGMin?': type('number').describe(
          'A lower threshold value for acceleration in g-forces.',
        ),
        'alertBatteryLevelPMax?': type('number').describe(
          'An upper threshold value for battery level percentage.',
        ),
        'alertBatteryLevelPMin?': type('number').describe(
          'A lower threshold value for battery level percentage.',
        ),
        'alertPressureHpaMax?': type('number').describe(
          'An upper threshold value for pressure in hectopascals.',
        ),
        'alertPressureHpaMin?': type('number').describe(
          'A lower threshold value for pressure in hectopascals.',
        ),
        'alertRelativeHumidityMax?': type('number').describe(
          'An upper threshold value for relative humidity percentage.',
        ),
        'alertRelativeHumidityMin?': type('number').describe(
          'A lower threshold value for relative humidity percentage.',
        ),
        'alertTemperatureCMax?': type('number').describe(
          'An upper threshold value for temperature in degrees Celsius.',
        ),
        'alertTemperatureCMin?': type('number').describe(
          'A lower threshold value for temperature in degrees Celsius.',
        ),
        'alertTiltDegreeMax?': type('number').describe(
          'An upper threshold value for tilt in degrees.',
        ),
        'alertTiltDegreeMin?': type('number').describe(
          'A lower threshold value for tilt in degrees.',
        ),
        'isAttachAlertEnabled?': type('boolean').describe(
          'True if attach sensor alert in device is enabled.',
        ),
        'isTamperAlertEnabled?': type('boolean').describe(
          'True if tamper sensor alert in device is enabled.',
        ),
      }).describe('The device sensors alarm configuration.\n'),
      'sensorLoggingConfigurations?': type(
        type(
          type({
            'samplingFrequency?': type('number >= 1').describe(
              'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
            ),
            type: type(
              "'acceleration' | 'pressure' | 'temperature' | 'humidity' | 'gnss'",
            ).describe('Type of single sensor logging configuration'),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 5'))
        .describe('An array of objects that holds sensor logging configurations'),
      'sensorLoggingEnabled?': type('boolean').describe('Flag that sets sensor logging on or off'),
      stateVersion: type('number.integer >= 0').describe(
        'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
      ),
      'syncGeofences?': type('boolean').describe(
        'A boolean value that sets efficient geofencing on or off',
      ),
      'wlanConfigurations?': type(
        type(
          type({
            'password?': type('string')
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
              .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
              .describe(
                "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
              ),
            securityMode: type("'none' | 'wpa2psk'").describe('Selected security mode'),
            ssid: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
              .describe(
                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
              ),
            'ssidIsHidden?': type('boolean').describe('Flag that informs if SSID is hidden'),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 10'))
        .describe('An array of objects that holds wlan configurations'),
      'wlanConnectivityEnabled?': type('boolean').describe(
        'A boolean value that sets wlan connectivity on or off',
      ),
    }).describe('Contains device configuration settings.\n'),
    'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
    ),
  }).describe('The desired shadow of the device.\n'),
)
  .or(
    type({
      'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
      'position?': type({
        accuracy: type('number >= 0').describe(
          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
        ),
        'alt?': type('number').describe(
          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
        ),
        'altaccuracy?': type('number >= 0').describe(
          "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
        ),
        'confidence?': type('number.integer >= 50 & number.integer <= 95').describe(
          'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
        ),
        'floor?': type({
          id: type('string').describe('The building id'),
          level: type('number >= -999 & number <= 999').describe(
            'The floor in the building in integer format',
          ),
          name: type('string').describe('The building name'),
        }).describe('The building where the measurements were taken'),
        'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
          'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
        ),
        lat: type('number >= -90 & number <= 90').describe(
          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        ),
        lng: type('number >= -180 & number <= 180').describe(
          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        ),
        'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
          "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
        ),
        'speed?': type('number.integer >= 0').describe(
          'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
        ),
        'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
          'Timestamp of the position',
        ),
        'type?': type('string').describe(
          "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
        ),
        'wlancount?': type('number.integer >= 1 & number.integer <= 254').describe(
          "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
        ),
      }).describe('The device location'),
      'system?': type({
        'client?': type({
          'accelerometerSensorRange?': type(
            type('number.integer >= -1000 & number.integer <= 1000').array(),
          )
            .and(type('unknown[] <= 5'))
            .describe(
              'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
            ),
          'diagnosticscode?': type('number').describe('Device diagnostics code.'),
          'diskquota?': type('number >= 0').describe('Available disk quota in kilobytes.'),
          'firmware?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
            .describe('Device firmware version information'),
          'hasAccelerometerSensor?': type('boolean').describe(
            'True if a device has a sensor to measure acceleration.',
          ),
          'hasAttachSensor?': type('boolean').describe(
            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
          ),
          'hasHumiditySensor?': type('boolean').describe(
            'True if a device has a sensor to measure humidity.',
          ),
          'hasNoBattery?': type('boolean').describe('False if a device has a battery.'),
          'hasPressureSensor?': type('boolean').describe(
            'True if a device has a sensor to measure pressure.',
          ),
          'hasTamperSensor?': type('boolean').describe(
            'True if a device has a sensor to detect if device is disassembled.',
          ),
          'hasTemperatureSensor?': type('boolean').describe(
            'True if a device has a sensor to measure temperature.',
          ),
          'homenetwork?': type(
            type(
              type({
                'mcc?': type('number.integer >= 200 & number.integer <= 999').describe(
                  'Mobile Country Code',
                ),
                'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
                  'Mobile Network Code',
                ),
                'nid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                  'Network Id, NID',
                ),
                'sid?': type('number.integer >= 1 & number.integer <= 32767').describe(
                  'System Id, SID',
                ),
              }).describe(
                'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
              ),
            ).array(),
          )
            .and(type('unknown[] <= 2'))
            .describe(
              'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
            ),
          'manufacturer?': type('string')
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Manufacturer of the device (hardware)'),
          'model?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Model of the device (hardware)'),
          'modules?': type(
            type(
              type({
                'firmwareVersion?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                  )
                  .describe('Installed firmware version'),
                'manufacturer?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Manufacturer name'),
                'model?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Model or chip name'),
              }).describe('Software information of an updateable chip.'),
            ).array(),
          )
            .and(type('unknown[] <= 10'))
            .describe('Software information of all updateable chips.'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Name of the client software accessing the HERE API'),
          'platform?': type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'Software platform information of the device, for example operating system name and version.',
            ),
          'version?': type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
            .describe(
              'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
            ),
        }).describe('Information about the client device.\n'),
        'computed?': type({
          'lastMovedTimestamp?': type('number.integer').describe(
            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
          ),
          'moving?': type('boolean').describe(
            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
          ),
          'online?': type('boolean').describe(
            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
          ),
          'outlier?': type({
            'correctedPosition?': type({
              accuracy: type('number >= 0').describe(
                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
              ),
              lat: type('number >= -90 & number <= 90').describe(
                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              ),
              lng: type('number >= -180 & number <= 180').describe(
                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              ),
              'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              ),
            }).describe('HERE Tracking estimate of more correct position.'),
            reason: type('string').describe('Reason why position was considered to be an outlier.'),
          }).describe('Indicates that HERE Tracking detected position to be a possible outlier.\n'),
        }).describe('Values computed by HERE Tracking based on other data available.'),
        'iccid?': type('string')
          .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
          .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
          .describe('SIM card integrated circuit card identifier (ICCID)'),
        'imsi?': type('string')
          .and(/^[0-9]{1,15}$/)
          .describe("The IMSI of the device's SIM card.\n"),
        'mode?': type("'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'").describe(
          "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
        ),
        'phoneNumber?': type('string')
          .and(/^\+[1-9]\d{1,14}$/)
          .describe(
            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
          ),
        'reportedSensorData?': type({
          'accelerationG?': type('number >= -100 & number <= 100').describe(
            'A g-force value of acceleration.',
          ),
          'batteryIsCharging?': type('boolean').describe('True if device battery is charging.'),
          'batteryLevel?': type('number.integer >= 0 & number.integer <= 100').describe(
            'A value of percentage battery level.',
          ),
          'deviceIsAttached?': type('boolean').describe('True if device is attached to an object.'),
          'deviceIsStationary?': type('boolean').describe(
            "True if device hasn't detected movement.",
          ),
          'deviceIsTampered?': type('boolean').describe('True if device is tampered.'),
          'pressureHpa?': type('number >= 300 & number <= 1500').describe(
            'A value of pressure in hectopascal.',
          ),
          'relativeHumidity?': type('number >= 0 & number <= 100').describe(
            'A value of relative humidity in percent.',
          ),
          'temperatureC?': type('number >= -70 & number <= 100').describe(
            'A value of temperature in celcius.',
          ),
          'tiltDegree?': type('number').describe('A value of tilt in degrees.'),
        }).describe('The last known device sensor data reported by the device.\n'),
        'stateVersion?': type('number.integer >= 0').describe(
          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
        ),
      }).describe(
        'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
      ),
      'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
      ),
    }).describe(
      'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
    ),
  )
  .configure({ ref: 'shadowStateResponse' })

export type ShadowStateResponse = typeof ShadowStateResponseSchema.infer

export const ShadowV4Schema = type({
  'appId?': type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .describe('Virtual device application ID, only present when the device is virtual'),
  'externalId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Virtual device external ID, only present when the device is virtual'),
  shadow: type({
    desired: type({
      'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
      'system?': type({
        'detectOutliers?': type('boolean').describe(
          'A boolean value that sets outlier detection on or off',
        ),
        'disableTracking?': type({
          'periods?': type(
            type(
              type({
                'begin?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'Begin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                ),
                'end?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'End time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                ),
              }),
            ).array(),
          )
            .and(type('0 <= unknown[] <= 1'))
            .describe(
              'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
            ),
          'position?': type(
            type(
              type("'all'").describe(
                'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
              ),
            ).or(
              type(
                type(
                  type(
                    "'bt' | 'country' | 'gsm' | 'wcdma' | 'tdscdma' | 'lte' | 'cdma' | 'wlan' | 'gps'",
                  ).describe(
                    'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                  ),
                ).array(),
              ).and(type('unknown[] >= 1')),
            ),
          )
            .or(
              type("''").describe(
                'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
              ),
            )
            .describe('Define position methods to be disabled'),
          'sensors?': type(
            type(
              type("'all'").describe(
                'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
              ),
            ).or(
              type(
                type(
                  type(
                    "'accelerationG' | 'deviceIsAttached' | 'deviceIsStationary' | 'batteryIsCharging' | 'batteryLevel' | 'pressureHpa' | 'relativeHumidity' | 'deviceIsTampered' | 'temperatureC' | 'tiltDegree'",
                  ).describe(
                    'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                  ),
                ).array(),
              ).and(type('unknown[] >= 1')),
            ),
          )
            .or(
              type("''").describe(
                'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
              ),
            )
            .describe('Define sensors to be disabled'),
        }).describe(
          'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
        ),
        lastModifiedGeofenceTimestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "The time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
        ),
        'rate?': type({
          'distanceM?': type('number >= 0').describe(
            'Send an update if the device has moved farther than the specified distance in meters',
          ),
          'sampleMs?': type('number >= 0').describe(
            'The rate at which to sample signals in milliseconds',
          ),
          'sendMs?': type('number >= 0').describe(
            'The rate at which to send sample results in milliseconds',
          ),
        }).describe(
          'This can be used to specify the rates at which the device performs certain tasks.',
        ),
        'sensorAlarmConfig?': type({
          'alertAccelerationGMax?': type('number').describe(
            'An upper threshold value for acceleration in g-forces.',
          ),
          'alertAccelerationGMin?': type('number').describe(
            'A lower threshold value for acceleration in g-forces.',
          ),
          'alertBatteryLevelPMax?': type('number').describe(
            'An upper threshold value for battery level percentage.',
          ),
          'alertBatteryLevelPMin?': type('number').describe(
            'A lower threshold value for battery level percentage.',
          ),
          'alertPressureHpaMax?': type('number').describe(
            'An upper threshold value for pressure in hectopascals.',
          ),
          'alertPressureHpaMin?': type('number').describe(
            'A lower threshold value for pressure in hectopascals.',
          ),
          'alertRelativeHumidityMax?': type('number').describe(
            'An upper threshold value for relative humidity percentage.',
          ),
          'alertRelativeHumidityMin?': type('number').describe(
            'A lower threshold value for relative humidity percentage.',
          ),
          'alertTemperatureCMax?': type('number').describe(
            'An upper threshold value for temperature in degrees Celsius.',
          ),
          'alertTemperatureCMin?': type('number').describe(
            'A lower threshold value for temperature in degrees Celsius.',
          ),
          'alertTiltDegreeMax?': type('number').describe(
            'An upper threshold value for tilt in degrees.',
          ),
          'alertTiltDegreeMin?': type('number').describe(
            'A lower threshold value for tilt in degrees.',
          ),
          'isAttachAlertEnabled?': type('boolean').describe(
            'True if attach sensor alert in device is enabled.',
          ),
          'isTamperAlertEnabled?': type('boolean').describe(
            'True if tamper sensor alert in device is enabled.',
          ),
        }).describe('The device sensors alarm configuration.\n'),
        'sensorLoggingConfigurations?': type(
          type(
            type({
              'samplingFrequency?': type('number >= 1').describe(
                'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
              ),
              type: type(
                "'acceleration' | 'pressure' | 'temperature' | 'humidity' | 'gnss'",
              ).describe('Type of single sensor logging configuration'),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 5'))
          .describe('An array of objects that holds sensor logging configurations'),
        'sensorLoggingEnabled?': type('boolean').describe(
          'Flag that sets sensor logging on or off',
        ),
        stateVersion: type('number.integer >= 0').describe(
          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
        ),
        'syncGeofences?': type('boolean').describe(
          'A boolean value that sets efficient geofencing on or off',
        ),
        'wlanConfigurations?': type(
          type(
            type({
              'password?': type('string')
                .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                )
                .describe(
                  "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                ),
              securityMode: type("'none' | 'wpa2psk'").describe('Selected security mode'),
              ssid: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                )
                .describe(
                  'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                ),
              'ssidIsHidden?': type('boolean').describe('Flag that informs if SSID is hidden'),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 10'))
          .describe('An array of objects that holds wlan configurations'),
        'wlanConnectivityEnabled?': type('boolean').describe(
          'A boolean value that sets wlan connectivity on or off',
        ),
      }).describe('Contains device configuration settings.\n'),
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time of the last update to the desired shadow.\n'),
    }).describe('The desired shadow of the device.\n'),
    reported: type({
      'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
      'position?': type({
        accuracy: type('number >= 0').describe(
          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
        ),
        'alt?': type('number').describe(
          'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
        ),
        'altaccuracy?': type('number >= 0').describe(
          "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
        ),
        'confidence?': type('number.integer >= 50 & number.integer <= 95').describe(
          'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
        ),
        'floor?': type({
          id: type('string').describe('The building id'),
          level: type('number >= -999 & number <= 999').describe(
            'The floor in the building in integer format',
          ),
          name: type('string').describe('The building name'),
        }).describe('The building where the measurements were taken'),
        'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
          'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
        ),
        lat: type('number >= -90 & number <= 90').describe(
          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        ),
        lng: type('number >= -180 & number <= 180').describe(
          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        ),
        'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
          "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
        ),
        'speed?': type('number.integer >= 0').describe(
          'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
        ),
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp of the position'),
        'type?': type('string').describe(
          "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
        ),
        'wlancount?': type('number.integer >= 1 & number.integer <= 254').describe(
          "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
        ),
      }).describe('The device location'),
      'system?': type({
        'client?': type({
          'accelerometerSensorRange?': type(
            type('number.integer >= -1000 & number.integer <= 1000').array(),
          )
            .and(type('unknown[] <= 5'))
            .describe(
              'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
            ),
          'diagnosticscode?': type('number').describe('Device diagnostics code.'),
          'diskquota?': type('number >= 0').describe('Available disk quota in kilobytes.'),
          'firmware?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
            .describe('Device firmware version information'),
          'hasAccelerometerSensor?': type('boolean').describe(
            'True if a device has a sensor to measure acceleration.',
          ),
          'hasAttachSensor?': type('boolean').describe(
            'True if a device has a sensor to detect if the device is attached to or detached from an object.',
          ),
          'hasHumiditySensor?': type('boolean').describe(
            'True if a device has a sensor to measure humidity.',
          ),
          'hasNoBattery?': type('boolean').describe('False if a device has a battery.'),
          'hasPressureSensor?': type('boolean').describe(
            'True if a device has a sensor to measure pressure.',
          ),
          'hasTamperSensor?': type('boolean').describe(
            'True if a device has a sensor to detect if device is disassembled.',
          ),
          'hasTemperatureSensor?': type('boolean').describe(
            'True if a device has a sensor to measure temperature.',
          ),
          'homenetwork?': type(
            type(
              type({
                'mcc?': type('number.integer >= 200 & number.integer <= 999').describe(
                  'Mobile Country Code',
                ),
                'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
                  'Mobile Network Code',
                ),
                'nid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                  'Network Id, NID',
                ),
                'sid?': type('number.integer >= 1 & number.integer <= 32767').describe(
                  'System Id, SID',
                ),
              }).describe(
                'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
              ),
            ).array(),
          )
            .and(type('unknown[] <= 2'))
            .describe(
              'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
            ),
          'manufacturer?': type('string')
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Manufacturer of the device (hardware)'),
          'model?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Model of the device (hardware)'),
          'modules?': type(
            type(
              type({
                'firmwareVersion?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                  )
                  .describe('Installed firmware version'),
                'manufacturer?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Manufacturer name'),
                'model?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Model or chip name'),
              }).describe('Software information of an updateable chip.'),
            ).array(),
          )
            .and(type('unknown[] <= 10'))
            .describe('Software information of all updateable chips.'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Name of the client software accessing the HERE API'),
          'platform?': type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'Software platform information of the device, for example operating system name and version.',
            ),
          'version?': type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
            .describe(
              'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
            ),
        }).describe('Information about the client device.\n'),
        'computed?': type({
          'lastMovedTimestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
          ),
          'moving?': type('boolean').describe(
            'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
          ),
          'online?': type('boolean').describe(
            "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
          ),
          'outlier?': type({
            'correctedPosition?': type({
              accuracy: type('number >= 0').describe(
                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
              ),
              lat: type('number >= -90 & number <= 90').describe(
                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              ),
              lng: type('number >= -180 & number <= 180').describe(
                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              ),
              'timestamp?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Timestamp for the corrected position'),
            }).describe('HERE Tracking estimate of more correct position.'),
            reason: type('string').describe('Reason why position was considered to be an outlier.'),
          }).describe('Indicates that HERE Tracking detected position to be a possible outlier.\n'),
        }).describe('Values computed by HERE Tracking based on other data available.'),
        'iccid?': type('string')
          .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
          .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
          .describe('SIM card integrated circuit card identifier (ICCID)'),
        'imsi?': type('string')
          .and(/^[0-9]{1,15}$/)
          .describe("The IMSI of the device's SIM card.\n"),
        'mode?': type("'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'").describe(
          "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
        ),
        'phoneNumber?': type('string')
          .and(/^\+[1-9]\d{1,14}$/)
          .describe(
            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
          ),
        'reportedSensorData?': type({
          'accelerationG?': type('number >= -100 & number <= 100').describe(
            'A g-force value of acceleration.',
          ),
          'batteryIsCharging?': type('boolean').describe('True if device battery is charging.'),
          'batteryLevel?': type('number.integer >= 0 & number.integer <= 100').describe(
            'A value of percentage battery level.',
          ),
          'deviceIsAttached?': type('boolean').describe('True if device is attached to an object.'),
          'deviceIsStationary?': type('boolean').describe(
            "True if device hasn't detected movement.",
          ),
          'deviceIsTampered?': type('boolean').describe('True if device is tampered.'),
          'pressureHpa?': type('number >= 300 & number <= 1500').describe(
            'A value of pressure in hectopascal.',
          ),
          'relativeHumidity?': type('number >= 0 & number <= 100').describe(
            'A value of relative humidity in percent.',
          ),
          'temperatureC?': type('number >= -70 & number <= 100').describe(
            'A value of temperature in celcius.',
          ),
          'tiltDegree?': type('number').describe('A value of tilt in degrees.'),
        }).describe('The last known device sensor data reported by the device.\n'),
        'stateVersion?': type('number.integer >= 0').describe(
          'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
        ),
      }).describe(
        'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
      ),
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('This describes when the reported measurements were taken.\n'),
    }).describe(
      'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
    ),
  }),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    ),
}).configure({ ref: 'shadowV4' })

export type ShadowV4 = typeof ShadowV4Schema.infer

export const ShadowsUpdateBodySchema = type({
  desired: type({
    'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
    'system?': type({
      'detectOutliers?': type('boolean').describe(
        'A boolean value that sets outlier detection on or off',
      ),
      'disableTracking?': type({
        'periods?': type(
          type(
            type({
              'begin?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
              ),
              'end?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
              ),
            }),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 1'))
          .describe(
            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
          ),
        'position?': type(
          type(
            type("'all'").describe(
              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
            ),
          ).or(
            type(
              type(
                type(
                  "'bt' | 'country' | 'gsm' | 'wcdma' | 'tdscdma' | 'lte' | 'cdma' | 'wlan' | 'gps'",
                ).describe(
                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
        )
          .or(
            type("''").describe(
              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
            ),
          )
          .describe('Define position methods to be disabled'),
        'sensors?': type(
          type(
            type("'all'").describe(
              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
            ),
          ).or(
            type(
              type(
                type(
                  "'accelerationG' | 'deviceIsAttached' | 'deviceIsStationary' | 'batteryIsCharging' | 'batteryLevel' | 'pressureHpa' | 'relativeHumidity' | 'deviceIsTampered' | 'temperatureC' | 'tiltDegree'",
                ).describe(
                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
          ),
        )
          .or(
            type("''").describe(
              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
            ),
          )
          .describe('Define sensors to be disabled'),
      }).describe(
        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
      ),
      'rate?': type({
        'distanceM?': type('number >= 0').describe(
          'Send an update if the device has moved farther than the specified distance in meters',
        ),
        'sampleMs?': type('number >= 0').describe(
          'The rate at which to sample signals in milliseconds',
        ),
        'sendMs?': type('number >= 0').describe(
          'The rate at which to send sample results in milliseconds',
        ),
      }).describe(
        'This can be used to specify the rates at which the device performs certain tasks.',
      ),
      'sensorLoggingConfigurations?': type(
        type(
          type({
            'samplingFrequency?': type('number >= 1').describe(
              'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
            ),
            type: type(
              "'acceleration' | 'pressure' | 'temperature' | 'humidity' | 'gnss'",
            ).describe('Type of single sensor logging configuration'),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 5'))
        .describe('An array of objects that holds sensor logging configurations'),
      'sensorLoggingEnabled?': type('boolean').describe('Flag that sets sensor logging on or off'),
      'syncGeofences?': type('boolean').describe(
        'A boolean value that sets efficient geofencing on or off',
      ),
      'wlanConfigurations?': type(
        type(
          type({
            'password?': type('string')
              .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
              .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
              .describe(
                "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
              ),
            securityMode: type("'none' | 'wpa2psk'").describe('Selected security mode'),
            ssid: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
              .describe(
                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
              ),
            'ssidIsHidden?': type('boolean').describe('Flag that informs if SSID is hidden'),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 10'))
        .describe('An array of objects that holds wlan configurations'),
      'wlanConnectivityEnabled?': type('boolean').describe(
        'A boolean value that sets wlan connectivity on or off',
      ),
      '+': 'reject',
    }).describe(
      'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
    ),
    '+': 'reject',
  }).describe('The desired shadow of the device.\n'),
  '+': 'reject',
}).configure({ ref: 'shadowsUpdateBody' })

export type ShadowsUpdateBody = typeof ShadowsUpdateBodySchema.infer

export const ShipmentSchema = type({
  shipmentId: type('string')
    .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment ID'),
})
  .describe('Response body contains a single shipment object.\n')
  .configure({ ref: 'shipment' })

export type Shipment = typeof ShipmentSchema.infer

export const ShipmentDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .describe('Description of the shipment')
  .configure({ ref: 'shipmentDescription' })

export type ShipmentDescription = typeof ShipmentDescriptionSchema.infer

export const ShipmentFromBodySchema = type({
  'autoStart?': type('boolean').describe(
    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the shipment'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the shipment'),
  'providedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ETA for the shipment'),
  'providedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ETD for the shipment'),
  'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
    .and(type('unknown[] <= 10'))
    .describe('Array of `ruleId`s to associate with the shipment'),
  segments: type(
    type(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the segment'),
        destination: type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Destination location of this segment'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the segment'),
        origin: type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Origin location of this segment'),
        'providedEta?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ETA for the segment'),
        'providedEtd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ETD for the segment'),
        'trackingId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('ID of the tracking device that produces data for this segment'),
        transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
          'Transport mode of the segment',
        ),
        '+': 'reject',
      }).describe('A segment of a shipment.'),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 20'))
    .describe('Array of objects each defining the origin and destination of the segment'),
  'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
  '+': 'reject',
})
  .describe('Body for creating a shipment')
  .configure({ ref: 'shipmentFromBody' })

export type ShipmentFromBody = typeof ShipmentFromBodySchema.infer

export const ShipmentFromPlanSchema = type({
  'shipmentDeparture?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
  ),
  shipmentPlanId: type('string')
    .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment plan ID'),
  '+': 'reject',
})
  .describe('Create shipment from an existing shipment plan')
  .configure({ ref: 'shipmentFromPlan' })

export type ShipmentFromPlan = typeof ShipmentFromPlanSchema.infer

export const ShipmentIdSchema = type('string')
  .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .describe('Shipment ID')
  .configure({ ref: 'shipmentId' })

export type ShipmentId = typeof ShipmentIdSchema.infer

export const ShipmentIdsSchema = type(
  type('string')
    .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
    .describe('Shipment ID'),
)
  .array()
  .describe('Array of shipment IDs')
  .configure({ ref: 'shipmentIds' })

export type ShipmentIds = typeof ShipmentIdsSchema.infer

export const ShipmentNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('Name of the shipment')
  .configure({ ref: 'shipmentName' })

export type ShipmentName = typeof ShipmentNameSchema.infer

export const ShipmentPlanIdsSchema = type(
  type(
    type('string')
      .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      .describe('Shipment plan ID'),
  ).array(),
)
  .and(type('1 <= unknown[] <= 100'))
  .describe(
    'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
  )
  .configure({ ref: 'shipmentPlanIds' })

export type ShipmentPlanIds = typeof ShipmentPlanIdsSchema.infer

export const ShipmentReportErrorSchema = type({
  code: type('number.integer').describe('An HTTP status code'),
  'details?': type('unknown').describe(
    'An optional object containing more information about the error',
  ),
  error: type('string').describe('An HTTP error description'),
  id: type('string.uuid').describe('An error ID that allows you to trace the error details'),
  'message?': type('string').describe('Descriptive text that explains the error'),
}).configure({ ref: 'shipmentReportError' })

export type ShipmentReportError = typeof ShipmentReportErrorSchema.infer

export const ShipmentReportIdSchema = type('string')
  .and(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  .describe('Shipment report ID')
  .configure({ ref: 'shipmentReportId' })

export type ShipmentReportId = typeof ShipmentReportIdSchema.infer

export const ShipmentReportStatusSchema = type(
  "'completed' | 'failed' | 'ongoing' | 'pending'",
).configure({ ref: 'shipmentReportStatus' })

export type ShipmentReportStatus = typeof ShipmentReportStatusSchema.infer

export const ShipmentRulesBodySchema = type({
  geofenceIds: type(type(type('string.uuid').describe('Geofence ID')).array())
    .and(type('unknown[] <= 15'))
    .describe('Array of geofence IDs'),
  ruleIds: type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
    .and(type('unknown[] <= 15'))
    .describe('Array of rule IDs'),
  '+': 'reject',
}).configure({ ref: 'shipmentRulesBody' })

export type ShipmentRulesBody = typeof ShipmentRulesBodySchema.infer

export const ShipmentScheduleCountSchema = type(
  type({
    SHIPMENT_DELAYED: type('number').describe('Number of devices currently in this event state.\n'),
    SHIPMENT_EARLY: type('number').describe('Number of devices currently in this event state.\n'),
    SHIPMENT_ON_TIME: type('number').describe('Number of devices currently in this event state.\n'),
    eventSource: "'shipmentSchedule'",
  }),
)
  .and(
    type({
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      total: type('number').describe(
        'Number of devices associated to the respective rule or rules.',
      ),
    }),
  )
  .configure({ ref: 'shipmentScheduleCount' })

export type ShipmentScheduleCount = typeof ShipmentScheduleCountSchema.infer

export const ShipmentStatusSchema = type("'pending' | 'ongoing' | 'completed' | 'cancelled'")
  .describe('Status of the shipment')
  .configure({ ref: 'shipmentStatus' })

export type ShipmentStatus = typeof ShipmentStatusSchema.infer

export const StartIndexSchema = type('number.integer >= 0')
  .describe('Start of returned block from a list. Default 0.')
  .configure({ ref: 'startIndex' })

export type StartIndex = typeof StartIndexSchema.infer

export const StartedAfterSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe(
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
  )
  .configure({ ref: 'startedAfter' })

export type StartedAfter = typeof StartedAfterSchema.infer

export const StartedBeforeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe(
    'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
  )
  .configure({ ref: 'startedBefore' })

export type StartedBefore = typeof StartedBeforeSchema.infer

export const StatusSchema = type("'pending' | 'ongoing' | 'completed' | 'cancelled'").configure({
  ref: 'status',
})

export type Status = typeof StatusSchema.infer

export const StatusResponseJsonSchema = type(
  type({
    'count?': type('number.integer >= 0 & number.integer <= 1000').describe(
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
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type({
                            ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                            timestamp: type(
                              'number.integer >= 2 & number.integer <= 4102448400000',
                            ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                            trackingId: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe(
                                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                              ),
                          }),
                        ).and(
                          type({
                            eventSource: type("'attach' | 'tamper' | 'online'").describe(
                              'The event source rule type.\n',
                            ),
                            eventType: "'FALSE_TO_TRUE' | 'TRUE_TO_FALSE'",
                          }),
                        ),
                      ).or(
                        type(
                          type({
                            ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                            timestamp: type(
                              'number.integer >= 2 & number.integer <= 4102448400000',
                            ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                            trackingId: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe(
                                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                              ),
                          }),
                        ).and(
                          type({
                            eventSource: type(
                              "'battery' | 'humidity' | 'pressure' | 'temperature'",
                            ).describe('The event source rule type.\n'),
                            eventType: "'BELOW_RANGE' | 'IN_RANGE' | 'ABOVE_RANGE'",
                          }),
                        ),
                      ),
                    ).or(
                      type(
                        type({
                          ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                          timestamp: type(
                            'number.integer >= 2 & number.integer <= 4102448400000',
                          ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                          trackingId: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                            )
                            .describe(
                              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                            ),
                        }),
                      ).and(
                        type({
                          eventSource: type("'acceleration'").describe(
                            'The event source: acceleration rule\n',
                          ),
                          eventType: "'EVENT'",
                        }),
                      ),
                    ),
                  ).or(
                    type(
                      type({
                        ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                        timestamp: type(
                          'number.integer >= 2 & number.integer <= 4102448400000',
                        ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                        trackingId: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe(
                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                          ),
                      }),
                    ).and(
                      type({
                        eventSource: type("'geofence'").describe(
                          'The event source: geofence rule\n',
                        ),
                        eventType: "'INSIDE_GEOFENCE' | 'OUTSIDE_GEOFENCE'",
                      }),
                    ),
                  ),
                ).or(
                  type(
                    type({
                      ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                      timestamp: type(
                        'number.integer >= 2 & number.integer <= 4102448400000',
                      ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                      trackingId: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe(
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                        ),
                    }),
                  ).and(
                    type({
                      eventSource: type("'dwelling'").describe('The event source: dwelling rule\n'),
                      eventType: "'DWELLING_STARTED' | 'DWELLING_ENDED'",
                      geofenceId: type('string.uuid').describe(
                        'An ID of a geofence that triggered the dwelling event\n',
                      ),
                    }),
                  ),
                ),
              ).or(
                type(
                  type({
                    ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                    timestamp: type(
                      'number.integer >= 2 & number.integer <= 4102448400000',
                    ).describe('Milliseconds elapsed since 1 January 1970 00:00:00 UTC.'),
                    trackingId: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe(
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                      ),
                  }),
                ).and(
                  type({
                    eventSource: type("'detention'").describe('The event source: detention rule\n'),
                    eventType: "'DETENTION_STARTED' | 'DETENTION_ENDED'",
                  }),
                ),
              ),
            ).or(
              type(
                type({
                  ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                  timestamp: type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                  ),
                  trackingId: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe(
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                    ),
                }),
              ).and(
                type({
                  eventSource: type("'utilization'").describe(
                    'The event source: utilization rule\n',
                  ),
                  eventType: "'UTILIZED' | 'UNUTILIZED'",
                }),
              ),
            ),
          ).or(
            type({
              'eventSource?': type("'stock'").describe('The event source: stock rule\n'),
              'eventType?': type("'OVERSTOCK' | 'NORMAL_VOLUME' | 'UNDERSTOCK'").describe(
                'The "OVERSTOCK" type - Events are triggered when the number of assets\nis over a maximum stock volume.\n\nThe "UNDERSTOCK" type - Events are triggered when the number of assets\nis under a minimum stock volume.\n\nThe "NORMAL_VOLUME" type - Events are triggered when the number of assets\nis between the minimum stock volume and the maximum stock volume.\n',
              ),
              'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
              'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              ),
            }),
          ),
        ).or(
          type(
            type({
              ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
              timestamp: type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              ),
              trackingId: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                ),
            }),
          ).and(
            type({
              eventSource: "'shipmentSchedule'",
              eventType: "'SHIPMENT_EARLY' | 'SHIPMENT_ON_TIME' | 'SHIPMENT_DELAYED'",
              segmentId: type('string')
                .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .describe('An ID of the segment where the schedule deviation was detected\n'),
              segmentStatus: type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
                'Status of the segment.',
              ),
            }),
          ),
        ),
      ).array(),
    }),
  )
  .configure({ ref: 'statusResponseJson' })

export type StatusResponseJson = typeof StatusResponseJsonSchema.infer

export const StorageSchema = type("'aliases' | 'labels' | 'metadata'")
  .describe('Which data storage API has the given key and value.')
  .configure({ ref: 'storage' })

export type Storage = typeof StorageSchema.infer

export const SubShipmentSchema = type('boolean')
  .describe('Flag telling if shipment is a subShipment.')
  .configure({ ref: 'subShipment' })

export type SubShipment = typeof SubShipmentSchema.infer

export const SucceededSchema = type('number.integer')
  .describe('The number of devices for which all planned upload operations succeeded.')
  .configure({ ref: 'succeeded' })

export type Succeeded = typeof SucceededSchema.infer

export const TagLabelsSchema = type(
  type(type('string').describe('Arbitrary tag to be assigned to the device')).array(),
)
  .and(type('unknown[] <= 10'))
  .describe('Arbitrary tags to be assigned to the device')
  .configure({ ref: 'tagLabels' })

export type TagLabels = typeof TagLabelsSchema.infer

export const TelemetrySchema = type({
  'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
  'position?': type({
    accuracy: type('number >= 0').describe(
      "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
    ),
    'alt?': type('number').describe(
      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
    ),
    'altaccuracy?': type('number >= 0').describe(
      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
    ),
    'confidence?': type('number.integer >= 50 & number.integer <= 95').describe(
      'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
    ),
    'floor?': type({
      id: type('string').describe('The building id'),
      level: type('number >= -999 & number <= 999').describe(
        'The floor in the building in integer format',
      ),
      name: type('string').describe('The building name'),
    }).describe('The building where the measurements were taken'),
    'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
    ),
    lat: type('number >= -90 & number <= 90').describe(
      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
    ),
    lng: type('number >= -180 & number <= 180').describe(
      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
    ),
    'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
    ),
    'speed?': type('number.integer >= 0').describe(
      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
    ),
    'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
      'Timestamp of the position',
    ),
    'type?': type('string').describe(
      "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
    ),
    'wlancount?': type('number.integer >= 1 & number.integer <= 254').describe(
      "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
    ),
  }).describe('The device location'),
  'scan?': type({
    'bt?': type(
      type(
        type({
          'eddystoneId?': type('string')
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
            .describe(
              'Full Identifier as Base64 string. A combination of 10-byte Namespace component and a 6-byte Instance component',
            ),
          'iBeaconId?': type('string')
            .narrow((data, ctx) => [...data].length === 28 || ctx.mustBe('exactly 28 characters'))
            .describe(
              'Full Identifier as Base64 string. A combination of 16-byte UUID + 2-byte major + 2-byte minor',
            ),
          'mac?': type('string')
            .and(/^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/)
            .describe(
              'The MAC address of the Bluetooth access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. For privacy reasons positioning based on a single Bluetooth AP is not possible. There must be at least one other matching WLAN or Bluetooth access point. Either MAC, EddystoneId, or iBeaconId is required.',
            ),
          rss: type('number.integer >= -128 & number.integer <= 0').describe(
            'Received signal strength (dBm) at the terminal',
          ),
          'timestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time of the measurement (UTC)'),
        }).describe(
          'Bluetooth measurement. In addition to rss, one of mac, eddystoneId, or iBeaconId is required.',
        ),
      ).array(),
    )
      .and(type('unknown[] <= 128'))
      .describe('Bluetooth access points'),
    'cdma?': type(
      type(
        type({
          'baselat?': type('number >= -90 & number <= 90').describe(
            'Base station latitude (Optional)',
          ),
          'baselng?': type('number >= -180 & number <= 180').describe(
            'Base station longitude (Optional)',
          ),
          bsid: type('number.integer >= 0 & number.integer <= 65535').describe(
            'Base Station ID, BID',
          ),
          'channel?': type('number.integer >= 0 & number.integer <= 2047').describe(
            'CDMA channel frequency (Optional, you must specify a value for this item when you specify a value for pnoffset)',
          ),
          nid: type('number.integer >= 0 & number.integer <= 65535').describe('Network Id, NID'),
          'nmr?': type(
            type(
              type({
                'bsid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                  'Base Station ID (Optional)',
                ),
                channel: type('number.integer >= 0 & number.integer <= 2047').describe(
                  'CDMA channel frequency',
                ),
                'frequency?': type('number.integer >= 0 & number.integer <= 2047').describe(
                  "Deprecated. Use 'channel' instead.",
                ),
                'pilotpower?': type('number.integer >= -142 & number.integer <= -49').describe(
                  'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
                ),
                pnoffset: type('number.integer >= 0 & number.integer <= 511').describe(
                  'Pseudonoise offset',
                ),
              }).describe('CDMA Network measurement'),
            ).array(),
          )
            .and(type('unknown[] <= 32'))
            .describe('CDMA Network measurements (Optional)'),
          'pilotpower?': type('number.integer >= -142 & number.integer <= -49').describe(
            'Pilot Power (dBm) (Optional). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.',
          ),
          'pnoffset?': type('number.integer >= 0 & number.integer <= 511').describe(
            'Pseudonoise offset (Optional, you must specify a value for this item when you specify a value for channel)',
          ),
          'rz?': type('number.integer >= 0 & number.integer <= 4095').describe(
            'Registration zone (Optional)',
          ),
          sid: type('number.integer >= 1 & number.integer <= 32767').describe('System Id, SID'),
          'timestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time of the cell measurement (UTC) (Optional)'),
        }).describe('CDMA measurement'),
      ).array(),
    )
      .and(type('unknown[] <= 16'))
      .describe('CDMA cells'),
    'country?': type({
      mcc: type('number.integer >= 200 & number.integer <= 999').describe('Mobile Country Code'),
    }).describe(
      'Indicates in which country the WLAN APs are located (in case cell data is not present in radio_observations)',
    ),
    'gps?': type({
      accuracy: type('number >= 0').describe(
        "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
      ),
      'alt?': type('number').describe(
        'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
      ),
      'altaccuracy?': type('number >= 0').describe(
        "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
      ),
      'heading?': type('number.integer >= 0 & number.integer <= 359').describe(
        'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
      ),
      lat: type('number >= -90 & number <= 90').describe(
        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
      ),
      lng: type('number >= -180 & number <= 180').describe(
        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
      ),
      'satellitecount?': type('number.integer >= 1 & number.integer <= 50').describe(
        "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
      ),
      'speed?': type('number.integer >= 0').describe(
        'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
      ),
      'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
      ),
    }).describe(
      "Optionally supply this to improve HERE Tracking's positioning service by\ncontributing the scan data along with a GPS position.\n",
    ),
    'gsm?': type(
      type(
        type({
          'bcch?': type('number.integer >= 0 & number.integer <= 1023').describe(
            'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel) (Optional, you must specify a value for this item when you specify a value for bsic).',
          ),
          'bsic?': type('number.integer >= 0 & number.integer <= 63').describe(
            'Base Station Identity Code (for instance, color code) (Optional, you must specify a value for this item when you specify a value for bcch).',
          ),
          cid: type('number.integer >= 0 & number.integer <= 65535').describe(
            'Cell Identifier, 16 bits. Mcc+mnc+lac+cid uniquely identifies the GSM cell.',
          ),
          lac: type('number.integer >= 1 & number.integer <= 65535').describe('Location Area Code'),
          mcc: type('number.integer >= 200 & number.integer <= 999').describe(
            'Mobile Country Code',
          ),
          mnc: type('number.integer >= 0 & number.integer <= 999').describe('Mobile Network Code'),
          'nmr?': type(
            type(
              type({
                bcch: type('number.integer >= 0 & number.integer <= 1023').describe(
                  'Broadcast Control Channel (Synonymous to ARFCN = Absolute Radio Frequency Channel)',
                ),
                bsic: type('number.integer >= 0 & number.integer <= 63').describe(
                  'Base Station Identity Code (for instance, color code)',
                ),
                'cid?': type('number.integer >= 0 & number.integer <= 65535').describe(
                  'Cell Identifier (Optional)',
                ),
                'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
                  'Location Area Code (Optional)',
                ),
                'rxlevel?': type('number.integer >= -110 & number.integer <= -25').describe(
                  'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
                ),
              }).describe('GSM Network measurement'),
            ).array(),
          )
            .and(type('unknown[] <= 16'))
            .describe('Network measurements (Optional)'),
          'rxlevel?': type('number.integer >= -110 & number.integer <= -25').describe(
            'Received Signal power (dBm) (Optional). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.',
          ),
          'ta?': type('number.integer >= 0 & number.integer <= 63').describe(
            'Timing advance (Optional). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
          ),
          'timestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time of the cell measurement (UTC) (Optional)'),
        }).describe('GSM measurement'),
      ).array(),
    )
      .and(type('unknown[] <= 16'))
      .describe('GSM cells (GERAN)'),
    'lte?': type(
      type(
        type({
          cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
            'E-UTRA Cell Identifier, 28 bits (20 bits eNodeB and 8 bits Cell id). Mcc+mnc+cid uniquely identifies the LTE cell, tac is optional.',
          ),
          'earfcn?': type('number.integer >= 0 & number.integer <= 65535').describe(
            'Evolved Absolute Radio Frequency Channel (Optional, you must specify a value for this item when you specify a value for pci)',
          ),
          mcc: type('number.integer >= 200 & number.integer <= 999').describe(
            'Mobile Country Code',
          ),
          mnc: type('number.integer >= 0 & number.integer <= 999').describe('Mobile Network Code'),
          'nmr?': type(
            type(
              type({
                'cid?': type('number.integer >= 0 & number.integer <= 268435455').describe(
                  'E-UTRA Cell Identifier (Optional)',
                ),
                earfcn: type('number.integer >= 0 & number.integer <= 65535').describe(
                  'Evolved Absolute Radio Frequency Channel',
                ),
                pci: type('number.integer >= 0 & number.integer <= 503').describe(
                  'Physical Cell Identity',
                ),
                'rsrp?': type('number.integer >= -140 & number.integer <= -44').describe(
                  'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
                ),
                'rsrq?': type('number >= -19.5 & number <= -3').describe(
                  'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
                ),
              }).describe('LTE Network measurement'),
            ).array(),
          )
            .and(type('unknown[] <= 16'))
            .describe('Network measurements (Optional)'),
          'pci?': type('number.integer >= 0 & number.integer <= 503').describe(
            'Physical Cell Identity (Optional, you must specify a value for this item when you specify a value for earfcn)',
          ),
          'rsrp?': type('number.integer >= -140 & number.integer <= -44').describe(
            'Reference Signal Received Power = RSRP (dBm) (Optional, you must specify a value for this item when you specify a value for rsrq). Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.',
          ),
          'rsrq?': type('number >= -19.5 & number <= -3').describe(
            'Reference Signal Received Quality = RSRQ (dB) (Optional). Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.',
          ),
          'ta?': type('number.integer >= 0 & number.integer <= 1282').describe(
            'Timing Advance (Optional). Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see TS 36.213 and 36.211.',
          ),
          'tac?': type('number.integer >= 0 & number.integer <= 65535').describe(
            'Tracking Area Code (Optional)',
          ),
          'timestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time of the cell measurement (UTC) (Optional)'),
        }).describe('LTE measurement'),
      ).array(),
    )
      .and(type('unknown[] <= 16'))
      .describe('LTE cells (E-UTRA, 4G)'),
    'tdscdma?': type(
      type(
        type({
          'cellparams?': type('number.integer >= 0 & number.integer <= 127').describe(
            'Cell Parameters ID (CDMA Spreading Code ID) (Optional, you must specify a value for this item when you specify a value for uarfcn).',
          ),
          cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
            'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the TDSCDMA cell, lac is optional.',
          ),
          'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
            'Location Area Code (Optional)',
          ),
          mcc: type('number.integer >= 200 & number.integer <= 999').describe(
            'Mobile Country Code',
          ),
          mnc: type('number.integer >= 0 & number.integer <= 999').describe('Mobile Network Code'),
          'nmr?': type(
            type(
              type({
                cellparams: type('number.integer >= 0 & number.integer <= 127').describe(
                  'Cell Parameters ID (CDMA Spreading Code ID)',
                ),
                'cid?': type('number.integer >= 0 & number.integer <= 268435455').describe(
                  'Cell Identifier (uc-id) (Optional)',
                ),
                'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
                  'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
                ),
                'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
                  'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                ),
                uarfcn: type('number.integer >= 0 & number.integer <= 16383').describe(
                  'Carrier frequency of a UTRA-TDD Serving Cell',
                ),
              }).describe('TD-SCDMA Network measurement'),
            ).array(),
          )
            .and(type('unknown[] <= 256'))
            .describe(
              'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
            ),
          'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
            'UTRAN path loss (dB) (Optional, you must specify a value for this item when you specify a value for rscp).',
          ),
          'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
            'Received Signal Code Power = RSCP (dBm) (Optional, you must specify a value for this item when you specify a value for pathloss). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
          ),
          'ta?': type('number.integer >= 0 & number.integer <= 1530').describe(
            'Timing advance (Optional). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.',
          ),
          'timestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time of the cell measurement (UTC) (Optional)'),
          'uarfcn?': type('number.integer >= 0 & number.integer <= 16383').describe(
            'Carrier frequency of a UTRA-TDD Serving Cell (Optional, you must specify a value for this item when you specify a value for cellparams).',
          ),
        }).describe('TD-SCDMA measurement'),
      ).array(),
    )
      .and(type('unknown[] <= 16'))
      .describe('TD-SCDMA cell (UTRA-TDD, 3G UMTS TDD)'),
    'wcdma?': type(
      type(
        type({
          cid: type('number.integer >= 0 & number.integer <= 268435455').describe(
            'UTRAN Cell Identifier, 28 bits (12 bits RNC and 16 bits Cell id). Mcc+mnc+cid uniquely identifies the WCDMA cell, lac is optional.',
          ),
          'lac?': type('number.integer >= 1 & number.integer <= 65535').describe(
            'Location Area Code (Optional)',
          ),
          mcc: type('number.integer >= 200 & number.integer <= 999').describe(
            'Mobile Country Code',
          ),
          mnc: type('number.integer >= 0 & number.integer <= 999').describe('Mobile Network Code'),
          'nmr?': type(
            type(
              type({
                'cid?': type('number.integer >= 0 & number.integer <= 268435455').describe(
                  'UTRAN Cell Identifier (uc-id) (Optional)',
                ),
                'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
                  'UTRAN path loss (dB) (Optional).',
                ),
                psc: type('number.integer >= 0 & number.integer <= 511').describe(
                  'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel)',
                ),
                'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
                  'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
                ),
                uarfcndl: type('number.integer >= 0 & number.integer <= 16383').describe(
                  'Downlink frequency of a UTRA-FDD Serving Cell',
                ),
              }).describe('WCDMA Network measurement'),
            ).array(),
          )
            .and(type('unknown[] <= 256'))
            .describe(
              'Network measurements (Optional). Maximum of 8 uarfcndl times maximum of 32 psc.',
            ),
          'pathloss?': type('number.integer >= 46 & number.integer <= 158').describe(
            'UTRAN path loss (dB) (Optional).',
          ),
          'psc?': type('number.integer >= 0 & number.integer <= 511').describe(
            'Primary Scrambling Code (Primary CPICH, Primary Control Pilot Channel) (Optional, you must specify a value for this item when you specify a value for uarfcndl).',
          ),
          'rscp?': type('number.integer >= -120 & number.integer <= -25').describe(
            'Received Signal Code Power = RSCP (dBm) (Optional). Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.',
          ),
          'timestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time of the cell measurement (UTC) (Optional)'),
          'uarfcndl?': type('number.integer >= 0 & number.integer <= 16383').describe(
            'Downlink frequency of a UTRA-FDD Serving Cell (Optional, you must specify a value for this item when you specify a value for psc).',
          ),
        }).describe('WCDMA measurement'),
      ).array(),
    )
      .and(type('unknown[] <= 16'))
      .describe('WCDMA cells (UTRA-FDD, 3G UMTS)'),
    'wlan?': type(
      type(
        type({
          'band?': type('2.4 | 3.65 | 5').describe(
            'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
          ),
          mac: type('string')
            .and(/^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/)
            .describe(
              "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
            ),
          'powrx?': type('number.integer >= -128 & number.integer <= 0').describe(
            'Received signal level (dBm) at the terminal (Optional)',
          ),
          'timestamp?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time of the wlan measurement (UTC) (Optional)'),
        }).describe('WLAN measurement'),
      ).array(),
    )
      .and(type('unknown[] <= 128'))
      .describe('WLAN access points'),
  }).describe('Radio measurements used for positioning or radio map contribution.\n'),
  'system?': type({
    'client?': type({
      'accelerometerSensorRange?': type(
        type('number.integer >= -1000 & number.integer <= 1000').array(),
      )
        .and(type('unknown[] <= 5'))
        .describe(
          'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
        ),
      'diagnosticscode?': type('number').describe('Device diagnostics code.'),
      'diskquota?': type('number >= 0').describe('Available disk quota in kilobytes.'),
      'firmware?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
        .describe('Device firmware version information'),
      'hasAccelerometerSensor?': type('boolean').describe(
        'True if a device has a sensor to measure acceleration.',
      ),
      'hasAttachSensor?': type('boolean').describe(
        'True if a device has a sensor to detect if the device is attached to or detached from an object.',
      ),
      'hasHumiditySensor?': type('boolean').describe(
        'True if a device has a sensor to measure humidity.',
      ),
      'hasNoBattery?': type('boolean').describe('False if a device has a battery.'),
      'hasPressureSensor?': type('boolean').describe(
        'True if a device has a sensor to measure pressure.',
      ),
      'hasTamperSensor?': type('boolean').describe(
        'True if a device has a sensor to detect if device is disassembled.',
      ),
      'hasTemperatureSensor?': type('boolean').describe(
        'True if a device has a sensor to measure temperature.',
      ),
      'homenetwork?': type(
        type(
          type({
            'mcc?': type('number.integer >= 200 & number.integer <= 999').describe(
              'Mobile Country Code',
            ),
            'mnc?': type('number.integer >= 0 & number.integer <= 999').describe(
              'Mobile Network Code',
            ),
            'nid?': type('number.integer >= 0 & number.integer <= 65535').describe(
              'Network Id, NID',
            ),
            'sid?': type('number.integer >= 1 & number.integer <= 32767').describe(
              'System Id, SID',
            ),
          }).describe(
            'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
          ),
        ).array(),
      )
        .and(type('unknown[] <= 2'))
        .describe(
          'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
        ),
      'manufacturer?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Manufacturer of the device (hardware)'),
      'model?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Model of the device (hardware)'),
      'modules?': type(
        type(
          type({
            'firmwareVersion?': type('string')
              .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
              .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
              .describe('Installed firmware version'),
            'manufacturer?': type('string')
              .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Manufacturer name'),
            'model?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Model or chip name'),
          }).describe('Software information of an updateable chip.'),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('Software information of all updateable chips.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Name of the client software accessing the HERE API'),
      'platform?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Software platform information of the device, for example operating system name and version.',
        ),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe(
          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
        ),
    }).describe('Information about the client device.\n'),
    'iccid?': type('string')
      .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
      .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
      .describe('SIM card integrated circuit card identifier (ICCID)'),
    'imsi?': type('string')
      .and(/^[0-9]{1,15}$/)
      .describe("The IMSI of the device's SIM card.\n"),
    'mode?': type("'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'").describe(
      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
    ),
    'phoneNumber?': type('string')
      .and(/^\+[1-9]\d{1,14}$/)
      .describe(
        'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
      ),
    'reportedSensorData?': type({
      'accelerationG?': type('number >= -100 & number <= 100').describe(
        'A g-force value of acceleration.',
      ),
      'batteryIsCharging?': type('boolean').describe('True if device battery is charging.'),
      'batteryLevel?': type('number.integer >= 0 & number.integer <= 100').describe(
        'A value of percentage battery level.',
      ),
      'deviceIsAttached?': type('boolean').describe('True if device is attached to an object.'),
      'deviceIsStationary?': type('boolean').describe("True if device hasn't detected movement."),
      'deviceIsTampered?': type('boolean').describe('True if device is tampered.'),
      'pressureHpa?': type('number >= 300 & number <= 1500').describe(
        'A value of pressure in hectopascal.',
      ),
      'relativeHumidity?': type('number >= 0 & number <= 100').describe(
        'A value of relative humidity in percent.',
      ),
      'temperatureC?': type('number >= -70 & number <= 100').describe(
        'A value of temperature in celcius.',
      ),
      'tiltDegree?': type('number').describe('A value of tilt in degrees.'),
    }).describe('The last known device sensor data reported by the device.\n'),
    'stateVersion?': type('number.integer >= 0').describe(
      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
    ),
  }).describe(
    'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
  ),
  timestamp: type('number.integer >= 2 & number.integer <= 4102448400000').describe(
    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
  ),
}).configure({ ref: 'telemetry' })

export type Telemetry = typeof TelemetrySchema.infer

export const TimestampValueSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the beginning of the interval\n'),
  value: type('number').describe(
    'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
  ),
}).configure({ ref: 'timestampValue' })

export type TimestampValue = typeof TimestampValueSchema.infer

export const TotalSchema = type('number.integer >= 0')
  .describe('Total number of elements that can be received with current query.')
  .configure({ ref: 'total' })

export type Total = typeof TotalSchema.infer

export const TotalAddedDevicesSchema = type({
  totalAddedDevices: type('number.integer >= 0').describe(
    'Number of external devices added to the connector.',
  ),
}).configure({ ref: 'totalAddedDevices' })

export type TotalAddedDevices = typeof TotalAddedDevicesSchema.infer

export const TotalDevicesSchema = type('number.integer')
  .describe('The total number of devices to be uploaded in this job.')
  .configure({ ref: 'totalDevices' })

export type TotalDevices = typeof TotalDevicesSchema.infer

export const TrackingIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
  )
  .configure({ ref: 'trackingId' })

export type TrackingId = typeof TrackingIdSchema.infer

export const TrackingIdOrShipmentIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
  )
  .configure({ ref: 'trackingIdOrShipmentId' })

export type TrackingIdOrShipmentId = typeof TrackingIdOrShipmentIdSchema.infer

export const TrackingIdValueSchema = type({
  trackingId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Tracking ID on which the `value` is calculated\n'),
  value: type('number').describe(
    'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
  ),
}).configure({ ref: 'trackingIdValue' })

export type TrackingIdValue = typeof TrackingIdValueSchema.infer

export const TrackingIdsSchema = type(
  type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      ),
  ).array(),
)
  .and(type('1 <= unknown[] <= 50'))
  .describe('Array of tracking IDs (external IDs are also permitted here)')
  .configure({ ref: 'trackingIds' })

export type TrackingIds = typeof TrackingIdsSchema.infer

export const TrainingResponseSchema = type({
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
      'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
        'Training data timestamp',
      ),
      'trackingId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      usedWlanApCount: type('number').describe('The number of WLAN access point used in training'),
    }),
    trained: type('boolean').describe('True if the POI geofence is trained'),
  }),
}).configure({ ref: 'trainingResponse' })

export type TrainingResponse = typeof TrainingResponseSchema.infer

export const TrainingTestResponseSchema = type({
  'metadata?': type({
    'coordinate?': type({
      lat: type('number >= -90 & number <= 90').describe(
        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
      ),
      lng: type('number >= -180 & number <= 180').describe(
        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
      ),
    }).describe('Training data position'),
    'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
      'Training data timestamp',
    ),
    'trackingId?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      ),
    usedWlanApCount: type('number').describe('The number of WLAN access point used in training'),
  }),
  'reason?': 'string',
  success: 'boolean',
}).configure({ ref: 'trainingTestResponse' })

export type TrainingTestResponse = typeof TrainingTestResponseSchema.infer

export const TransitionSchema = type({
  'geofence?': type(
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
          radius: type('number >= 0').describe('The radius of the circle in meters.'),
        }).describe('An object that defines the area of a circular geofence'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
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
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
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
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('The building ID'),
          'level?': type('number >= -999 & number <= 999').describe(
            'The floor of the geofence in integer format',
          ),
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('The building name'),
        }).describe('The building associated with the geofence'),
        'location?': type({
          'address?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Address'),
          'country?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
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
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('The room ID'),
        }).describe('Details of the geofence location'),
      }).describe('An object that defines the area of a POI geofence.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'A description of the area that the geofence encloses and the purpose of the geofence.',
        ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('A human-readable name of the geofence.'),
      type: type("'poi'").describe('The geofence type.'),
    }),
  ),
  geofenceId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
  inOut: "'PING_OUTSIDE_FENCE' | 'PING_IN_FENCE'",
  notificationStatus: "'SENT' | 'NOT_SENT'",
  timestamp: type('number.integer >= 2 & number.integer <= 4102448400000').describe(
    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
  ),
  trackingId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    ),
  '+': 'reject',
})
  .describe(
    '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
  )
  .configure({ ref: 'transition' })

export type Transition = typeof TransitionSchema.infer

export const TransportModeSchema = type("'car' | 'truck' | 'sea' | 'air' | 'undefined'")
  .describe('Transport mode of the segment')
  .configure({ ref: 'transportMode' })

export type TransportMode = typeof TransportModeSchema.infer

export const TypeSchema = type("'create' | 'delete'")
  .describe('Type of bulk job (either `create` or `delete`)')
  .configure({ ref: 'type' })

export type Type = typeof TypeSchema.infer

export const TypeLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
  )
  .configure({ ref: 'typeLabel' })

export type TypeLabel = typeof TypeLabelSchema.infer

export const UnclaimOnlySchema = type('boolean')
  .describe(
    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
  )
  .configure({ ref: 'unclaimOnly' })

export type UnclaimOnly = typeof UnclaimOnlySchema.infer

export const UpdateResponseSchema = type({
  'status?': type(
    "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
  ).describe('Status of the bulk upload.'),
  '+': 'reject',
}).configure({ ref: 'updateResponse' })

export type UpdateResponse = typeof UpdateResponseSchema.infer

export const UpdateSegmentBodySchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the segment'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the segment'),
  'providedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ETA for the segment'),
  'providedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ETD for the segment'),
  'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
    'Status of the segment',
  ),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('ID of the tracking device that produces data for the segment'),
  'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
    'Transport mode of the segment',
  ),
  '+': 'reject',
})
  .describe('A segment of a shipment.')
  .configure({ ref: 'updateSegmentBody' })

export type UpdateSegmentBody = typeof UpdateSegmentBodySchema.infer

export const UpdateSegmentPlanBodySchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the segment'),
  'durationS?': type('number.integer >= 0').describe('Segment duration in seconds.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the segment'),
  'trackingId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('ID of the tracking device that produces data for this segment'),
  'transportMode?': type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
    'Transport mode of the segment',
  ),
  '+': 'reject',
})
  .describe('A segment of a shipment plan.')
  .configure({ ref: 'updateSegmentPlanBody' })

export type UpdateSegmentPlanBody = typeof UpdateSegmentPlanBodySchema.infer

export const UpdateShipmentBodySchema = type({
  'autoStart?': type('boolean').describe(
    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the shipment'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the shipment'),
  'providedEta?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ETA for the shipment'),
  'providedEtd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ETD for the shipment'),
  'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
    .and(type('unknown[] <= 10'))
    .describe('Array of `ruleId`s to associate with the shipment'),
  'segments?': type(
    type(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the segment'),
        destination: type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Destination location of this segment'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name of the segment'),
        origin: type('string')
          .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Origin location of this segment'),
        'providedEta?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ETA for the segment'),
        'providedEtd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ETD for the segment'),
        'trackingId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('ID of the tracking device that produces data for this segment'),
        transportMode: type("'car' | 'truck' | 'sea' | 'air' | 'undefined'").describe(
          'Transport mode of the segment',
        ),
        '+': 'reject',
      }).describe('A segment of a shipment.'),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 20'))
    .describe('Array of objects each defining the origin and destination of the segment'),
  'status?': type("'pending' | 'ongoing' | 'completed' | 'cancelled'").describe(
    'Status of the shipment',
  ),
  'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
  '+': 'reject',
})
  .describe('Body for updating a shipment')
  .configure({ ref: 'updateShipmentBody' })

export type UpdateShipmentBody = typeof UpdateShipmentBodySchema.infer

export const UpdateShipmentPlanBodySchema = type({
  'autoStart?': type('boolean').describe(
    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Description of the shipment'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the shipment'),
  'ruleIds?': type(type(type('string.uuid').describe('Must be a valid UUIDv4.\n')).array())
    .and(type('unknown[] <= 10'))
    .describe('Array of `ruleId`s to associate with the shipment'),
  'subShipment?': type('boolean').describe('Flag telling if shipment is a subShipment.'),
  '+': 'reject',
})
  .describe('Body for updating a shipment plan')
  .configure({ ref: 'updateShipmentPlanBody' })

export type UpdateShipmentPlanBody = typeof UpdateShipmentPlanBodySchema.infer

export const UpdateStatusRequestBodySchema = type({
  action: "'cancel' | 'acknowledge'",
  '+': 'reject',
}).configure({ ref: 'updateStatusRequestBody' })

export type UpdateStatusRequestBody = typeof UpdateStatusRequestBodySchema.infer

export const UtilizationCountSchema = type(
  type({
    UNUTILIZED: type('number').describe('Number of devices currently in this event state.\n'),
    UTILIZED: type('number').describe('Number of devices currently in this event state.\n'),
    eventSource: "'utilization'",
  }),
)
  .and(
    type({
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      total: type('number').describe(
        'Number of devices associated to the respective rule or rules.',
      ),
    }),
  )
  .configure({ ref: 'utilizationCount' })

export type UtilizationCount = typeof UtilizationCountSchema.infer

export const ValueSchema = type('number')
  .describe(
    'The value of the report metric, which was specified in the `measure` parameter.\n\n* `measure`: `duration` => `value`: duration of the event in seconds over the time frame\n* `measure`: `occurrence` => `value`: number of event occurrences during the time frame\n* `measure`: `day` => `value`: the number of days the event lasted over the time frame\n* `measure`: `asset` => `value`: the number of assets that generated the event over the time frame\n\nWhen `value` is provided along with `timestamp`, the time frame is the specified interval.\nWhen `value` is provided with `trackingId` or `geofenceId`, the time frame is the whole report period.\n\nAdditionally, if `method` parameter was given, the `value` represents\naverage/cumulative/percentage of the calculated metric.\n',
  )
  .configure({ ref: 'value' })

export type Value = typeof ValueSchema.infer

export const ValueCountSchema = type(
  type({
    EVENT: type('number').describe('Number of devices currently in this event state.\n'),
    eventSource: "'acceleration'",
  }),
)
  .and(
    type({
      'ruleId?': type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      total: type('number').describe(
        'Number of devices associated to the respective rule or rules.',
      ),
    }),
  )
  .configure({ ref: 'valueCount' })

export type ValueCount = typeof ValueCountSchema.infer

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
