import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z
        .object({
          CardId: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The ID of the Card' })
            .exactOptional(),
          UserId: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                'The ID of the User. The credentials provided must have permission to edit the user.\r\n            If no ID is provided, the user in the credentials is taken.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Container Class for the Put action of an Access Token' }),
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
      z
        .object({
          Actions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    ObisCode: z
                      .string()
                      .meta({ description: 'The ObisCode (ID) of the Action' })
                      .exactOptional(),
                    Value: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ description: 'The Value to Post' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Container class for an action item' }),
              ),
            )
            .meta({ description: 'List with all Actions for this device' })
            .exactOptional(),
          DeviceID: z.string().meta({ description: 'The ID of the Device' }).exactOptional(),
        })
        .meta({ description: 'Container Class for an action to post' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Actions/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/AdditionalDeviceInformation/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/CustomDevice', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/CustomDevice',
    sValidator('json', CustomDeviceToPostSchema),
    sValidator(
      'form',
      z
        .object({
          Id: z.string().meta({ description: 'The ID of the device' }).exactOptional(),
          Name: z.string().meta({ description: 'The Name of the Device' }).exactOptional(),
          Serial: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The Serial number' })
            .exactOptional(),
          ValueDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The Date of the Value (in UTC). If this is null the Server Time is used.',
            })
            .exactOptional(),
          Values: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    Name: z
                      .string()
                      .meta({ description: 'The Name of the Value.' })
                      .exactOptional(),
                    Value: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ description: 'The Value' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Container Class for the Custom Device Values' }),
              ),
            )
            .meta({ description: 'The Values of the custom Device' })
            .exactOptional(),
        })
        .meta({ description: 'Container Class for the Web API' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/CustomDevice/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/DeviceBySerial',
    sValidator('query', z.object({ serial: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Devices', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Devices',
    sValidator('json', DeviceToPostSchema),
    sValidator(
      'form',
      z
        .object({
          ActivePower: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Active Power or current flow rate. In kW or m3/h' })
            .exactOptional(),
          CounterReading: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading (Total Energy used) in kWh or m3.' })
            .exactOptional(),
          CounterReadingExport: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading only export' })
            .exactOptional(),
          CounterReadingExportT1: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading only export (Tariff 1)' })
            .exactOptional(),
          CounterReadingExportT2: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading only export (Tariff 2)' })
            .exactOptional(),
          CounterReadingT1: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading Tariff 1 in kWh or m3.' })
            .exactOptional(),
          CounterReadingT2: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Meter Counter Reading Tariff 2 in kWh or m3.' })
            .exactOptional(),
          Current: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Current (in A)' })
            .exactOptional(),
          CurrentL1: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Current Phase L1 (in A)' })
            .exactOptional(),
          CurrentL2: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Current Phase L2 (in A)' })
            .exactOptional(),
          CurrentL3: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Current Phase L3 (in A)' })
            .exactOptional(),
          DeviceEnergyType: z
            .enum([
              'MeterTypeUnknown',
              'MeterTypeElectricity',
              'MeterTypeWater',
              'MeterTypeGas',
              'MeterTypeHeat',
              'MeterTypeHCA',
              'MeterTypeAllMeters',
              'MeterTypeTemperature',
              'MeterTypeMBusGateway',
              'MeterTypeRS485Gateway',
              'MeterTypeCustomDevice',
              'MeterTypeCompressedAir',
              'MeterTypeSolarLog',
              'MeterTypeVirtualMeter',
              'MeterTypeWMBusGateway',
            ])
            .meta({ description: 'The Energy Type of this device' })
            .exactOptional(),
          DigitalInput1: z
            .stringbool()
            .meta({ description: 'The digital input number 1' })
            .exactOptional(),
          Id: z.string().meta({ description: 'The ID of the device' }).exactOptional(),
          MeterSubType: z
            .enum([
              'MeterSubTypeUnknown',
              'MeterSubTypeCold',
              'MeterSubTypeHeat',
              'MeterSubTypeChargingStation',
              'MeterSubTypeElectricity',
              'MeterSubTypeWater',
              'MeterSubTypeGas',
              'MeterSubTypeElectricityHeat',
              'MeterSubTypeTemperature',
              'MeterSubTypeVirtualBattery',
            ])
            .meta({ description: 'The Sub Type of this Meter.' })
            .exactOptional(),
          Name: z.string().meta({ description: 'The Name of the Device' }).exactOptional(),
          PowerFactor: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Power Factor (cos phi). Range: 0 - 1' })
            .exactOptional(),
          PowerFactorL1: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1' })
            .exactOptional(),
          PowerFactorL2: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1' })
            .exactOptional(),
          PowerFactorL3: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1' })
            .exactOptional(),
          Serial: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The Serial number' })
            .exactOptional(),
          Temperature: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Temperature (in degree celsius)' })
            .exactOptional(),
          ValueDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The Date of the Value (in UTC). If this is null the Server Time is used.',
            })
            .exactOptional(),
          Voltage: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Voltage (in V)' })
            .exactOptional(),
          VoltageL1: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Voltage Phase L1 (in V)' })
            .exactOptional(),
          VoltageL2: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Voltage Phase L2 (in V)' })
            .exactOptional(),
          VoltageL3: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The Voltage Phase L3 (in V)' })
            .exactOptional(),
        })
        .meta({ description: 'Container Class for the Web API' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Devices/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/Devices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        switchState: z.stringbool(),
        switchNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DevicesByEnergy',
    sValidator(
      'query',
      z.object({
        meterEnergyType: z.enum([
          'MeterTypeUnknown',
          'MeterTypeElectricity',
          'MeterTypeWater',
          'MeterTypeGas',
          'MeterTypeHeat',
          'MeterTypeHCA',
          'MeterTypeAllMeters',
          'MeterTypeTemperature',
          'MeterTypeMBusGateway',
          'MeterTypeRS485Gateway',
          'MeterTypeCustomDevice',
          'MeterTypeCompressedAir',
          'MeterTypeSolarLog',
          'MeterTypeVirtualMeter',
          'MeterTypeWMBusGateway',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DevicesBySubType',
    sValidator(
      'query',
      z.object({
        meterSubType: z.enum([
          'MeterSubTypeUnknown',
          'MeterSubTypeCold',
          'MeterSubTypeHeat',
          'MeterSubTypeChargingStation',
          'MeterSubTypeElectricity',
          'MeterSubTypeWater',
          'MeterSubTypeGas',
          'MeterSubTypeElectricityHeat',
          'MeterSubTypeTemperature',
          'MeterSubTypeVirtualBattery',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/FastSendDeviceValues/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Folder/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/FolderMenu',
    sValidator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/FolderMenu',
    sValidator('json', FolderMenuConfigurationSchema),
    sValidator(
      'form',
      z
        .object({
          BrowserTimeZoneName: z
            .string()
            .meta({ description: 'The time zone name taken from the browser' })
            .exactOptional(),
          BrowserUtcTime: z
            .string()
            .meta({ description: 'The UTC time taken from the browser' })
            .exactOptional(),
          Items: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    AutoExportSettings: AutoExportSettingsSchema.exactOptional(),
                    Children: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(FolderMenuItemSchema),
                      )
                      .meta({ description: 'Children folder menu items (sub folder menu items)' })
                      .exactOptional(),
                    Description: z
                      .string()
                      .meta({ description: 'The Description of the folder' })
                      .exactOptional(),
                    FolderType: z
                      .enum([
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
                      ])
                      .meta({ description: 'The folder type of the item' })
                      .exactOptional(),
                    Icon: z
                      .string()
                      .meta({ description: 'The path to the Icon of this folder' })
                      .exactOptional(),
                    Id: z
                      .string()
                      .meta({ description: 'The id of the folder menu item' })
                      .exactOptional(),
                    MeterSerialNumber: z
                      .string()
                      .meta({
                        description:
                          'The serial number if the folder menu item is a meter. \r\n            Serial number is handled as a string, as javascript on client side cannot handle long integers properly.',
                      })
                      .exactOptional(),
                    Name: z.string().meta({ description: 'The Name of the item' }).exactOptional(),
                    UserId: z
                      .string()
                      .meta({
                        description: 'The ID of the user of this folder (only for foldertype user)',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A folder menu item' }),
              ),
            )
            .exactOptional(),
        })
        .meta({
          description: "Container Class for the Web API representing a folder menu and it's items",
        }),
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
  .get(
    '/api/MeterFolderInformation/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/MeterValues/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ date: z.iso.datetime({ offset: true }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/RegisterForRealtimeApi', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/RegisterForRealtimeApi',
    sValidator('json', RegisterRealtimeApiDataSchema),
    sValidator('form', RegisterRealtimeApiDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/RegisterForRealtimeApi/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SmartMeDeviceConfiguration',
    sValidator('json', SmartMeDeviceConfigurationContainerSchema),
    sValidator(
      'form',
      z
        .object({
          DeviceEncryptionKey: z
            .string()
            .meta({
              description:
                'The encryption key used to decrypt messages received from an external meter (used only for the smart-me modules)',
            })
            .exactOptional(),
          DevicePinCode: z
            .string()
            .meta({
              description: 'PIN code to enter on a external meter (e.g. for the FNN meters)',
            })
            .exactOptional(),
          DnsUpdateState: z
            .enum(['NoUpdate', 'DnsUpdatePublicIp', 'DnsUpdateInternalIp'])
            .meta({
              description:
                'Configuration of the dynamic DNS service. More information: http://wiki.smart-me.com/index.php/Dynamisches_DNS',
            })
            .exactOptional(),
          EnableModbusTcp: z
            .stringbool()
            .meta({ description: 'Enables or disables Modbus TCP (if the meter supports it).' })
            .exactOptional(),
          Id: z.string().meta({ description: 'The ID of the device' }).exactOptional(),
          InputConfiguration: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    Name: z.string().meta({ description: 'The Name of the Input' }).exactOptional(),
                    Number: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The number of the Input. (1 for Input 1)' })
                      .exactOptional(),
                    OffText: z
                      .string()
                      .meta({ description: 'The visualization text for an OFF action' })
                      .exactOptional(),
                    OnText: z
                      .string()
                      .meta({ description: 'The visualization text for an ON action' })
                      .exactOptional(),
                    Type: z
                      .enum(['TariffInput', 'DigitalInput'])
                      .meta({ description: 'The Type of the output' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Configuration for the input of a meter (digital inputs)' }),
              ),
            )
            .meta({ description: 'The configuration for the intput outputs' })
            .exactOptional(),
          OutputConfiguration: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    DigitalOutputNoConnectionAction: z
                      .enum(['Nothing', 'TurnOff', 'TurnOn', 'SetPwmValue'])
                      .meta({ description: 'The Action when the device has lost the connection' })
                      .exactOptional(),
                    Name: z
                      .string()
                      .meta({ description: 'The Name of the Output' })
                      .exactOptional(),
                    Number: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description: 'The number of the Output. (1 for Output 1, 2 for Output 2)',
                      })
                      .exactOptional(),
                    S0PulseValue: z
                      .enum(['PulseValue1000Kwh', 'PulseValue10000Kwh'])
                      .meta({ description: 'The S0 Pulse Value' })
                      .exactOptional(),
                    Type: z
                      .enum([
                        'ImpulseOutputActiveEnergy',
                        'ImpulseOutputActiveEnergyImport',
                        'ImpulseOutputActiveEnergyExport',
                        'ImpulseOutputReactiveEnergy',
                        'DigitalOutput',
                        'AnalogPwmSignalOutput',
                        'Disabled',
                      ])
                      .meta({ description: 'The Type of the output' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Configuration for the outputs of a meter (analog/digital outputs)',
                  }),
              ),
            )
            .meta({ description: 'The configuration for the external outputs' })
            .exactOptional(),
          ShowReactiveEnergy: z
            .stringbool()
            .meta({ description: 'Shows the reactive energy values (if the meter supports it).' })
            .exactOptional(),
          SwitchConfiguration: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    CanSwitchOff: z
                      .stringbool()
                      .meta({
                        description: 'Flag if the switch can be turned off or is always on.',
                      })
                      .exactOptional(),
                    Number: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({ description: 'The number of the phase. (e.g. 1 for Phase L1)' })
                      .exactOptional(),
                  })
                  .meta({ description: 'The configuration for a phase switch' }),
              ),
            )
            .meta({ description: 'The configuration for the phase switches' })
            .exactOptional(),
          UploadInterval: z
            .enum([
              'UploadInterval_1s',
              'UploadInterval_5s',
              'UploadInterval_10s',
              'UploadInterval_30s',
              'UploadInterval_60s',
              'UploadInterval_5min',
              'UploadInterval_15min',
              'UploadInterval_30min',
              'UploadInterval_60min',
              'UploadInterval_6h',
              'UploadInterval_12h',
              'UploadInterval_24h',
            ])
            .meta({
              description:
                'Number of seconds the device will upload the data. For smaller values maybe a professional license is needed.',
            })
            .exactOptional(),
        })
        .meta({ description: 'API Container class for the meter configuration' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SmartMeDeviceConfiguration/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SubUser',
    sValidator('json', SubUserDataSchema),
    sValidator('form', SubUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/SubUser/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/SubUser/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/User', (c) => { throw new Error('Not implemented') })
  .delete('/api/User', (c) => { throw new Error('Not implemented') })
  .get('/api/Values/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ValuesInPast/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ date: z.iso.datetime({ offset: true }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ValuesInPastMultiple/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
        interval: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    sValidator('query', z.object({ formula: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/VirtualTariff', (c) => { throw new Error('Not implemented') })
  .get('/api/VirtualTariff/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/VirtualTariffConsumption',
    sValidator(
      'query',
      z.object({
        folderId: z.string(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsForProperty/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsStatusForProperty/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/assign',
    sValidator('query', z.object({ source: z.string(), target: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/settings/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/folder/settings/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', FolderSettingsSchema),
    sValidator(
      'form',
      z
        .object({
          Description: z
            .string()
            .meta({ description: 'The Description of the folder or meter' })
            .exactOptional(),
          Enable: z
            .stringbool()
            .meta({ description: 'Flag if the meter is enabled (folder not supported yet)' })
            .exactOptional(),
          FolderType: z
            .enum([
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
            ])
            .meta({ description: 'The Type of the folder' })
            .exactOptional(),
          Name: z.string().meta({ description: 'The Name of the folder or meter' }).exactOptional(),
          ParentFolderId: z
            .string()
            .meta({ description: 'The parent folder ID of this item' })
            .exactOptional(),
          SerialNumber: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The serial number (meter only)' })
            .exactOptional(),
          UseableForVirtualBillingMeters: z
            .stringbool()
            .meta({
              description: 'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
            })
            .exactOptional(),
          ValueCorrection: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'The value correction on this meter' })
            .exactOptional(),
          ValueCorrectionParentFolder: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({
              description:
                'The value correction on all parent folders. but not on the meter itself',
            })
            .exactOptional(),
          VisualizationName: z
            .string()
            .meta({ description: 'The name of the visualization of the folder' })
            .exactOptional(),
        })
        .meta({ description: 'Container for the folder settings' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/folder/settings/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/folder/user/assign',
    sValidator(
      'query',
      z.object({ source: z.string(), target: z.string(), oldFolder: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/folder/user/assign',
    sValidator('query', z.object({ source: z.string(), target: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oauth/authorize',
    sValidator(
      'query',
      z.object({
        client_id: z.string(),
        redirect_uri: z.string(),
        state: z.string(),
        scope: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oauth/authorize',
    sValidator(
      'query',
      z.object({
        client_id: z.string(),
        redirect_uri: z.string(),
        state: z.string(),
        scope: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pico', (c) => { throw new Error('Not implemented') })
  .get('/api/pico/charging/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/pico/history/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/pico/loadmanagementgroup', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pico/loadmanagementgroup/current/:serial',
    sValidator('param', z.object({ serial: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        current: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/loadmanagementgroup/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pico/settings/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pico/tryenablecablelock/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
