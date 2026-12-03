import { Schema, SchemaTransformation } from 'effect'

export const AccessTokenToPutSchema = Schema.Struct({
  CardId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the Card' }),
  ),
  UserId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The ID of the User. The credentials provided must have permission to edit the user.\r\n            If no ID is provided, the user in the credentials is taken.',
      }),
  ),
})
  .annotate({ description: 'Container Class for the Put action of an Access Token' })
  .annotate({ identifier: 'AccessTokenToPut' })

export type AccessTokenToPut = Schema.Schema.Type<typeof AccessTokenToPutSchema>

export const ActionInformationSchema = Schema.Struct({
  ActionType: Schema.optionalKey(
    Schema.Literals(['OnOffAction', 'AnalogAction']).annotate({
      description: 'The Type of this action.',
    }),
  ),
  MaxValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The maximum value of this action (e.g. for an AnalogAction)',
    }),
  ),
  MinValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The minimum value of this action (e.g. for an AnalogAction)',
    }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The Name of this action' })),
  ObisCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Obis Code of this action. This is used as ID.' }),
  ),
})
  .annotate({ description: 'The Information about an Action of a device' })
  .annotate({ identifier: 'ActionInformation' })

export type ActionInformation = Schema.Schema.Type<typeof ActionInformationSchema>

export const ActionToPostItemSchema = Schema.Struct({
  ObisCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ObisCode (ID) of the Action' }),
  ),
  Value: Schema.optionalKey(Schema.Number.annotate({ description: 'The Value to Post' })),
})
  .annotate({ description: 'Container class for an action item' })
  .annotate({ identifier: 'ActionToPostItem' })

export type ActionToPostItem = Schema.Schema.Type<typeof ActionToPostItemSchema>

export const ActionToPostSchema = Schema.Struct({
  Actions: Schema.optionalKey(
    Schema.Array(ActionToPostItemSchema).annotate({
      description: 'List with all Actions for this device',
    }),
  ),
  DeviceID: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the Device' })),
})
  .annotate({ description: 'Container Class for an action to post' })
  .annotate({ identifier: 'ActionToPost' })

export type ActionToPost = Schema.Schema.Type<typeof ActionToPostSchema>

export const AdditionalDeviceInformationSchema = Schema.Struct({
  AdditionalMeterSerialNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
    }),
  ),
  FirmwareVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Firmware Version of a Meter',
    }),
  ),
  HardwareVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Hardware Version of a Meter.',
    }),
  ),
  ID: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device' })),
  NetworkConnection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The mode how the device is connected to the network. Valid values are:\r\n            wifi, gprs, ltecatm1, ltenbiot, meshmobile, meshwifi',
    }),
  ),
  NetworkConnectionRSSI: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The connection RSSI value (0 is bad, 100 is best)',
    }),
  ),
})
  .annotate({ description: 'Additional Information For a device' })
  .annotate({ identifier: 'AdditionalDeviceInformation' })

export type AdditionalDeviceInformation = Schema.Schema.Type<
  typeof AdditionalDeviceInformationSchema
>

export const AutoExportSettingsSchema = Schema.Struct({
  ExportFormat: Schema.optionalKey(Schema.String.annotate({ description: 'The export format' })),
  ExportInterval: Schema.optionalKey(
    Schema.Literals([
      'NoExport',
      'Hourly',
      'Daily',
      'Weekly',
      'Monthly',
      'QuaterYearly',
      'HalfYearly',
      'Yearly',
    ]).annotate({ description: 'The export interval of the auto export' }),
  ),
  MeterPointId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The meter point id set by the user' }),
  ),
  UploadType: Schema.optionalKey(Schema.String.annotate({ description: 'The upload type' })),
})
  .annotate({ description: 'Settings for the auto export functionality of a meter' })
  .annotate({ identifier: 'AutoExportSettings' })

export type AutoExportSettings = Schema.Schema.Type<typeof AutoExportSettingsSchema>

export const CustomDeviceValuesSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The Name of the Value.' })),
  Value: Schema.optionalKey(Schema.Number.annotate({ description: 'The Value' })),
})
  .annotate({ description: 'Container Class for the Custom Device Values' })
  .annotate({ identifier: 'CustomDeviceValues' })

export type CustomDeviceValues = Schema.Schema.Type<typeof CustomDeviceValuesSchema>

export const CustomDeviceToPostSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The Name of the Device' })),
  Serial: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Serial number' }),
  ),
  ValueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The Date of the Value (in UTC). If this is null the Server Time is used.',
    }),
  ),
  Values: Schema.optionalKey(
    Schema.Array(CustomDeviceValuesSchema).annotate({
      description: 'The Values of the custom Device',
    }),
  ),
})
  .annotate({ description: 'Container Class for the Web API' })
  .annotate({ identifier: 'CustomDeviceToPost' })

export type CustomDeviceToPost = Schema.Schema.Type<typeof CustomDeviceToPostSchema>

export const DeviceSchema = Schema.Struct({
  ActivePower: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Actvie Power or current flow rate' }),
  ),
  ActivePowerL1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Actvie Power Phase L1' }),
  ),
  ActivePowerL2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Actvie Power Phase L2' }),
  ),
  ActivePowerL3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Actvie Power Phase L3' }),
  ),
  ActivePowerUnit: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Unit of the Active Power Value' }),
  ),
  ActiveTariff: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Number of the Active Tariff',
    }),
  ),
  AdditionalMeterSerialNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
    }),
  ),
  AnalogOutput1: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The analog output number 1 (PWM signal) (0 - 32183)',
    }),
  ),
  AnalogOutput2: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The analog output number 2 (PWM signal) (0 - 32183)',
    }),
  ),
  ChargingStationState: Schema.optionalKey(
    Schema.Literals([
      'Booting',
      'ReadyNoCarConnected',
      'ReadyCarConnected',
      'StartedWaitForCar',
      'Charging',
      'Installation',
      'Authorize',
      'Offline',
    ]).annotate({
      description:
        'The state of a pico charging station. (Only available for pico charging stations)',
    }),
  ),
  CounterReading: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading (Total Energy used)' }),
  ),
  CounterReadingExport: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading only export' }),
  ),
  CounterReadingImport: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading only import' }),
  ),
  CounterReadingT1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Tariff 1' }),
  ),
  CounterReadingT2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Tariff 2' }),
  ),
  CounterReadingT3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Tariff 3' }),
  ),
  CounterReadingT4: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Tariff 4' }),
  ),
  CounterReadingUnit: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Unit of the Counter Reading' }),
  ),
  Current: Schema.optionalKey(Schema.Number.annotate({ description: 'The Current (in A)' })),
  CurrentL1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Current Phase L1 (in A)' }),
  ),
  CurrentL2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Current Phase L2 (in A)' }),
  ),
  CurrentL3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Current Phase L3 (in A)' }),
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
    Schema.Boolean.annotate({ description: 'The digital input number 1' }),
  ),
  DigitalInput2: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The digital input number 2' }),
  ),
  DigitalOutput1: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The digital output number 1' }),
  ),
  DigitalOutput2: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The digital output number 2' }),
  ),
  FamilyType: Schema.optionalKey(
    Schema.Literals([
      'MeterFamilyTypeUnknown',
      'MeterFamilyTypeSmartMeConnectV1',
      'MeterFamiliyTypeSmartMeMeter',
      'MeterFamiliyTypeSmartMeMeterWithSwitch',
      'MeterFamilyTypeMBusGatewayV1',
      'MeterFamilyTypeRS485GatewayV1',
      'MeterFamilyTypeKamstrupModule',
      'MeterFamilyTypeSmartMe3PhaseMeter80A',
      'MeterFamilyTypeSmartMe3PhaseMeter32A',
      'MeterFamilyTypeSmartMe3PhaseTelstarTransformer',
      'MeterFamilyTypeLandisGyrModule',
      'MeterFamilyTypeFnnOpticalModule',
      'MeterFamilyTypeSmartMe3PhaseTelstar80AWiFi',
      'MeterFamilyTypeSmartMe3PhaseTelstar80AMobile',
      'MeterFamilyTypeSmartMe1PhaseMeter80AV2WiFi',
      'MeterFamilyTypeSmartMe1PhaseMeter32AV2WiFi',
      'MeterFamilyTypeSmartMe1PhaseMeter80AGprs',
      'MeterFamilyTypeSmartMe1PhaseMeter32AGprs',
      'MeterFamilyTypeWMBusGatewayV1',
      'MeterFamilyTypeSmartMe3PhaseTelstarTransformerMobile',
      'MeterFamilyTypeMithralHallV1',
      'MeterFamilyTypeRestApiMeter',
      'MeterFamilyTypeVirtualBillingMeter',
    ]).annotate({ description: 'The Family Type of the device.' }),
  ),
  FlowRate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The current flow rate (e.g. m3/h)' }),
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
    ]).annotate({ description: 'The sub meter type (e.g. warmwater or coldwater)' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The Name of the Device' })),
  PowerFactor: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Power Factor (cos phi). Range: 0 - 1' }),
  ),
  PowerFactorL1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1' }),
  ),
  PowerFactorL2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1' }),
  ),
  PowerFactorL3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1' }),
  ),
  Serial: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Serial number' }),
  ),
  SwitchOn: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag if the Switch is on on this device.' }),
  ),
  SwitchPhaseL1On: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag if the Phase L1 is on on this device.' }),
  ),
  SwitchPhaseL2On: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag if the Phase L2 is on on this device.' }),
  ),
  SwitchPhaseL3On: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag if the Phase L3 is on on this device.' }),
  ),
  Temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Temperature (in degree celsius)' }),
  ),
  ValueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time of last successful connection the the smart-me Cloud.' }),
  ),
  Voltage: Schema.optionalKey(Schema.Number.annotate({ description: 'The Voltage (in V)' })),
  VoltageL1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Voltage Phase L1 (in V)' }),
  ),
  VoltageL2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Voltage Phase L2 (in V)' }),
  ),
  VoltageL3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Voltage Phase L3 (in V)' }),
  ),
})
  .annotate({ description: 'Container Class for the Web API' })
  .annotate({ identifier: 'Device' })

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const DeviceInPastSchema = Schema.Struct({
  CounterReading: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading (Total Energy used)' }),
  ),
  CounterReadingExport: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Export' }),
  ),
  CounterReadingExportT1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Export Tariff 1' }),
  ),
  CounterReadingExportT2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Export Tariff 2' }),
  ),
  CounterReadingExportT3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Export Tariff 3' }),
  ),
  CounterReadingExportT4: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Export Tariff 4' }),
  ),
  CounterReadingImport: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Import' }),
  ),
  CounterReadingImportT1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Import Tariff 1' }),
  ),
  CounterReadingImportT2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Import Tariff 2' }),
  ),
  CounterReadingImportT3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Import Tariff 3' }),
  ),
  CounterReadingImportT4: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Import Tariff 4' }),
  ),
  CounterReadingT1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Tariff 1' }),
  ),
  CounterReadingT2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Tariff 2' }),
  ),
  CounterReadingT3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Tariff 3' }),
  ),
  CounterReadingT4: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Tariff 4' }),
  ),
  CounterReadingUnit: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Unit of the Counter Reading' }),
  ),
  Date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The Date of the Values' }),
  ),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device' })),
  Serial: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Serial number' }),
  ),
})
  .annotate({
    description: 'Container Class for the Web API. Conatinas the MeterValues in the Past',
  })
  .annotate({ identifier: 'DeviceInPast' })

export type DeviceInPast = Schema.Schema.Type<typeof DeviceInPastSchema>

export const DeviceToPostSchema = Schema.Struct({
  ActivePower: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Active Power or current flow rate. In kW or m3/h' }),
  ),
  CounterReading: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Meter Counter Reading (Total Energy used) in kWh or m3.',
    }),
  ),
  CounterReadingExport: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading only export' }),
  ),
  CounterReadingExportT1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading only export (Tariff 1)' }),
  ),
  CounterReadingExportT2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading only export (Tariff 2)' }),
  ),
  CounterReadingT1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Tariff 1 in kWh or m3.' }),
  ),
  CounterReadingT2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Meter Counter Reading Tariff 2 in kWh or m3.' }),
  ),
  Current: Schema.optionalKey(Schema.Number.annotate({ description: 'The Current (in A)' })),
  CurrentL1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Current Phase L1 (in A)' }),
  ),
  CurrentL2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Current Phase L2 (in A)' }),
  ),
  CurrentL3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Current Phase L3 (in A)' }),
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
    Schema.Boolean.annotate({ description: 'The digital input number 1' }),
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
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The Name of the Device' })),
  PowerFactor: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Power Factor (cos phi). Range: 0 - 1' }),
  ),
  PowerFactorL1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1' }),
  ),
  PowerFactorL2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1' }),
  ),
  PowerFactorL3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1' }),
  ),
  Serial: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Serial number' }),
  ),
  Temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Temperature (in degree celsius)' }),
  ),
  ValueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The Date of the Value (in UTC). If this is null the Server Time is used.',
    }),
  ),
  Voltage: Schema.optionalKey(Schema.Number.annotate({ description: 'The Voltage (in V)' })),
  VoltageL1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Voltage Phase L1 (in V)' }),
  ),
  VoltageL2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Voltage Phase L2 (in V)' }),
  ),
  VoltageL3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Voltage Phase L3 (in V)' }),
  ),
})
  .annotate({ description: 'Container Class for the Web API' })
  .annotate({ identifier: 'DeviceToPost' })

export type DeviceToPost = Schema.Schema.Type<typeof DeviceToPostSchema>

export const FolderDataSchema = Schema.Struct({
  ElectricityCounterValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Counter values for electricity (kWh)' }),
  ),
  ElectricityPower: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Power for electricity (kW)' }),
  ),
  GasCounterValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Counter values for Gas (m3)' }),
  ),
  GasFlowRate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Flow Rate for Gas (m3/h)' }),
  ),
  HeatCounterValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Counter values for Heat (kWh)' }),
  ),
  HeatPower: Schema.optionalKey(Schema.Number.annotate({ description: 'The Power for Heat (kW)' })),
  WaterCounterValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Counter values for Water (m3)' }),
  ),
  WaterFlowRate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Flow Rate for Water (m3/h)' }),
  ),
})
  .annotate({ description: 'Container class for the folder API' })
  .annotate({ identifier: 'FolderData' })

export type FolderData = Schema.Schema.Type<typeof FolderDataSchema>

type FolderMenuItemType = {
  AutoExportSettings?: Schema.Schema.Type<typeof AutoExportSettingsSchema>
  Children?: readonly FolderMenuItemType[]
  Description?: string
  FolderType?:
    | 'Folder'
    | 'Location'
    | 'Factory'
    | 'House'
    | 'Office'
    | 'Machine'
    | 'VirtualMeter'
    | 'ElecticityFolder'
    | 'WaterFolder'
    | 'HeatFolder'
    | 'GasFolder'
    | 'TemperatureFolder'
    | 'Sun'
    | 'Light'
    | 'Ice'
    | 'Sofa'
    | 'Food'
    | 'Coffee'
    | 'Car'
    | 'ChargingStation'
    | 'Meter'
    | 'User'
    | 'Trash'
    | 'GridPhotovoltaicPowerSystem'
  Icon?: string
  Id?: string
  MeterSerialNumber?: string
  Name?: string
  UserId?: string
}

export const FolderMenuItemSchema: Schema.Codec<FolderMenuItemType, unknown> = Schema.Struct({
  AutoExportSettings: Schema.optionalKey(AutoExportSettingsSchema),
  Children: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => FolderMenuItemSchema)).annotate({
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
    Schema.String.annotate({ description: 'The path to the Icon of this folder' }),
  ),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the folder menu item' })),
  MeterSerialNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The serial number if the folder menu item is a meter. \r\n            Serial number is handled as a string, as javascript on client side cannot handle long integers properly.',
    }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The Name of the item' })),
  UserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user of this folder (only for foldertype user)',
    }),
  ),
})
  .annotate({ description: 'A folder menu item' })
  .annotate({ identifier: 'FolderMenuItem' })

export type FolderMenuItem = Schema.Schema.Type<typeof FolderMenuItemSchema>

export const FolderMenuConfigurationSchema = Schema.Struct({
  BrowserTimeZoneName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time zone name taken from the browser' }),
  ),
  BrowserUtcTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The UTC time taken from the browser' }),
  ),
  Items: Schema.optionalKey(Schema.Array(FolderMenuItemSchema)),
})
  .annotate({
    description: "Container Class for the Web API representing a folder menu and it's items",
  })
  .annotate({ identifier: 'FolderMenuConfiguration' })

export type FolderMenuConfiguration = Schema.Schema.Type<typeof FolderMenuConfigurationSchema>

export const FolderSettingsSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Description of the folder or meter' }),
  ),
  Enable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag if the meter is enabled (folder not supported yet)',
    }),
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
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The serial number (meter only)' }),
  ),
  UseableForVirtualBillingMeters: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
    }),
  ),
  ValueCorrection: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The value correction on this meter' }),
  ),
  ValueCorrectionParentFolder: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The value correction on all parent folders. but not on the meter itself',
    }),
  ),
  VisualizationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the visualization of the folder' }),
  ),
})
  .annotate({ description: 'Container for the folder settings' })
  .annotate({ identifier: 'FolderSettings' })

export type FolderSettings = Schema.Schema.Type<typeof FolderSettingsSchema>

export const InputConfigurationContainerSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The Name of the Input' })),
  Number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of the Input. (1 for Input 1)',
    }),
  ),
  OffText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The visualization text for an OFF action' }),
  ),
  OnText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The visualization text for an ON action' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['TariffInput', 'DigitalInput']).annotate({
      description: 'The Type of the output',
    }),
  ),
})
  .annotate({ description: 'Configuration for the input of a meter (digital inputs)' })
  .annotate({ identifier: 'InputConfigurationContainer' })

export type InputConfigurationContainer = Schema.Schema.Type<
  typeof InputConfigurationContainerSchema
>

export const InputInformationSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The Name of the Input' })),
  Number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Number of this Input. Use this as ID to switch it on or off.',
    }),
  ),
})
  .annotate({ description: 'Informations about the Inputs of a Meter or Folder' })
  .annotate({ identifier: 'InputInformation' })

export type InputInformation = Schema.Schema.Type<typeof InputInformationSchema>

export const MBusDataSchema = Schema.Struct({
  Date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The Date of the M-BUS Telegram Readout (in UTC). If this is null the Server Time is used.',
    }),
  ),
  Telegram: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The M-BUS Telegram as Hex string. \r\n            Example: 68 1F 1F 68 08 02 72 78 56 34 12 24 40 01 07 55 00 00 00 03 13 15 31 00 DA 02 3B 13 01 8B 60 04 37 18 02 18 16',
    }),
  ),
}).annotate({ identifier: 'MBusData' })

export type MBusData = Schema.Schema.Type<typeof MBusDataSchema>

export const OutputInformationSchema = Schema.Struct({
  ActionType: Schema.optionalKey(
    Schema.Literals(['OnOffAction', 'AnalogAction']).annotate({
      description: 'The type of the Output',
    }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The Name of the Output' })),
  Number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Number of this Output. Use this as ID to switch it on or off.',
    }),
  ),
  ObisCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Obis Code for this Output' }),
  ),
})
  .annotate({ description: 'Informations about the Outputs of a Meter or Folder' })
  .annotate({ identifier: 'OutputInformation' })

export type OutputInformation = Schema.Schema.Type<typeof OutputInformationSchema>

export const MeterFolderInformationSchema = Schema.Struct({
  CommunicationModuleFirmwareVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Version of the Communication Module (if exists)',
    }),
  ),
  CommunicationModuleHardwareVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Version of the Communication Module (if exists)',
    }),
  ),
  FirmwareVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Firmware Version of a Meter',
    }),
  ),
  HardwareVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Hardware Version of a Meter.',
    }),
  ),
  InputInformations: Schema.optionalKey(
    Schema.Array(InputInformationSchema).annotate({
      description: 'Informations about the available Inputs',
    }),
  ),
  IsFolder: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Flag if it's a Folder or a Meter" }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Meter or Folder' })),
  OutputInformations: Schema.optionalKey(
    Schema.Array(OutputInformationSchema).annotate({
      description: 'Informations about the available Outputs',
    }),
  ),
})
  .annotate({ description: 'Container Class for the Web API' })
  .annotate({ identifier: 'MeterFolderInformation' })

export type MeterFolderInformation = Schema.Schema.Type<typeof MeterFolderInformationSchema>

export const MeterFolderInformationToPostSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device or folder' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Meter or Folder' })),
})
  .annotate({ description: 'Container for a Meter or Folder Information to Post' })
  .annotate({ identifier: 'MeterFolderInformationToPost' })

export type MeterFolderInformationToPost = Schema.Schema.Type<
  typeof MeterFolderInformationToPostSchema
>

export const ObjectSchema = Schema.Struct({}).annotate({ identifier: 'Object' })

export type Object = Schema.Schema.Type<typeof ObjectSchema>

export const OutputConfigurationContainerSchema = Schema.Struct({
  DigitalOutputNoConnectionAction: Schema.optionalKey(
    Schema.Literals(['Nothing', 'TurnOff', 'TurnOn', 'SetPwmValue']).annotate({
      description: 'The Action when the device has lost the connection',
    }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The Name of the Output' })),
  Number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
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
})
  .annotate({ description: 'Configuration for the outputs of a meter (analog/digital outputs)' })
  .annotate({ identifier: 'OutputConfigurationContainer' })

export type OutputConfigurationContainer = Schema.Schema.Type<
  typeof OutputConfigurationContainerSchema
>

export const PicoChargingDataSchema = Schema.Struct({
  ActiveChargingEnergy: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The energy used by this active charging (in kWh)' }),
  ),
  ActiveChargingPower: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The power of the active charging (in kW)' }),
  ),
  ConnectionMode: Schema.optionalKey(
    Schema.Literals([
      'NetworkToCloudConnectionMode_NoConnection',
      'NetworkToCloudConnectionMode_DirectWiFiConnection',
      'NetworkToCloudConnectionMode_GPRSConnection',
      'NetworkToCloudConnectionMode_NBIotConnection',
      'NetworkToCloudConnectionMode_LteCatM1Connection',
      'NetworkToCloudConnectionMode_MeshWiFiConnection',
      'NetworkToCloudConnectionMode_MeshMobileConnection',
    ]).annotate({ description: 'The mode how this station is connected to the cloud' }),
  ),
  Duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The duration of this charging in seconds',
    }),
  ),
  LastWarningOrError: Schema.optionalKey(
    Schema.Literals([
      'MeterDataloggerEvent',
      'MeterRestart',
      'PowerDown',
      'MissingPhaseL1',
      'MissingPhaseL2',
      'MissingPhaseL3',
      'TamperDetectionCover',
      'MagneticFieldDetection',
      'ClockAdjusted',
      'Overvoltage',
      'Undervoltage',
      'OvervoltageL1',
      'OvervoltageL2',
      'OvervoltageL3',
      'ChargingTransaction',
      'PicoErrorControllerPanic',
      'PicoErrorMidServicePanic',
      'PicoWarningRcdTriggered',
      'PicoWarningCableLockError',
      'PicoWarningDiodeFailure',
      'PicoWarningOverload',
      'PicoWarningHighTemperature',
    ]).annotate({
      description:
        'The last warning or error of the station. This message is only shown if the warning or error happend in the last 5 minutes.',
    }),
  ),
  LastWarningOrErrorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The message of the last warning or error of the station.',
    }),
  ),
  LastWarningOrErrorTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the LastWarningOrError happend' }),
  ),
  LoadSheddingState: Schema.optionalKey(
    Schema.Literals(['MaxCurrent', 'HalfCurrent', 'MinCurrent', 'NoCurrent']).annotate({
      description:
        'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
    }),
  ),
  LoadmanagementGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the loadmanagement group. Or string.empty if the station is not in a group',
    }),
  ),
  MaxAllowedChargingCurrent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Max allowed charging current in A',
    }),
  ),
  MaxDynamicCurrent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
    }),
  ),
  MaxLoadmanagementGroupCurrent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max. current of the loadmanagement group of this station (if there is any) in A',
    }),
  ),
  MaxStationCurrent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Max. current of the station in A',
    }),
  ),
  MinStationCurrent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Min. current of the station in A',
    }),
  ),
  State: Schema.optionalKey(
    Schema.Literals([
      'Booting',
      'ReadyNoCarConnected',
      'ReadyCarConnected',
      'StartedWaitForCar',
      'Charging',
      'Installation',
      'Authorize',
      'Offline',
    ]).annotate({ description: 'The state of the charging station', readOnly: true }),
  ),
  ValueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date of this values' }),
  ),
})
  .annotate({ description: 'Container class for the pico charging station API' })
  .annotate({ identifier: 'PicoChargingData' })

export type PicoChargingData = Schema.Schema.Type<typeof PicoChargingDataSchema>

export const PicoChargingHistoryDataSchema = Schema.Struct({
  Duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The duration in seconds' }),
  ),
  EnergyUsed: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The energy used (in kWh)' }),
  ),
  StartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The starttime of the charging (in UTC)' }),
  ),
})
  .annotate({ description: 'Api container for the charging station history' })
  .annotate({ identifier: 'PicoChargingHistoryData' })

export type PicoChargingHistoryData = Schema.Schema.Type<typeof PicoChargingHistoryDataSchema>

export const PicoLoadmanagementGroupDtoSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the loadmanagement group' }),
  ),
  MaxCurrent: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The max current of this loadmanagement group' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the station' })),
  NumberOfStations: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of assigned stations',
    }),
  ),
})
  .annotate({ description: 'DTO for the pico loadmanagement group' })
  .annotate({ identifier: 'PicoLoadmanagementGroupDto' })

export type PicoLoadmanagementGroupDto = Schema.Schema.Type<typeof PicoLoadmanagementGroupDtoSchema>

export const PicoSettingsDtoSchema = Schema.Struct({
  AuthenticationType: Schema.optionalKey(
    Schema.Literals(['None', 'Backend']).annotate({ description: 'The authentication type' }),
  ),
  CarIdDetection: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag if the car id detection is enabled' }),
  ),
  DisplayBrightness: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Brightness of the LCD Matrix display. 0 = minimum, 255 = maximum',
    }),
  ),
  DnsName: Schema.optionalKey(
    Schema.String.annotate({ description: "The DNS name of the pico's internal ip" }),
  ),
  FixCableLockEnable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable the fix lock of the charging cable' }),
  ),
  IdleImageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url of the idle image' }),
  ),
  InternalIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The internal IP address' }),
  ),
  LoadmanagementGroupId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the loadmanagement group' }),
  ),
  MaxCurrent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The max current of this station (in A)',
    }),
  ),
  MinCurrent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The max current of this station (in A)',
    }),
  ),
  ModbusTcp: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag if ModbusTcp is enabled' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the station' })),
  SerialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Serial number of the station' }),
  ),
})
  .annotate({ description: 'DTO for the pico charging station settings' })
  .annotate({ identifier: 'PicoSettingsDto' })

export type PicoSettingsDto = Schema.Schema.Type<typeof PicoSettingsDtoSchema>

export const RegisterRealtimeApiDataSchema = Schema.Struct({
  ApiUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of your endpoint. To this endpoint all the values are send to.',
    }),
  ),
  BasicAuthPassword: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Password (basic auth) of your endpoint. Leave empty of none.',
    }),
  ),
  BasicAuthUsername: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Username (basic auth) of your endpoint. Leave empty of none.',
    }),
  ),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the registration' })),
  MeterId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Meter. Just used if the RegistrationType is "SingleMeterRegistration".',
    }),
  ),
  RegistrationType: Schema.optionalKey(
    Schema.Literals(['Disabled', 'SingleMeterRegistration', 'UserRegistration']).annotate({
      description: 'The Type of this registration (per meter, per user, ...)',
    }),
  ),
  SerialNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The serial number of the Meter. Just used if the RegistrationType is "SingleMeterRegistration" and the MeterId is null. \r\n            Example: 1 SME 01 63000000 or 6300000',
    }),
  ),
})
  .annotate({ description: 'Container class for the register realtime API API' })
  .annotate({ identifier: 'RegisterRealtimeApiData' })

export type RegisterRealtimeApiData = Schema.Schema.Type<typeof RegisterRealtimeApiDataSchema>

export const SwitchConfigurationContainerSchema = Schema.Struct({
  CanSwitchOff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag if the switch can be turned off or is always on.',
    }),
  ),
  Number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of the phase. (e.g. 1 for Phase L1)',
    }),
  ),
})
  .annotate({ description: 'The configuration for a phase switch' })
  .annotate({ identifier: 'SwitchConfigurationContainer' })

export type SwitchConfigurationContainer = Schema.Schema.Type<
  typeof SwitchConfigurationContainerSchema
>

export const SmartMeDeviceConfigurationContainerSchema = Schema.Struct({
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
    Schema.Boolean.annotate({
      description: 'Enables or disables Modbus TCP (if the meter supports it).',
    }),
  ),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device' })),
  InputConfiguration: Schema.optionalKey(
    Schema.Array(InputConfigurationContainerSchema).annotate({
      description: 'The configuration for the intput outputs',
    }),
  ),
  OutputConfiguration: Schema.optionalKey(
    Schema.Array(OutputConfigurationContainerSchema).annotate({
      description: 'The configuration for the external outputs',
    }),
  ),
  ShowReactiveEnergy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Shows the reactive energy values (if the meter supports it).',
    }),
  ),
  SwitchConfiguration: Schema.optionalKey(
    Schema.Array(SwitchConfigurationContainerSchema).annotate({
      description: 'The configuration for the phase switches',
    }),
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
})
  .annotate({ description: 'API Container class for the meter configuration' })
  .annotate({ identifier: 'SmartMeDeviceConfigurationContainer' })

export type SmartMeDeviceConfigurationContainer = Schema.Schema.Type<
  typeof SmartMeDeviceConfigurationContainerSchema
>

export const SubUserDataSchema = Schema.Struct({
  AccessEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end date. until this date the user has access' }),
  ),
  AccessTimeStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start date. From this date the user has access' }),
  ),
  Email: Schema.optionalKey(Schema.String.annotate({ description: 'The Email adress' })),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the user' })),
  NewPassword: Schema.optionalKey(
    Schema.String.annotate({ description: 'If set this is used a new password' }),
  ),
  PermissionLevel: Schema.optionalKey(
    Schema.Literals(['SelectedFolderAndSubfoldersMeters', 'SelectedFolderOnly']).annotate({
      description: 'The permission level of the user',
    }),
  ),
  Username: Schema.optionalKey(Schema.String.annotate({ description: 'The username' })),
})
  .annotate({ description: 'Container data for the sub user' })
  .annotate({ identifier: 'SubUserData' })

export type SubUserData = Schema.Schema.Type<typeof SubUserDataSchema>

type UserType = {
  ChildUsers?: readonly UserType[]
  Email?: string
  Id?: number
  IdAsString?: string
  IsAdmin?: boolean
  Permissions?: readonly string[]
  Username?: string
}

export const UserSchema: Schema.Codec<UserType, unknown> = Schema.Struct({
  ChildUsers: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => UserSchema)).annotate({
      description: 'The Users created by this users.',
    }),
  ),
  Email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The EMail Address of the User' }),
  ),
  Id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the User' }),
  ),
  IdAsString: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user as string' }),
  ),
  IsAdmin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag if this User is an Admin User' }),
  ),
  Permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Additional Permissions' }),
  ),
  Username: Schema.optionalKey(Schema.String.annotate({ description: 'The Username of the User' })),
})
  .annotate({ description: 'Container Class for the Web API' })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const VMeterToActivateSchema = Schema.Struct({
  SerialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Serialnumber of the Meter to activate.' }),
  ),
})
  .annotate({ description: 'Actives a virtual Meter' })
  .annotate({ identifier: 'VMeterToActivate' })

export type VMeterToActivate = Schema.Schema.Type<typeof VMeterToActivateSchema>

export const VMeterToDeactivateSchema = Schema.Struct({
  ID: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Virtual meter to deactivate' }),
  ),
})
  .annotate({ description: 'Deactivates a virtual Meter' })
  .annotate({ identifier: 'VMeterToDeactivate' })

export type VMeterToDeactivate = Schema.Schema.Type<typeof VMeterToDeactivateSchema>

export const ValueDataSchema = Schema.Struct({
  Obis: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Obis code of this value. \r\n            A description you can find here:\r\n            http://wiki.smart-me.com/index.php/Obis_codes',
    }),
  ),
  Value: Schema.optionalKey(Schema.Number.annotate({ description: 'The Value' })),
})
  .annotate({ description: 'API Container for a (Device) Value' })
  .annotate({ identifier: 'ValueData' })

export type ValueData = Schema.Schema.Type<typeof ValueDataSchema>

export const ValuesDataSchema = Schema.Struct({
  Date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The Date of the Value' }),
  ),
  DeviceId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the device' })),
  Values: Schema.optionalKey(Schema.Array(ValueDataSchema).annotate({ description: 'All values' })),
})
  .annotate({ description: 'API Container for a Meter Value' })
  .annotate({ identifier: 'ValuesData' })

export type ValuesData = Schema.Schema.Type<typeof ValuesDataSchema>

export const VirtualTariffSchema = Schema.Struct({
  Factor: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Says how many of the active power is used in this tariff. This is calculated from the last meter values.',
    }),
  ),
  Id: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.Literals(['Battery', 'Solar', 'Normal'])),
  Unit: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Counter Value of this tariff' }),
  ),
}).annotate({ identifier: 'VirtualTariff' })

export type VirtualTariff = Schema.Schema.Type<typeof VirtualTariffSchema>

export const VirtualTariffConsumptionDataSchema = Schema.Struct({
  Consumption: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The consumption (e.g. kWh) of this tariff' }),
  ),
  Currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency of the price' }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Name of this virtual tariff' }),
  ),
  Price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The price of the energy in this timerange' }),
  ),
  TariffType: Schema.optionalKey(
    Schema.Literals(['Battery', 'Solar', 'Normal']).annotate({
      description: 'The type of the virtual tariff (e.g. solar)',
    }),
  ),
})
  .annotate({ description: 'Container class for the virtual tariff consumption' })
  .annotate({ identifier: 'VirtualTariffConsumptionData' })

export type VirtualTariffConsumptionData = Schema.Schema.Type<
  typeof VirtualTariffConsumptionDataSchema
>

export const VirtualTariffsOfFolderSchema = Schema.Struct({
  Date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The DateTime (UTC) of this virtual tarfifs', readOnly: true }),
  ),
  FolderId: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of this folder', readOnly: true }),
  ),
  VirtualTariffs: Schema.optionalKey(
    Schema.Array(VirtualTariffSchema).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'VirtualTariffsOfFolder' })

export type VirtualTariffsOfFolder = Schema.Schema.Type<typeof VirtualTariffsOfFolderSchema>

export const BasicSecurityScheme = {
  description: 'Basic HTTP Authentication',
  scheme: 'basic',
  type: 'http',
}
