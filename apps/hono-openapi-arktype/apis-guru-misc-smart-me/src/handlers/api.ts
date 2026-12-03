import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessTokenToPutSchema,
  ActionInformationSchema,
  ActionToPostSchema,
  AdditionalDeviceInformationSchema,
  AutoExportSettingsSchema,
  CustomDeviceToPostSchema,
  DeviceSchema,
  DeviceInPastSchema,
  DeviceToPostSchema,
  FolderDataSchema,
  FolderMenuConfigurationSchema,
  FolderMenuItemSchema,
  FolderSettingsSchema,
  MBusDataSchema,
  MeterFolderInformationSchema,
  MeterFolderInformationToPostSchema,
  ObjectSchema,
  PicoChargingDataSchema,
  PicoChargingHistoryDataSchema,
  PicoLoadmanagementGroupDtoSchema,
  PicoSettingsDtoSchema,
  RegisterRealtimeApiDataSchema,
  SmartMeDeviceConfigurationContainerSchema,
  SubUserDataSchema,
  UserSchema,
  VMeterToActivateSchema,
  VMeterToDeactivateSchema,
  ValuesDataSchema,
  VirtualTariffConsumptionDataSchema,
  VirtualTariffsOfFolderSchema,
} from '../components'

export const apiHandler = new Hono()
  .put(
    '/api/AccessToken',
    describeRoute({
      deprecated: false,
      description: 'Creates a Access Token to write on a Card (e.g. NFC)',
      operationId: 'AccessToken_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a Access Token to write on a Card (e.g. NFC)',
      tags: ['AccessToken'],
    }),
    validator('json', AccessTokenToPutSchema),
    validator(
      'form',
      type({
        'CardId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the Card'),
        'UserId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of the User. The credentials provided must have permission to edit the user.\r\n            If no ID is provided, the user in the credentials is taken.',
          ),
      }).describe('Container Class for the Put action of an Access Token'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account/login',
    describeRoute({
      deprecated: false,
      operationId: 'Account_Login',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/login',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Actions',
    describeRoute({
      deprecated: false,
      description: 'Set an action for the specified device.',
      operationId: 'Actions_Post',
      responses: { '204': { description: 'No Content' } },
      summary: 'Set an action for the specified device.',
      tags: ['Actions'],
    }),
    validator('json', ActionToPostSchema),
    validator(
      'form',
      type({
        'Actions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'ObisCode?': type('string').describe('The ObisCode (ID) of the Action'),
                'Value?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('The Value to Post'),
              }).describe('Container class for an action item'),
            ).array(),
          )
          .describe('List with all Actions for this device'),
        'DeviceID?': type('string').describe('The ID of the Device'),
      }).describe('Container Class for an action to post'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Actions/:id',
    describeRoute({
      deprecated: false,
      description: 'Gets all available Actions of a Device',
      operationId: 'Actions_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(ActionInformationSchema).array()) },
            'application/xml': { schema: resolver(type(ActionInformationSchema).array()) },
            'text/json': { schema: resolver(type(ActionInformationSchema).array()) },
            'text/xml': { schema: resolver(type(ActionInformationSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all available Actions of a Device',
      tags: ['Actions'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/AdditionalDeviceInformation/:id',
    describeRoute({
      deprecated: false,
      description: 'Gets the additional information (e.g. Firmware Version) about a device.',
      operationId: 'AdditionalDeviceInformation_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AdditionalDeviceInformationSchema) },
            'text/json': { schema: resolver(AdditionalDeviceInformationSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the additional information (e.g. Firmware Version) about a device.',
      tags: ['AdditionalDeviceInformation'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/CustomDevice',
    describeRoute({
      deprecated: false,
      description: 'Gets all Devices',
      operationId: 'CustomDevice_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(CustomDeviceToPostSchema).array()) },
            'application/xml': { schema: resolver(type(CustomDeviceToPostSchema).array()) },
            'text/json': { schema: resolver(type(CustomDeviceToPostSchema).array()) },
            'text/xml': { schema: resolver(type(CustomDeviceToPostSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Custom Devices',
      tags: ['CustomDevice'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/CustomDevice',
    describeRoute({
      deprecated: false,
      description:
        "Creates or updates a Custom Device or updates it's values.\r\n            A Custom Device can be any device that like to add some measurement values to the smart-me Cloud.\r\n            Only use a custom device for all non meters.\r\n            For a new device leave the ID empty. To create a device you have to set the DeviceEnergyType.\r\n            To update values, add the ID of the device and the values you like to set.  (See the Data Type Model for more Information)",
      operationId: 'CustomDevice_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomDeviceToPostSchema) },
            'application/xml': { schema: resolver(CustomDeviceToPostSchema) },
            'text/json': { schema: resolver(CustomDeviceToPostSchema) },
            'text/xml': { schema: resolver(CustomDeviceToPostSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: "Creates or updates a Custom Device or updates it's values.",
      tags: ['CustomDevice'],
    }),
    validator('json', CustomDeviceToPostSchema),
    validator(
      'form',
      type({
        'Id?': type('string').describe('The ID of the device'),
        'Name?': type('string').describe('The Name of the Device'),
        'Serial?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Serial number'),
        'ValueDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The Date of the Value (in UTC). If this is null the Server Time is used.'),
        'Values?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Name?': type('string').describe('The Name of the Value.'),
                'Value?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('The Value'),
              }).describe('Container Class for the Custom Device Values'),
            ).array(),
          )
          .describe('The Values of the custom Device'),
      }).describe('Container Class for the Web API'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/CustomDevice/:id',
    describeRoute({
      deprecated: false,
      description: "Gets a Device by it's ID",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomDeviceToPostSchema) },
            'application/xml': { schema: resolver(CustomDeviceToPostSchema) },
            'text/json': { schema: resolver(CustomDeviceToPostSchema) },
            'text/xml': { schema: resolver(CustomDeviceToPostSchema) },
          },
          description: 'OK',
        },
      },
      summary: "Gets a Custom Device by it's ID",
      tags: ['CustomDevice'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DeviceBySerial',
    describeRoute({
      deprecated: false,
      description: 'Gets a Device by it\'s Serial Number. The Serial is the part before the "-".',
      operationId: 'DeviceBySerial_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeviceSchema) },
            'application/xml': { schema: resolver(DeviceSchema) },
            'text/json': { schema: resolver(DeviceSchema) },
            'text/xml': { schema: resolver(DeviceSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a Device by it\'s Serial Number. The Serial is the part before the "-".',
      tags: ['DeviceBySerial'],
    }),
    validator(
      'query',
      type({
        serial: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Devices',
    describeRoute({
      deprecated: false,
      description: 'Gets all Devices',
      operationId: 'Devices_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(DeviceSchema).array()) },
            'application/xml': { schema: resolver(type(DeviceSchema).array()) },
            'text/json': { schema: resolver(type(DeviceSchema).array()) },
            'text/xml': { schema: resolver(type(DeviceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Devices',
      tags: ['Devices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Devices',
    describeRoute({
      deprecated: false,
      description:
        "Creates or updates a Device or updates it's values. \r\n            For a new device leave the ID empty. To create a device you have to set the DeviceEnergyType.\r\n            To update values, add the ID of the device and the values you like to set.  (See the Data Type Model for more Information)",
      operationId: 'Devices_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeviceToPostSchema) },
            'application/xml': { schema: resolver(DeviceToPostSchema) },
            'text/json': { schema: resolver(DeviceToPostSchema) },
            'text/xml': { schema: resolver(DeviceToPostSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: "Creates or updates a Device or updates it's values.",
      tags: ['Devices'],
    }),
    validator('json', DeviceToPostSchema),
    validator(
      'form',
      type({
        'ActivePower?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Active Power or current flow rate. In kW or m3/h'),
        'CounterReading?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Meter Counter Reading (Total Energy used) in kWh or m3.'),
        'CounterReadingExport?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Meter Counter Reading only export'),
        'CounterReadingExportT1?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Meter Counter Reading only export (Tariff 1)'),
        'CounterReadingExportT2?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Meter Counter Reading only export (Tariff 2)'),
        'CounterReadingT1?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Meter Counter Reading Tariff 1 in kWh or m3.'),
        'CounterReadingT2?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Meter Counter Reading Tariff 2 in kWh or m3.'),
        'Current?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Current (in A)'),
        'CurrentL1?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Current Phase L1 (in A)'),
        'CurrentL2?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Current Phase L2 (in A)'),
        'CurrentL3?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Current Phase L3 (in A)'),
        'DeviceEnergyType?': type(
          "'MeterTypeUnknown' | 'MeterTypeElectricity' | 'MeterTypeWater' | 'MeterTypeGas' | 'MeterTypeHeat' | 'MeterTypeHCA' | 'MeterTypeAllMeters' | 'MeterTypeTemperature' | 'MeterTypeMBusGateway' | 'MeterTypeRS485Gateway' | 'MeterTypeCustomDevice' | 'MeterTypeCompressedAir' | 'MeterTypeSolarLog' | 'MeterTypeVirtualMeter' | 'MeterTypeWMBusGateway'",
        ).describe('The Energy Type of this device'),
        'DigitalInput1?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('The digital input number 1'),
        'Id?': type('string').describe('The ID of the device'),
        'MeterSubType?': type(
          "'MeterSubTypeUnknown' | 'MeterSubTypeCold' | 'MeterSubTypeHeat' | 'MeterSubTypeChargingStation' | 'MeterSubTypeElectricity' | 'MeterSubTypeWater' | 'MeterSubTypeGas' | 'MeterSubTypeElectricityHeat' | 'MeterSubTypeTemperature' | 'MeterSubTypeVirtualBattery'",
        ).describe('The Sub Type of this Meter.'),
        'Name?': type('string').describe('The Name of the Device'),
        'PowerFactor?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Power Factor (cos phi). Range: 0 - 1'),
        'PowerFactorL1?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Power Factor (cos phi) Phase L1. Range: 0 - 1'),
        'PowerFactorL2?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Power Factor (cos phi) Phase L2. Range: 0 - 1'),
        'PowerFactorL3?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Power Factor (cos phi) Phase L3. Range: 0 - 1'),
        'Serial?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Serial number'),
        'Temperature?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Temperature (in degree celsius)'),
        'ValueDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The Date of the Value (in UTC). If this is null the Server Time is used.'),
        'Voltage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Voltage (in V)'),
        'VoltageL1?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Voltage Phase L1 (in V)'),
        'VoltageL2?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Voltage Phase L2 (in V)'),
        'VoltageL3?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The Voltage Phase L3 (in V)'),
      }).describe('Container Class for the Web API'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Devices/:id',
    describeRoute({
      deprecated: false,
      description: "Gets a Device by it's ID",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeviceSchema) },
            'application/xml': { schema: resolver(DeviceSchema) },
            'text/json': { schema: resolver(DeviceSchema) },
            'text/xml': { schema: resolver(DeviceSchema) },
          },
          description: 'OK',
        },
      },
      summary: "Gets a Device by it's ID",
      tags: ['Devices'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Devices/:id',
    describeRoute({
      deprecated: false,
      description:
        'Updates the On/Off Switch on a device\r\n            For new implementations please use the "actions" command',
      operationId: 'Devices_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '405': { description: 'MethodNotAllowed' },
      },
      summary:
        'Updates the On/Off Switch on a device. \r\n            For new implementations please use the "actions" command',
      tags: ['Devices'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        switchState: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'switchNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DevicesByEnergy',
    describeRoute({
      deprecated: false,
      description: 'Gets all Devices for an Energy Type',
      operationId: 'DevicesByEnergy_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(DeviceSchema).array()) },
            'application/xml': { schema: resolver(type(DeviceSchema).array()) },
            'text/json': { schema: resolver(type(DeviceSchema).array()) },
            'text/xml': { schema: resolver(type(DeviceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Devices for an Energy Type',
      tags: ['DevicesByEnergy'],
    }),
    validator(
      'query',
      type({
        meterEnergyType:
          "'MeterTypeUnknown' | 'MeterTypeElectricity' | 'MeterTypeWater' | 'MeterTypeGas' | 'MeterTypeHeat' | 'MeterTypeHCA' | 'MeterTypeAllMeters' | 'MeterTypeTemperature' | 'MeterTypeMBusGateway' | 'MeterTypeRS485Gateway' | 'MeterTypeCustomDevice' | 'MeterTypeCompressedAir' | 'MeterTypeSolarLog' | 'MeterTypeVirtualMeter' | 'MeterTypeWMBusGateway'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DevicesBySubType',
    describeRoute({
      deprecated: false,
      description: "Gets all Devices by it's Sub Type (e.g. E-Charging Station)",
      operationId: 'DevicesBySubType_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(DeviceSchema).array()) },
            'application/xml': { schema: resolver(type(DeviceSchema).array()) },
            'text/json': { schema: resolver(type(DeviceSchema).array()) },
            'text/xml': { schema: resolver(type(DeviceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: "Gets all Devices by it's Sub Type (e.g. E-Charging Station)",
      tags: ['DevicesBySubType'],
    }),
    validator(
      'query',
      type({
        meterSubType:
          "'MeterSubTypeUnknown' | 'MeterSubTypeCold' | 'MeterSubTypeHeat' | 'MeterSubTypeChargingStation' | 'MeterSubTypeElectricity' | 'MeterSubTypeWater' | 'MeterSubTypeGas' | 'MeterSubTypeElectricityHeat' | 'MeterSubTypeTemperature' | 'MeterSubTypeVirtualBattery'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/FastSendDeviceValues/:id',
    describeRoute({
      deprecated: false,
      operationId: 'FastSendDeviceValues_Get',
      responses: { '204': { description: 'No Content' } },
      summary:
        "Force a device to send the data every second (if supported). This for about 30s.\r\n            Don't use this call to force a device to send the data every second for a longer time.",
      tags: ['FastSendDeviceValues'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Folder/:id',
    describeRoute({
      deprecated: false,
      description: 'Gets the Values for a folder or a meter',
      operationId: 'Folder_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FolderDataSchema) },
            'text/json': { schema: resolver(FolderDataSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the Values for a folder or a meter',
      tags: ['Folder'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/FolderMenu',
    describeRoute({
      deprecated: false,
      operationId: 'FolderMenu_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FolderMenuConfigurationSchema) },
            'application/xml': { schema: resolver(FolderMenuConfigurationSchema) },
            'text/json': { schema: resolver(FolderMenuConfigurationSchema) },
            'text/xml': { schema: resolver(FolderMenuConfigurationSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the folder menu items (each item might contain child items)',
      tags: ['FolderMenu'],
    }),
    validator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/FolderMenu',
    describeRoute({
      deprecated: false,
      operationId: 'FolderMenu_Post',
      responses: { '204': { description: 'No Content' } },
      summary: 'Creates and updates the folder menu items',
      tags: ['FolderMenu'],
    }),
    validator('json', FolderMenuConfigurationSchema),
    validator(
      'form',
      type({
        'BrowserTimeZoneName?': type('string').describe(
          'The time zone name taken from the browser',
        ),
        'BrowserUtcTime?': type('string').describe('The UTC time taken from the browser'),
        'Items?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'AutoExportSettings?': AutoExportSettingsSchema,
              'Children?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(FolderMenuItemSchema).array(),
                )
                .describe('Children folder menu items (sub folder menu items)'),
              'Description?': type('string').describe('The Description of the folder'),
              'FolderType?': type
                .enumerated(
                  'Folder',
                  'Location',
                  'Factory',
                  'House',
                  'Office',
                  'Machine',
                  'VirtualMeter',
                  'ElecticityFolder',
                  'WaterFolder',
                  'HeatFolder',
                  'GasFolder',
                  'TemperatureFolder',
                  'Sun',
                  'Light',
                  'Ice',
                  'Sofa',
                  'Food',
                  'Coffee',
                  'Car',
                  'ChargingStation',
                  'Meter',
                  'User',
                  'Trash',
                  'GridPhotovoltaicPowerSystem',
                )
                .describe('The folder type of the item'),
              'Icon?': type('string').describe('The path to the Icon of this folder'),
              'Id?': type('string').describe('The id of the folder menu item'),
              'MeterSerialNumber?': type('string').describe(
                'The serial number if the folder menu item is a meter. \r\n            Serial number is handled as a string, as javascript on client side cannot handle long integers properly.',
              ),
              'Name?': type('string').describe('The Name of the item'),
              'UserId?': type('string').describe(
                'The ID of the user of this folder (only for foldertype user)',
              ),
            }).describe('A folder menu item'),
          ).array(),
        ),
      }).describe("Container Class for the Web API representing a folder menu and it's items"),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Health',
    describeRoute({
      deprecated: false,
      operationId: 'Health_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'A method returning HTTP 200 OK when queried.\r\n            It is used by Kubernetes probes to determine whether the app is healthy.',
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/MBus',
    describeRoute({
      deprecated: false,
      description:
        'M-BUS API: Adds data of a M-BUS Meter to the smart-me Cloud.\r\n            Just send us the M-BUS Telegram (RSP_UD) and we will do the Rest.',
      operationId: 'MBus_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
        '400': { description: 'BadRequest' },
        '401': { description: 'Unauthorized' },
      },
      summary:
        'M-BUS API: Adds data of a M-BUS Meter to the smart-me Cloud.\r\n            Just send us the M-BUS Telegram (RSP_UD) and we will do the Rest.',
      tags: ['MBus'],
    }),
    validator('json', MBusDataSchema),
    validator('form', MBusDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/MeterFolderInformation',
    describeRoute({
      deprecated: false,
      description: 'Sets the Name of a Meter or a Folder',
      operationId: 'MeterFolderInformation_Post',
      responses: { '204': { description: 'No Content' } },
      summary: 'Sets the Name of a Meter or a Folder',
      tags: ['MeterFolderInformation'],
    }),
    validator('json', MeterFolderInformationToPostSchema),
    validator('form', MeterFolderInformationToPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/MeterFolderInformation/:id',
    describeRoute({
      deprecated: false,
      description: 'Beta: Gets the General Information for a Meter or a Folder',
      operationId: 'MeterFolderInformation_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MeterFolderInformationSchema) },
            'application/xml': { schema: resolver(MeterFolderInformationSchema) },
            'text/json': { schema: resolver(MeterFolderInformationSchema) },
            'text/xml': { schema: resolver(MeterFolderInformationSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Beta: Gets the General Information for a Meter or a Folder',
      tags: ['MeterFolderInformation'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/MeterValues/:id',
    describeRoute({
      deprecated: false,
      description:
        'Gets the Values for a Meter at a given Date. The first Value found before the given Date is returned.',
      operationId: 'MeterValues_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeviceInPastSchema) },
            'application/xml': { schema: resolver(DeviceInPastSchema) },
            'text/json': { schema: resolver(DeviceInPastSchema) },
            'text/xml': { schema: resolver(DeviceInPastSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the Values for a Meter at a given Date. \r\n            The first Value found before the given Date is returned.',
      tags: ['MeterValues'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/RegisterForRealtimeApi',
    describeRoute({
      deprecated: false,
      description: 'Gets all registrations for the Realtime API.',
      operationId: 'RegisterForRealtimeApi_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(RegisterRealtimeApiDataSchema).array()) },
            'application/xml': { schema: resolver(type(RegisterRealtimeApiDataSchema).array()) },
            'text/json': { schema: resolver(type(RegisterRealtimeApiDataSchema).array()) },
            'text/xml': { schema: resolver(type(RegisterRealtimeApiDataSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all registrations for the Realtime API.',
      tags: ['RegisterForRealtimeApi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/RegisterForRealtimeApi',
    describeRoute({
      deprecated: false,
      description:
        'Creates a new registration for the realtime API. The Realtime API sends you the data of the registred devices as soon as we have them on the cloud. More Information about the realtime API: https://www.smart-me.com/Description/api/realtimeapi.aspx',
      operationId: 'RegisterForRealtimeApi_Post',
      responses: { '204': { description: 'No Content' } },
      summary:
        'Creates a new registration for the realtime API. The Realtime API sends you the data of the registred devices as soon as we have them on the cloud.\r\n             More Information about the realtime API: https://www.smart-me.com/Description/api/realtimeapi.aspx',
      tags: ['RegisterForRealtimeApi'],
    }),
    validator('json', RegisterRealtimeApiDataSchema),
    validator('form', RegisterRealtimeApiDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/RegisterForRealtimeApi/:id',
    describeRoute({
      deprecated: false,
      description: 'Deletes a realtime API registration.',
      operationId: 'RegisterForRealtimeApi_Delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Deletes a realtime API registration.',
      tags: ['RegisterForRealtimeApi'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SmartMeDeviceConfiguration',
    describeRoute({
      deprecated: false,
      operationId: 'SmartMeDeviceConfiguration_Post',
      responses: { '204': { description: 'No Content' } },
      summary: 'Sets the configuration of a smart-me device. The device needs to be online.',
      tags: ['SmartMeDeviceConfiguration'],
    }),
    validator('json', SmartMeDeviceConfigurationContainerSchema),
    validator(
      'form',
      type({
        'DeviceEncryptionKey?': type('string').describe(
          'The encryption key used to decrypt messages received from an external meter (used only for the smart-me modules)',
        ),
        'DevicePinCode?': type('string').describe(
          'PIN code to enter on a external meter (e.g. for the FNN meters)',
        ),
        'DnsUpdateState?': type(
          "'NoUpdate' | 'DnsUpdatePublicIp' | 'DnsUpdateInternalIp'",
        ).describe(
          'Configuration of the dynamic DNS service. More information: http://wiki.smart-me.com/index.php/Dynamisches_DNS',
        ),
        'EnableModbusTcp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enables or disables Modbus TCP (if the meter supports it).'),
        'Id?': type('string').describe('The ID of the device'),
        'InputConfiguration?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Name?': type('string').describe('The Name of the Input'),
                'Number?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The number of the Input. (1 for Input 1)'),
                'OffText?': type('string').describe('The visualization text for an OFF action'),
                'OnText?': type('string').describe('The visualization text for an ON action'),
                'Type?': type("'TariffInput' | 'DigitalInput'").describe('The Type of the output'),
              }).describe('Configuration for the input of a meter (digital inputs)'),
            ).array(),
          )
          .describe('The configuration for the intput outputs'),
        'OutputConfiguration?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'DigitalOutputNoConnectionAction?': type(
                  "'Nothing' | 'TurnOff' | 'TurnOn' | 'SetPwmValue'",
                ).describe('The Action when the device has lost the connection'),
                'Name?': type('string').describe('The Name of the Output'),
                'Number?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The number of the Output. (1 for Output 1, 2 for Output 2)'),
                'S0PulseValue?': type("'PulseValue1000Kwh' | 'PulseValue10000Kwh'").describe(
                  'The S0 Pulse Value',
                ),
                'Type?': type(
                  "'ImpulseOutputActiveEnergy' | 'ImpulseOutputActiveEnergyImport' | 'ImpulseOutputActiveEnergyExport' | 'ImpulseOutputReactiveEnergy' | 'DigitalOutput' | 'AnalogPwmSignalOutput' | 'Disabled'",
                ).describe('The Type of the output'),
              }).describe('Configuration for the outputs of a meter (analog/digital outputs)'),
            ).array(),
          )
          .describe('The configuration for the external outputs'),
        'ShowReactiveEnergy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Shows the reactive energy values (if the meter supports it).'),
        'SwitchConfiguration?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'CanSwitchOff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Flag if the switch can be turned off or is always on.'),
                'Number?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('The number of the phase. (e.g. 1 for Phase L1)'),
              }).describe('The configuration for a phase switch'),
            ).array(),
          )
          .describe('The configuration for the phase switches'),
        'UploadInterval?': type(
          "'UploadInterval_1s' | 'UploadInterval_5s' | 'UploadInterval_10s' | 'UploadInterval_30s' | 'UploadInterval_60s' | 'UploadInterval_5min' | 'UploadInterval_15min' | 'UploadInterval_30min' | 'UploadInterval_60min' | 'UploadInterval_6h' | 'UploadInterval_12h' | 'UploadInterval_24h'",
        ).describe(
          'Number of seconds the device will upload the data. For smaller values maybe a professional license is needed.',
        ),
      }).describe('API Container class for the meter configuration'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SmartMeDeviceConfiguration/:id',
    describeRoute({
      deprecated: false,
      operationId: 'SmartMeDeviceConfiguration_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SmartMeDeviceConfigurationContainerSchema) },
            'application/xml': { schema: resolver(SmartMeDeviceConfigurationContainerSchema) },
            'text/json': { schema: resolver(SmartMeDeviceConfigurationContainerSchema) },
            'text/xml': { schema: resolver(SmartMeDeviceConfigurationContainerSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the configuration of a smart-me device.',
      tags: ['SmartMeDeviceConfiguration'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SubUser',
    describeRoute({
      deprecated: false,
      operationId: 'SubUser_Post',
      responses: { '204': { description: 'No Content' } },
      summary:
        'Creates or updates a subuser.\r\n            To create a new user set no ID (empty)',
      tags: ['SubUser'],
    }),
    validator('json', SubUserDataSchema),
    validator('form', SubUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SubUser/:id',
    describeRoute({
      deprecated: false,
      operationId: 'SubUser_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SubUserDataSchema) },
            'application/xml': { schema: resolver(SubUserDataSchema) },
            'text/json': { schema: resolver(SubUserDataSchema) },
            'text/xml': { schema: resolver(SubUserDataSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a sub user. The user must be assigend to the user that makes this call.',
      tags: ['SubUser'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/SubUser/:id',
    describeRoute({
      deprecated: false,
      operationId: 'SubUser_Delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a subuser',
      tags: ['SubUser'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/User',
    describeRoute({
      deprecated: false,
      description: 'Gets the informations for the user.',
      operationId: 'User_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserSchema) },
            'application/xml': { schema: resolver(UserSchema) },
            'text/json': { schema: resolver(UserSchema) },
            'text/xml': { schema: resolver(UserSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the informations for the user.',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/User',
    describeRoute({
      deprecated: false,
      operationId: 'User_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Triggers user account deletion.',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Values/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Values_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ValuesDataSchema) },
            'text/json': { schema: resolver(ValuesDataSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all (last) values of a device',
      tags: ['Values'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ValuesInPast/:id',
    describeRoute({
      deprecated: false,
      description:
        'Gets the Values for a device at a given Date. The first Value found before the given Date is returned.',
      operationId: 'ValuesInPast_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ValuesDataSchema) },
            'text/json': { schema: resolver(ValuesDataSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets all (last) values of a device\r\n            The first Value found before the given Date is returned.',
      tags: ['ValuesInPast'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ValuesInPastMultiple/:id',
    describeRoute({
      deprecated: false,
      operationId: 'ValuesInPastMultiple_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(ValuesDataSchema).array()) },
            'application/xml': { schema: resolver(type(ValuesDataSchema).array()) },
            'text/json': { schema: resolver(type(ValuesDataSchema).array()) },
            'text/xml': { schema: resolver(type(ValuesDataSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets multiple values of a device. This call needs a smart-me professional licence.',
      tags: ['ValuesInPastMultiple'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        interval: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualBillingMeterActive',
    describeRoute({
      deprecated: false,
      description: 'Beta: Gets all active virtual meters.',
      operationId: 'VirtualBillingMeterActive_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(DeviceSchema).array()) },
            'application/xml': { schema: resolver(type(DeviceSchema).array()) },
            'text/json': { schema: resolver(type(DeviceSchema).array()) },
            'text/xml': { schema: resolver(type(DeviceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Beta: Gets all active virtual meters',
      tags: ['VirtualBillingMeterActive'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/VirtualBillingMeterActive',
    describeRoute({
      deprecated: false,
      description:
        'Beta: Virtual Meter API: Activates a Meter and add the Consumption to a Virtual Meter assosiated with the User.',
      operationId: 'VirtualBillingMeterActive_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeviceSchema) },
            'application/xml': { schema: resolver(DeviceSchema) },
            'text/json': { schema: resolver(DeviceSchema) },
            'text/xml': { schema: resolver(DeviceSchema) },
          },
          description: 'OK',
        },
        '400': { description: 'BadRequest' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      summary:
        'Beta: Virtual Meter API: Activates a Meter and add the Consumption to a Virtual Meter assosiated with the User.',
      tags: ['VirtualBillingMeterActive'],
    }),
    validator('json', VMeterToActivateSchema),
    validator('form', VMeterToActivateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/VirtualBillingMeterDeactivate',
    describeRoute({
      deprecated: false,
      description: 'Beta: Virtual Meter API: Deactivates a Virtual Meter.',
      operationId: 'VirtualBillingMeterDeactivate_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
        '400': { description: 'BadRequest' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      summary: 'Beta: Virtual Meter API: Deactivates a Virtual Meter.',
      tags: ['VirtualBillingMeterDeactivate'],
    }),
    validator('json', VMeterToDeactivateSchema),
    validator('form', VMeterToDeactivateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualBillingMeters',
    describeRoute({
      deprecated: false,
      description: 'Beta: Gets all Meters available to activate as a Virtual Meter.',
      operationId: 'VirtualBillingMeters_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(DeviceSchema).array()) },
            'application/xml': { schema: resolver(type(DeviceSchema).array()) },
            'text/json': { schema: resolver(type(DeviceSchema).array()) },
            'text/xml': { schema: resolver(type(DeviceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Beta: Gets all Meters available to activate as a Virtual Meter.',
      tags: ['VirtualBillingMeters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualMeterCalculateFormula',
    describeRoute({
      deprecated: false,
      description:
        'Calculates a virtual meter from a formula.\r\n            \r\n            A meter is coded as ID("METERID")\r\n            Ariphmetical operators:\r\n             ()  parentheses;  \r\n             +   plus (a + b); \r\n             -  minus (a - b); \r\n             *  multiplycation symbol (a * b); \r\n             /  divide symbol (a / b); \r\n            Example: (ID("63ac09cb-4e5f-4f3e-bd27-ad8c30bdfc0c") + ID("0209555e-9dc4-4e84-a166-a864488b4b12")) * 2',
      operationId: 'VirtualMeterCalculateFormula_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeviceSchema) },
            'application/xml': { schema: resolver(DeviceSchema) },
            'text/json': { schema: resolver(DeviceSchema) },
            'text/xml': { schema: resolver(DeviceSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Calculates a virtual meter from a formula. \r\n            A meter is coded as ID("METERID")',
      tags: ['VirtualMeterCalculateFormula'],
    }),
    validator('query', type({ formula: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariff',
    describeRoute({
      deprecated: false,
      description: 'Gets all Virtual Tariffs of a user',
      operationId: 'VirtualTariff_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(VirtualTariffsOfFolderSchema).array()) },
            'application/xml': { schema: resolver(type(VirtualTariffsOfFolderSchema).array()) },
            'text/json': { schema: resolver(type(VirtualTariffsOfFolderSchema).array()) },
            'text/xml': { schema: resolver(type(VirtualTariffsOfFolderSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Virtual Tariffs of a user',
      tags: ['VirtualTariff'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariff/:id',
    describeRoute({
      deprecated: false,
      description: 'Gets all virtual tariffs of a folder',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VirtualTariffsOfFolderSchema) },
            'text/json': { schema: resolver(VirtualTariffsOfFolderSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all virtual tariffs of a folder',
      tags: ['VirtualTariff'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffConsumption',
    describeRoute({
      deprecated: false,
      description: 'Gets the consumption of a folder with a virtuall tariffs.',
      operationId: 'VirtualTariffConsumption_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(VirtualTariffConsumptionDataSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(VirtualTariffConsumptionDataSchema).array()),
            },
            'text/json': { schema: resolver(type(VirtualTariffConsumptionDataSchema).array()) },
            'text/xml': { schema: resolver(type(VirtualTariffConsumptionDataSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the consumption of a folder with a virtuall tariffs.',
      tags: ['VirtualTariffConsumption'],
    }),
    validator(
      'query',
      type({
        folderId: 'string',
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsForProperty/:id',
    describeRoute({
      deprecated: false,
      description: 'Gets all Virtual Tariffs for a property (folder)',
      operationId: 'VirtualTariffsForProperty_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(VirtualTariffsOfFolderSchema).array()) },
            'application/xml': { schema: resolver(type(VirtualTariffsOfFolderSchema).array()) },
            'text/json': { schema: resolver(type(VirtualTariffsOfFolderSchema).array()) },
            'text/xml': { schema: resolver(type(VirtualTariffsOfFolderSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all Virtual Tariffs for a property (folder)',
      tags: ['VirtualTariffsForProperty'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsStatusForProperty/:id',
    describeRoute({
      deprecated: false,
      operationId: 'VirtualTariffsStatusForProperty_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the calculation status for a virtual tariff property',
      tags: ['VirtualTariffsStatusForProperty'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/assign',
    describeRoute({
      deprecated: false,
      operationId: 'FolderAssign_Post',
      responses: { '204': { description: 'No Content' } },
      summary:
        'Assign a folder (source) or meter to another folder (target). Can be used to create a folder structure.',
      tags: ['FolderAssign'],
    }),
    validator('query', type({ source: 'string', target: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/settings/:id',
    describeRoute({
      deprecated: false,
      operationId: 'FolderSettings_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FolderSettingsSchema) },
            'application/xml': { schema: resolver(FolderSettingsSchema) },
            'text/json': { schema: resolver(FolderSettingsSchema) },
            'text/xml': { schema: resolver(FolderSettingsSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the settings of a folder or meter',
      tags: ['FolderSettings'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/settings/:id',
    describeRoute({
      deprecated: false,
      operationId: 'FolderSettings_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FolderMenuItemSchema) },
            'application/xml': { schema: resolver(FolderMenuItemSchema) },
            'text/json': { schema: resolver(FolderMenuItemSchema) },
            'text/xml': { schema: resolver(FolderMenuItemSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Add or edit a folder or a meter. To add a new folder use and empty ID',
      tags: ['FolderSettings'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', FolderSettingsSchema),
    validator(
      'form',
      type({
        'Description?': type('string').describe('The Description of the folder or meter'),
        'Enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Flag if the meter is enabled (folder not supported yet)'),
        'FolderType?': type
          .enumerated(
            'Folder',
            'Location',
            'Factory',
            'House',
            'Office',
            'Machine',
            'VirtualMeter',
            'ElecticityFolder',
            'WaterFolder',
            'HeatFolder',
            'GasFolder',
            'TemperatureFolder',
            'Sun',
            'Light',
            'Ice',
            'Sofa',
            'Food',
            'Coffee',
            'Car',
            'ChargingStation',
            'Meter',
            'User',
            'Trash',
            'GridPhotovoltaicPowerSystem',
          )
          .describe('The Type of the folder'),
        'Name?': type('string').describe('The Name of the folder or meter'),
        'ParentFolderId?': type('string').describe('The parent folder ID of this item'),
        'SerialNumber?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The serial number (meter only)'),
        'UseableForVirtualBillingMeters?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Flag if the meter is usable for virtual billing meters (e.g. washroom)'),
        'ValueCorrection?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The value correction on this meter'),
        'ValueCorrectionParentFolder?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The value correction on all parent folders. but not on the meter itself'),
        'VisualizationName?': type('string').describe(
          'The name of the visualization of the folder',
        ),
      }).describe('Container for the folder settings'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/folder/settings/:id',
    describeRoute({
      deprecated: false,
      operationId: 'FolderSettings_Delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Deletes a folder',
      tags: ['FolderSettings'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/user/assign',
    describeRoute({
      deprecated: false,
      operationId: 'UserToFolderAssign_Post',
      responses: { '204': { description: 'No Content' } },
      summary: 'Assign a user to a folder',
      tags: ['UserToFolderAssign'],
    }),
    validator('query', type({ source: 'string', target: 'string', oldFolder: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/folder/user/assign',
    describeRoute({
      deprecated: false,
      operationId: 'UserToFolderAssign_Delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Deletes a user to folder assignement',
      tags: ['UserToFolderAssign'],
    }),
    validator('query', type({ source: 'string', target: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oauth/authorize',
    describeRoute({
      deprecated: false,
      operationId: 'OAuth_Authorize',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      tags: ['OAuth'],
    }),
    validator(
      'query',
      type({
        client_id: 'string',
        redirect_uri: 'string',
        state: 'string',
        'scope?': 'string',
        'client_secret?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oauth/authorize',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      tags: ['OAuth'],
    }),
    validator(
      'query',
      type({
        client_id: 'string',
        redirect_uri: 'string',
        state: 'string',
        'scope?': 'string',
        'client_secret?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico',
    describeRoute({
      deprecated: false,
      operationId: 'Pico_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(DeviceSchema).array()) },
            'application/xml': { schema: resolver(type(DeviceSchema).array()) },
            'text/json': { schema: resolver(type(DeviceSchema).array()) },
            'text/xml': { schema: resolver(type(DeviceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all pico charging stations for this user',
      tags: ['Pico'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/charging/:id',
    describeRoute({
      deprecated: false,
      operationId: 'PicoCharging_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PicoChargingDataSchema) },
            'text/json': { schema: resolver(PicoChargingDataSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the active charging data of a pico station',
      tags: ['PicoCharging'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/history/:id',
    describeRoute({
      deprecated: false,
      operationId: 'PicoChargingHistory_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PicoChargingHistoryDataSchema).array()) },
            'application/xml': { schema: resolver(type(PicoChargingHistoryDataSchema).array()) },
            'text/json': { schema: resolver(type(PicoChargingHistoryDataSchema).array()) },
            'text/xml': { schema: resolver(type(PicoChargingHistoryDataSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the last charging history for a pico station',
      tags: ['PicoChargingHistory'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/loadmanagementgroup',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(PicoLoadmanagementGroupDtoSchema).array()),
            },
            'application/xml': { schema: resolver(type(PicoLoadmanagementGroupDtoSchema).array()) },
            'text/json': { schema: resolver(type(PicoLoadmanagementGroupDtoSchema).array()) },
            'text/xml': { schema: resolver(type(PicoLoadmanagementGroupDtoSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary:
        'GET: api/pico/loadmanagementgroup\r\n            \r\n            Returns all available load management groups',
      tags: ['PicoLoadmanagementGroup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pico/loadmanagementgroup/current/:serial',
    describeRoute({
      deprecated: false,
      operationId: 'PicoLoadmanagementSetDynamicCurrent_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Sets the dynamic current of a load management group or a single station.',
      tags: ['PicoLoadmanagementSetDynamicCurrent'],
    }),
    validator(
      'param',
      type({
        serial: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        current: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/loadmanagementgroup/:id',
    describeRoute({
      deprecated: false,
      operationId: 'PicoLoadmanagementGroup_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PicoLoadmanagementGroupDtoSchema) },
            'application/xml': { schema: resolver(PicoLoadmanagementGroupDtoSchema) },
            'text/json': { schema: resolver(PicoLoadmanagementGroupDtoSchema) },
            'text/xml': { schema: resolver(PicoLoadmanagementGroupDtoSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        "GET: api/pico/loadmanagementgroup\r\n            \r\n            Returns a pico load management group by it's id",
      tags: ['PicoLoadmanagementGroup'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/settings/:id',
    describeRoute({
      deprecated: false,
      operationId: 'PicoSettings_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PicoSettingsDtoSchema) },
            'application/xml': { schema: resolver(PicoSettingsDtoSchema) },
            'text/json': { schema: resolver(PicoSettingsDtoSchema) },
            'text/xml': { schema: resolver(PicoSettingsDtoSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'GET: api/pico/settings\r\n            \r\n            Returns the settings of a pico charging station.',
      tags: ['PicoSettings'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pico/tryenablecablelock/:id',
    describeRoute({
      deprecated: false,
      operationId: 'PicoEnableFixCableLock_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Try to fix lock the cable of a pico. The pico must be online and a cable (without car) needs to be connected. Otherwise this will fail.',
      tags: ['PicoEnableFixCableLock'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
