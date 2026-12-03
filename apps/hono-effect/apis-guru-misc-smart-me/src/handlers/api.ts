import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(AccessTokenToPutSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CardId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The ID of the Card' }),
          ),
          UserId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The ID of the User. The credentials provided must have permission to edit the user.\r\n            If no ID is provided, the user in the credentials is taken.',
            }),
          ),
        }).annotate({ description: 'Container Class for the Put action of an Access Token' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Account/login', (c) => { throw new Error('Not implemented') })
  .post('/api/Account/login', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Actions',
    sValidator('json', Schema.toStandardSchemaV1(ActionToPostSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Actions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ObisCode: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The ObisCode (ID) of the Action' }),
                    ),
                    Value: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'The Value to Post' }),
                    ),
                  }).annotate({ description: 'Container class for an action item' }),
                ),
              ),
            ).annotate({ description: 'List with all Actions for this device' }),
          ),
          DeviceID: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the Device' }),
          ),
        }).annotate({ description: 'Container Class for an action to post' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Actions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/AdditionalDeviceInformation/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/CustomDevice', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/CustomDevice',
    sValidator('json', Schema.toStandardSchemaV1(CustomDeviceToPostSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device' })),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Name of the Device' }),
          ),
          Serial: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The Serial number' }),
          ),
          ValueDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The Date of the Value (in UTC). If this is null the Server Time is used.',
            }),
          ),
          Values: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The Name of the Value.' }),
                    ),
                    Value: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'The Value' }),
                    ),
                  }).annotate({ description: 'Container Class for the Custom Device Values' }),
                ),
              ),
            ).annotate({ description: 'The Values of the custom Device' }),
          ),
        }).annotate({ description: 'Container Class for the Web API' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/CustomDevice/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DeviceBySerial',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Devices', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Devices',
    sValidator('json', Schema.toStandardSchemaV1(DeviceToPostSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ActivePower: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Active Power or current flow rate. In kW or m3/h' }),
          ),
          CounterReading: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The Meter Counter Reading (Total Energy used) in kWh or m3.',
              }),
          ),
          CounterReadingExport: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Meter Counter Reading only export' }),
          ),
          CounterReadingExportT1: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Meter Counter Reading only export (Tariff 1)' }),
          ),
          CounterReadingExportT2: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Meter Counter Reading only export (Tariff 2)' }),
          ),
          CounterReadingT1: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Meter Counter Reading Tariff 1 in kWh or m3.' }),
          ),
          CounterReadingT2: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Meter Counter Reading Tariff 2 in kWh or m3.' }),
          ),
          Current: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Current (in A)' }),
          ),
          CurrentL1: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Current Phase L1 (in A)' }),
          ),
          CurrentL2: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Current Phase L2 (in A)' }),
          ),
          CurrentL3: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Current Phase L3 (in A)' }),
          ),
          DeviceEnergyType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The Energy Type of this device' }),
          ),
          DigitalInput1: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'The digital input number 1' }),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device' })),
          MeterSubType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The Sub Type of this Meter.' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Name of the Device' }),
          ),
          PowerFactor: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Power Factor (cos phi). Range: 0 - 1' }),
          ),
          PowerFactorL1: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1' }),
          ),
          PowerFactorL2: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1' }),
          ),
          PowerFactorL3: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1' }),
          ),
          Serial: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The Serial number' }),
          ),
          Temperature: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Temperature (in degree celsius)' }),
          ),
          ValueDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The Date of the Value (in UTC). If this is null the Server Time is used.',
            }),
          ),
          Voltage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Voltage (in V)' }),
          ),
          VoltageL1: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Voltage Phase L1 (in V)' }),
          ),
          VoltageL2: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Voltage Phase L2 (in V)' }),
          ),
          VoltageL3: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The Voltage Phase L3 (in V)' }),
          ),
        }).annotate({ description: 'Container Class for the Web API' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Devices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Devices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          switchState: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          switchNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DevicesByEnergy',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterEnergyType: Schema.Literals([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/DevicesBySubType',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterSubType: Schema.Literals([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/FastSendDeviceValues/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Folder/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/FolderMenu',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/FolderMenu',
    sValidator('json', Schema.toStandardSchemaV1(FolderMenuConfigurationSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BrowserTimeZoneName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The time zone name taken from the browser' }),
          ),
          BrowserUtcTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'The UTC time taken from the browser' }),
          ),
          Items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    AutoExportSettings: Schema.optionalKey(AutoExportSettingsSchema),
                    Children: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(FolderMenuItemSchema)),
                      ).annotate({
                        description: 'Children folder menu items (sub folder menu items)',
                      }),
                    ),
                    Description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The Description of the folder' }),
                    ),
                    FolderType: Schema.optionalKey(
                      Schema.Literals([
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
                      ]).annotate({ description: 'The folder type of the item' }),
                    ),
                    Icon: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The path to the Icon of this folder',
                      }),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The id of the folder menu item' }),
                    ),
                    MeterSerialNumber: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The serial number if the folder menu item is a meter. \r\n            Serial number is handled as a string, as javascript on client side cannot handle long integers properly.',
                      }),
                    ),
                    Name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The Name of the item' }),
                    ),
                    UserId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the user of this folder (only for foldertype user)',
                      }),
                    ),
                  }).annotate({ description: 'A folder menu item' }),
                ),
              ),
            ),
          ),
        }).annotate({
          description: "Container Class for the Web API representing a folder menu and it's items",
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Health', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/MBus',
    sValidator('json', Schema.toStandardSchemaV1(MBusDataSchema)),
    sValidator('form', Schema.toStandardSchemaV1(MBusDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/MeterFolderInformation',
    sValidator('json', Schema.toStandardSchemaV1(MeterFolderInformationToPostSchema)),
    sValidator('form', Schema.toStandardSchemaV1(MeterFolderInformationToPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/MeterFolderInformation/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/MeterValues/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/RegisterForRealtimeApi', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/RegisterForRealtimeApi',
    sValidator('json', Schema.toStandardSchemaV1(RegisterRealtimeApiDataSchema)),
    sValidator('form', Schema.toStandardSchemaV1(RegisterRealtimeApiDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/RegisterForRealtimeApi/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SmartMeDeviceConfiguration',
    sValidator('json', Schema.toStandardSchemaV1(SmartMeDeviceConfigurationContainerSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceEncryptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The encryption key used to decrypt messages received from an external meter (used only for the smart-me modules)',
            }),
          ),
          DevicePinCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'PIN code to enter on a external meter (e.g. for the FNN meters)',
            }),
          ),
          DnsUpdateState: Schema.optionalKey(
            Schema.Literals(['NoUpdate', 'DnsUpdatePublicIp', 'DnsUpdateInternalIp']).annotate({
              description:
                'Configuration of the dynamic DNS service. More information: http://wiki.smart-me.com/index.php/Dynamisches_DNS',
            }),
          ),
          EnableModbusTcp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Enables or disables Modbus TCP (if the meter supports it).',
              }),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device' })),
          InputConfiguration: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The Name of the Input' }),
                    ),
                    Number: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'The number of the Input. (1 for Input 1)' }),
                    ),
                    OffText: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The visualization text for an OFF action',
                      }),
                    ),
                    OnText: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The visualization text for an ON action',
                      }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.Literals(['TariffInput', 'DigitalInput']).annotate({
                        description: 'The Type of the output',
                      }),
                    ),
                  }).annotate({
                    description: 'Configuration for the input of a meter (digital inputs)',
                  }),
                ),
              ),
            ).annotate({ description: 'The configuration for the intput outputs' }),
          ),
          OutputConfiguration: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    DigitalOutputNoConnectionAction: Schema.optionalKey(
                      Schema.Literals(['Nothing', 'TurnOff', 'TurnOn', 'SetPwmValue']).annotate({
                        description: 'The Action when the device has lost the connection',
                      }),
                    ),
                    Name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The Name of the Output' }),
                    ),
                    Number: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The number of the Output. (1 for Output 1, 2 for Output 2)',
                        }),
                    ),
                    S0PulseValue: Schema.optionalKey(
                      Schema.Literals(['PulseValue1000Kwh', 'PulseValue10000Kwh']).annotate({
                        description: 'The S0 Pulse Value',
                      }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.Literals([
                        'ImpulseOutputActiveEnergy',
                        'ImpulseOutputActiveEnergyImport',
                        'ImpulseOutputActiveEnergyExport',
                        'ImpulseOutputReactiveEnergy',
                        'DigitalOutput',
                        'AnalogPwmSignalOutput',
                        'Disabled',
                      ]).annotate({ description: 'The Type of the output' }),
                    ),
                  }).annotate({
                    description:
                      'Configuration for the outputs of a meter (analog/digital outputs)',
                  }),
                ),
              ),
            ).annotate({ description: 'The configuration for the external outputs' }),
          ),
          ShowReactiveEnergy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Shows the reactive energy values (if the meter supports it).',
              }),
          ),
          SwitchConfiguration: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    CanSwitchOff: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description: 'Flag if the switch can be turned off or is always on.',
                        }),
                    ),
                    Number: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({
                          description: 'The number of the phase. (e.g. 1 for Phase L1)',
                        }),
                    ),
                  }).annotate({ description: 'The configuration for a phase switch' }),
                ),
              ),
            ).annotate({ description: 'The configuration for the phase switches' }),
          ),
          UploadInterval: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Number of seconds the device will upload the data. For smaller values maybe a professional license is needed.',
            }),
          ),
        }).annotate({ description: 'API Container class for the meter configuration' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SmartMeDeviceConfiguration/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/SubUser',
    sValidator('json', Schema.toStandardSchemaV1(SubUserDataSchema)),
    sValidator('form', Schema.toStandardSchemaV1(SubUserDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SubUser/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/SubUser/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/User', (c) => { throw new Error('Not implemented') })
  .delete('/api/User', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Values/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ValuesInPast/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ValuesInPastMultiple/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/VirtualBillingMeterActive', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/VirtualBillingMeterActive',
    sValidator('json', Schema.toStandardSchemaV1(VMeterToActivateSchema)),
    sValidator('form', Schema.toStandardSchemaV1(VMeterToActivateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/VirtualBillingMeterDeactivate',
    sValidator('json', Schema.toStandardSchemaV1(VMeterToDeactivateSchema)),
    sValidator('form', Schema.toStandardSchemaV1(VMeterToDeactivateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/VirtualBillingMeters', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/VirtualMeterCalculateFormula',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ formula: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/VirtualTariff', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/VirtualTariff/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffConsumption',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.String,
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsForProperty/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/VirtualTariffsStatusForProperty/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/assign',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ source: Schema.String, target: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/settings/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/settings/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FolderSettingsSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Description of the folder or meter' }),
          ),
          Enable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Flag if the meter is enabled (folder not supported yet)' }),
          ),
          FolderType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The Type of the folder' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Name of the folder or meter' }),
          ),
          ParentFolderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The parent folder ID of this item' }),
          ),
          SerialNumber: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The serial number (meter only)' }),
          ),
          UseableForVirtualBillingMeters: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
              }),
          ),
          ValueCorrection: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'The value correction on this meter' }),
          ),
          ValueCorrectionParentFolder: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description:
                  'The value correction on all parent folders. but not on the meter itself',
              }),
          ),
          VisualizationName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the visualization of the folder' }),
          ),
        }).annotate({ description: 'Container for the folder settings' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/folder/settings/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/user/assign',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: Schema.String, target: Schema.String, oldFolder: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/folder/user/assign',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ source: Schema.String, target: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oauth/authorize',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          redirect_uri: Schema.String,
          state: Schema.String,
          scope: Schema.optionalKey(Schema.String),
          client_secret: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oauth/authorize',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          redirect_uri: Schema.String,
          state: Schema.String,
          scope: Schema.optionalKey(Schema.String),
          client_secret: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pico', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pico/charging/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/history/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pico/loadmanagementgroup', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pico/loadmanagementgroup/current/:serial',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          current: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/loadmanagementgroup/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pico/settings/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pico/tryenablecablelock/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
