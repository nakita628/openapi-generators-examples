import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AccessTokenToPutSchema,
  ActionToPostSchema,
  AutoExportSettingsSchema,
  CustomDeviceToPostSchema,
  DeviceToPostSchema,
  FolderMenuConfigurationSchema,
  FolderMenuItemSchema,
  FolderSettingsSchema,
  MBusDataSchema,
  MeterFolderInformationToPostSchema,
  RegisterRealtimeApiDataSchema,
  SmartMeDeviceConfigurationContainerSchema,
  SubUserDataSchema,
  VMeterToActivateSchema,
  VMeterToDeactivateSchema,
} from '../components'

export const apiHandler = new Hono()
  .put(
    '/api/AccessToken',
    sValidator('json', AccessTokenToPutSchema),
    sValidator(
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
  .get('/api/Account/login', (c) => { throw new Error('Not implemented') })
  .post('/api/Account/login', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Actions',
    sValidator('json', ActionToPostSchema),
    sValidator(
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
  .get('/api/Actions/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/AdditionalDeviceInformation/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/CustomDevice', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/CustomDevice',
    sValidator('json', CustomDeviceToPostSchema),
    sValidator(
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
  .get('/api/CustomDevice/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/DeviceBySerial',
    sValidator(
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
  .get('/api/Devices', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Devices',
    sValidator('json', DeviceToPostSchema),
    sValidator(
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
  .get('/api/Devices/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/Devices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      type({
        meterSubType:
          "'MeterSubTypeUnknown' | 'MeterSubTypeCold' | 'MeterSubTypeHeat' | 'MeterSubTypeChargingStation' | 'MeterSubTypeElectricity' | 'MeterSubTypeWater' | 'MeterSubTypeGas' | 'MeterSubTypeElectricityHeat' | 'MeterSubTypeTemperature' | 'MeterSubTypeVirtualBattery'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/FastSendDeviceValues/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/Folder/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/FolderMenu', sValidator('query', type({ 'filter?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/FolderMenu',
    sValidator('json', FolderMenuConfigurationSchema),
    sValidator(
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
  .get('/api/Health', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/MBus',
    sValidator('json', MBusDataSchema),
    sValidator('form', MBusDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/MeterFolderInformation',
    sValidator('json', MeterFolderInformationToPostSchema),
    sValidator('form', MeterFolderInformationToPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/MeterFolderInformation/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/MeterValues/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/RegisterForRealtimeApi', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/RegisterForRealtimeApi',
    sValidator('json', RegisterRealtimeApiDataSchema),
    sValidator('form', RegisterRealtimeApiDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/RegisterForRealtimeApi/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/SmartMeDeviceConfiguration',
    sValidator('json', SmartMeDeviceConfigurationContainerSchema),
    sValidator(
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
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SubUser',
    sValidator('json', SubUserDataSchema),
    sValidator('form', SubUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/SubUser/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/SubUser/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/User', (c) => { throw new Error('Not implemented') })
  .delete('/api/User', (c) => { throw new Error('Not implemented') })
  .get('/api/Values/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ValuesInPast/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
  .get('/api/VirtualBillingMeterActive', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/VirtualBillingMeterActive',
    sValidator('json', VMeterToActivateSchema),
    sValidator('form', VMeterToActivateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/VirtualBillingMeterDeactivate',
    sValidator('json', VMeterToDeactivateSchema),
    sValidator('form', VMeterToDeactivateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/VirtualBillingMeters', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/VirtualMeterCalculateFormula',
    sValidator('query', type({ formula: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/VirtualTariff', (c) => { throw new Error('Not implemented') })
  .get('/api/VirtualTariff/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/VirtualTariffConsumption',
    sValidator(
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
  .get('/api/VirtualTariffsForProperty/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/VirtualTariffsStatusForProperty/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/assign',
    sValidator('query', type({ source: 'string', target: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/settings/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/folder/settings/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', FolderSettingsSchema),
    sValidator(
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
  .delete('/api/folder/settings/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/folder/user/assign',
    sValidator('query', type({ source: 'string', target: 'string', oldFolder: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/folder/user/assign',
    sValidator('query', type({ source: 'string', target: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oauth/authorize',
    sValidator(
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
    sValidator(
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
  .get('/api/pico', (c) => { throw new Error('Not implemented') })
  .get('/api/pico/charging/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/pico/history/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/pico/loadmanagementgroup', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pico/loadmanagementgroup/current/:serial',
    sValidator(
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
    sValidator(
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
  .get('/api/pico/loadmanagementgroup/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/pico/settings/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/pico/tryenablecablelock/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
