import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.pipe(
        v.partial(
          v.object({
            CardId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The ID of the Card'),
            ),
            UserId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'The ID of the User. The credentials provided must have permission to edit the user.\r\n            If no ID is provided, the user in the credentials is taken.',
              ),
            ),
          }),
        ),
        v.description('Container Class for the Put action of an Access Token'),
      ),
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
      v.pipe(
        v.partial(
          v.object({
            Actions: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        ObisCode: v.pipe(
                          v.string(),
                          v.description('The ObisCode (ID) of the Action'),
                        ),
                        Value: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                          v.description('The Value to Post'),
                        ),
                      }),
                    ),
                    v.description('Container class for an action item'),
                  ),
                ),
              ),
              v.description('List with all Actions for this device'),
            ),
            DeviceID: v.pipe(v.string(), v.description('The ID of the Device')),
          }),
        ),
        v.description('Container Class for an action to post'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Actions/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/AdditionalDeviceInformation/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/CustomDevice', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/CustomDevice',
    sValidator('json', CustomDeviceToPostSchema),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            Id: v.pipe(v.string(), v.description('The ID of the device')),
            Name: v.pipe(v.string(), v.description('The Name of the Device')),
            Serial: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The Serial number'),
            ),
            ValueDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The Date of the Value (in UTC). If this is null the Server Time is used.',
              ),
            ),
            Values: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        Name: v.pipe(v.string(), v.description('The Name of the Value.')),
                        Value: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                          ),
                          v.description('The Value'),
                        ),
                      }),
                    ),
                    v.description('Container Class for the Custom Device Values'),
                  ),
                ),
              ),
              v.description('The Values of the custom Device'),
            ),
          }),
        ),
        v.description('Container Class for the Web API'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/CustomDevice/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/DeviceBySerial',
    sValidator(
      'query',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
      v.pipe(
        v.partial(
          v.object({
            ActivePower: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Active Power or current flow rate. In kW or m3/h'),
            ),
            CounterReading: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Meter Counter Reading (Total Energy used) in kWh or m3.'),
            ),
            CounterReadingExport: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Meter Counter Reading only export'),
            ),
            CounterReadingExportT1: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Meter Counter Reading only export (Tariff 1)'),
            ),
            CounterReadingExportT2: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Meter Counter Reading only export (Tariff 2)'),
            ),
            CounterReadingT1: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Meter Counter Reading Tariff 1 in kWh or m3.'),
            ),
            CounterReadingT2: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Meter Counter Reading Tariff 2 in kWh or m3.'),
            ),
            Current: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Current (in A)'),
            ),
            CurrentL1: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Current Phase L1 (in A)'),
            ),
            CurrentL2: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Current Phase L2 (in A)'),
            ),
            CurrentL3: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Current Phase L3 (in A)'),
            ),
            DeviceEnergyType: v.pipe(
              v.picklist([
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
              v.description('The Energy Type of this device'),
            ),
            DigitalInput1: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('The digital input number 1'),
            ),
            Id: v.pipe(v.string(), v.description('The ID of the device')),
            MeterSubType: v.pipe(
              v.picklist([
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
              v.description('The Sub Type of this Meter.'),
            ),
            Name: v.pipe(v.string(), v.description('The Name of the Device')),
            PowerFactor: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Power Factor (cos phi). Range: 0 - 1'),
            ),
            PowerFactorL1: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Power Factor (cos phi) Phase L1. Range: 0 - 1'),
            ),
            PowerFactorL2: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Power Factor (cos phi) Phase L2. Range: 0 - 1'),
            ),
            PowerFactorL3: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Power Factor (cos phi) Phase L3. Range: 0 - 1'),
            ),
            Serial: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The Serial number'),
            ),
            Temperature: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Temperature (in degree celsius)'),
            ),
            ValueDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The Date of the Value (in UTC). If this is null the Server Time is used.',
              ),
            ),
            Voltage: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Voltage (in V)'),
            ),
            VoltageL1: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Voltage Phase L1 (in V)'),
            ),
            VoltageL2: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Voltage Phase L2 (in V)'),
            ),
            VoltageL3: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The Voltage Phase L3 (in V)'),
            ),
          }),
        ),
        v.description('Container Class for the Web API'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Devices/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/Devices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        switchState: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        switchNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DevicesByEnergy',
    sValidator(
      'query',
      v.object({
        meterEnergyType: v.picklist([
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
      v.object({
        meterSubType: v.picklist([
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Folder/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/FolderMenu',
    sValidator('query', v.partial(v.object({ filter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/FolderMenu',
    sValidator('json', FolderMenuConfigurationSchema),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            BrowserTimeZoneName: v.pipe(
              v.string(),
              v.description('The time zone name taken from the browser'),
            ),
            BrowserUtcTime: v.pipe(
              v.string(),
              v.description('The UTC time taken from the browser'),
            ),
            Items: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      AutoExportSettings: AutoExportSettingsSchema,
                      Children: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(FolderMenuItemSchema),
                        ),
                        v.description('Children folder menu items (sub folder menu items)'),
                      ),
                      Description: v.pipe(
                        v.string(),
                        v.description('The Description of the folder'),
                      ),
                      FolderType: v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('The folder type of the item'),
                      ),
                      Icon: v.pipe(
                        v.string(),
                        v.description('The path to the Icon of this folder'),
                      ),
                      Id: v.pipe(v.string(), v.description('The id of the folder menu item')),
                      MeterSerialNumber: v.pipe(
                        v.string(),
                        v.description(
                          'The serial number if the folder menu item is a meter. \r\n            Serial number is handled as a string, as javascript on client side cannot handle long integers properly.',
                        ),
                      ),
                      Name: v.pipe(v.string(), v.description('The Name of the item')),
                      UserId: v.pipe(
                        v.string(),
                        v.description(
                          'The ID of the user of this folder (only for foldertype user)',
                        ),
                      ),
                    }),
                  ),
                  v.description('A folder menu item'),
                ),
              ),
            ),
          }),
        ),
        v.description("Container Class for the Web API representing a folder menu and it's items"),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/MeterValues/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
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
  .delete(
    '/api/RegisterForRealtimeApi/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SmartMeDeviceConfiguration',
    sValidator('json', SmartMeDeviceConfigurationContainerSchema),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            DeviceEncryptionKey: v.pipe(
              v.string(),
              v.description(
                'The encryption key used to decrypt messages received from an external meter (used only for the smart-me modules)',
              ),
            ),
            DevicePinCode: v.pipe(
              v.string(),
              v.description('PIN code to enter on a external meter (e.g. for the FNN meters)'),
            ),
            DnsUpdateState: v.pipe(
              v.picklist(['NoUpdate', 'DnsUpdatePublicIp', 'DnsUpdateInternalIp']),
              v.description(
                'Configuration of the dynamic DNS service. More information: http://wiki.smart-me.com/index.php/Dynamisches_DNS',
              ),
            ),
            EnableModbusTcp: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Enables or disables Modbus TCP (if the meter supports it).'),
            ),
            Id: v.pipe(v.string(), v.description('The ID of the device')),
            InputConfiguration: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        Name: v.pipe(v.string(), v.description('The Name of the Input')),
                        Number: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The number of the Input. (1 for Input 1)'),
                        ),
                        OffText: v.pipe(
                          v.string(),
                          v.description('The visualization text for an OFF action'),
                        ),
                        OnText: v.pipe(
                          v.string(),
                          v.description('The visualization text for an ON action'),
                        ),
                        Type: v.pipe(
                          v.picklist(['TariffInput', 'DigitalInput']),
                          v.description('The Type of the output'),
                        ),
                      }),
                    ),
                    v.description('Configuration for the input of a meter (digital inputs)'),
                  ),
                ),
              ),
              v.description('The configuration for the intput outputs'),
            ),
            OutputConfiguration: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        DigitalOutputNoConnectionAction: v.pipe(
                          v.picklist(['Nothing', 'TurnOff', 'TurnOn', 'SetPwmValue']),
                          v.description('The Action when the device has lost the connection'),
                        ),
                        Name: v.pipe(v.string(), v.description('The Name of the Output')),
                        Number: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The number of the Output. (1 for Output 1, 2 for Output 2)',
                          ),
                        ),
                        S0PulseValue: v.pipe(
                          v.picklist(['PulseValue1000Kwh', 'PulseValue10000Kwh']),
                          v.description('The S0 Pulse Value'),
                        ),
                        Type: v.pipe(
                          v.picklist([
                            'ImpulseOutputActiveEnergy',
                            'ImpulseOutputActiveEnergyImport',
                            'ImpulseOutputActiveEnergyExport',
                            'ImpulseOutputReactiveEnergy',
                            'DigitalOutput',
                            'AnalogPwmSignalOutput',
                            'Disabled',
                          ]),
                          v.description('The Type of the output'),
                        ),
                      }),
                    ),
                    v.description(
                      'Configuration for the outputs of a meter (analog/digital outputs)',
                    ),
                  ),
                ),
              ),
              v.description('The configuration for the external outputs'),
            ),
            ShowReactiveEnergy: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Shows the reactive energy values (if the meter supports it).'),
            ),
            SwitchConfiguration: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        CanSwitchOff: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description('Flag if the switch can be turned off or is always on.'),
                        ),
                        Number: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The number of the phase. (e.g. 1 for Phase L1)'),
                        ),
                      }),
                    ),
                    v.description('The configuration for a phase switch'),
                  ),
                ),
              ),
              v.description('The configuration for the phase switches'),
            ),
            UploadInterval: v.pipe(
              v.picklist([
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
              ]),
              v.description(
                'Number of seconds the device will upload the data. For smaller values maybe a professional license is needed.',
              ),
            ),
          }),
        ),
        v.description('API Container class for the meter configuration'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SmartMeDeviceConfiguration/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SubUser',
    sValidator('json', SubUserDataSchema),
    sValidator('form', SubUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/SubUser/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/SubUser/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/User', (c) => { throw new Error('Not implemented') })
  .delete('/api/User', (c) => { throw new Error('Not implemented') })
  .get('/api/Values/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ValuesInPast/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ValuesInPastMultiple/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        interval: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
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
    sValidator('query', v.object({ formula: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/VirtualTariff', (c) => { throw new Error('Not implemented') })
  .get('/api/VirtualTariff/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/VirtualTariffConsumption',
    sValidator(
      'query',
      v.object({
        folderId: v.string(),
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsForProperty/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsStatusForProperty/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/assign',
    sValidator('query', v.object({ source: v.string(), target: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/folder/settings/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/folder/settings/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', FolderSettingsSchema),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            Description: v.pipe(
              v.string(),
              v.description('The Description of the folder or meter'),
            ),
            Enable: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Flag if the meter is enabled (folder not supported yet)'),
            ),
            FolderType: v.pipe(
              v.picklist([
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
              ]),
              v.description('The Type of the folder'),
            ),
            Name: v.pipe(v.string(), v.description('The Name of the folder or meter')),
            ParentFolderId: v.pipe(v.string(), v.description('The parent folder ID of this item')),
            SerialNumber: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The serial number (meter only)'),
            ),
            UseableForVirtualBillingMeters: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
              ),
            ),
            ValueCorrection: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('The value correction on this meter'),
            ),
            ValueCorrectionParentFolder: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description(
                'The value correction on all parent folders. but not on the meter itself',
              ),
            ),
            VisualizationName: v.pipe(
              v.string(),
              v.description('The name of the visualization of the folder'),
            ),
          }),
        ),
        v.description('Container for the folder settings'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/folder/settings/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/folder/user/assign',
    sValidator(
      'query',
      v.object({ source: v.string(), target: v.string(), oldFolder: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/folder/user/assign',
    sValidator('query', v.object({ source: v.string(), target: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oauth/authorize',
    sValidator(
      'query',
      v.object({
        client_id: v.string(),
        redirect_uri: v.string(),
        state: v.string(),
        scope: v.optional(v.string()),
        client_secret: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oauth/authorize',
    sValidator(
      'query',
      v.object({
        client_id: v.string(),
        redirect_uri: v.string(),
        state: v.string(),
        scope: v.optional(v.string()),
        client_secret: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pico', (c) => { throw new Error('Not implemented') })
  .get('/api/pico/charging/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/pico/history/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/pico/loadmanagementgroup', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pico/loadmanagementgroup/current/:serial',
    sValidator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        current: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/loadmanagementgroup/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pico/settings/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pico/tryenablecablelock/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
