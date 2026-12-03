import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccessTokenToPutSchema = type({
  'CardId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the Card'),
  'UserId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the User. The credentials provided must have permission to edit the user.\r\n            If no ID is provided, the user in the credentials is taken.',
    ),
})
  .describe('Container Class for the Put action of an Access Token')
  .configure({ ref: 'AccessTokenToPut' })

export type AccessTokenToPut = typeof AccessTokenToPutSchema.infer

export const ActionInformationSchema = type({
  'ActionType?': type("'OnOffAction' | 'AnalogAction'").describe('The Type of this action.'),
  'MaxValue?': type('number').describe(
    'The maximum value of this action (e.g. for an AnalogAction)',
  ),
  'MinValue?': type('number').describe(
    'The minimum value of this action (e.g. for an AnalogAction)',
  ),
  'Name?': type('string').describe('The Name of this action'),
  'ObisCode?': type('string').describe('The Obis Code of this action. This is used as ID.'),
})
  .describe('The Information about an Action of a device')
  .configure({ ref: 'ActionInformation' })

export type ActionInformation = typeof ActionInformationSchema.infer

export const ActionToPostItemSchema = type({
  'ObisCode?': type('string').describe('The ObisCode (ID) of the Action'),
  'Value?': type('number').describe('The Value to Post'),
})
  .describe('Container class for an action item')
  .configure({ ref: 'ActionToPostItem' })

export type ActionToPostItem = typeof ActionToPostItemSchema.infer

export const ActionToPostSchema = type({
  'Actions?': type(ActionToPostItemSchema)
    .array()
    .describe('List with all Actions for this device'),
  'DeviceID?': type('string').describe('The ID of the Device'),
})
  .describe('Container Class for an action to post')
  .configure({ ref: 'ActionToPost' })

export type ActionToPost = typeof ActionToPostSchema.infer

export const AdditionalDeviceInformationSchema = type({
  'AdditionalMeterSerialNumber?': type('string').describe(
    'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
  ),
  'FirmwareVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Firmware Version of a Meter',
  ),
  'HardwareVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Hardware Version of a Meter.',
  ),
  'ID?': type('string').describe('The ID of the device'),
  'NetworkConnection?': type('string').describe(
    'The mode how the device is connected to the network. Valid values are:\r\n            wifi, gprs, ltecatm1, ltenbiot, meshmobile, meshwifi',
  ),
  'NetworkConnectionRSSI?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The connection RSSI value (0 is bad, 100 is best)'),
})
  .describe('Additional Information For a device')
  .configure({ ref: 'AdditionalDeviceInformation' })

export type AdditionalDeviceInformation = typeof AdditionalDeviceInformationSchema.infer

export const AutoExportSettingsSchema = type({
  'ExportFormat?': type('string').describe('The export format'),
  'ExportInterval?': type(
    "'NoExport' | 'Hourly' | 'Daily' | 'Weekly' | 'Monthly' | 'QuaterYearly' | 'HalfYearly' | 'Yearly'",
  ).describe('The export interval of the auto export'),
  'MeterPointId?': type('string').describe('The meter point id set by the user'),
  'UploadType?': type('string').describe('The upload type'),
})
  .describe('Settings for the auto export functionality of a meter')
  .configure({ ref: 'AutoExportSettings' })

export type AutoExportSettings = typeof AutoExportSettingsSchema.infer

export const CustomDeviceValuesSchema = type({
  'Name?': type('string').describe('The Name of the Value.'),
  'Value?': type('number').describe('The Value'),
})
  .describe('Container Class for the Custom Device Values')
  .configure({ ref: 'CustomDeviceValues' })

export type CustomDeviceValues = typeof CustomDeviceValuesSchema.infer

export const CustomDeviceToPostSchema = type({
  'Id?': type('string').describe('The ID of the device'),
  'Name?': type('string').describe('The Name of the Device'),
  'Serial?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Serial number'),
  'ValueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The Date of the Value (in UTC). If this is null the Server Time is used.'),
  'Values?': type(CustomDeviceValuesSchema).array().describe('The Values of the custom Device'),
})
  .describe('Container Class for the Web API')
  .configure({ ref: 'CustomDeviceToPost' })

export type CustomDeviceToPost = typeof CustomDeviceToPostSchema.infer

export const DeviceSchema = type({
  'ActivePower?': type('number').describe('The Actvie Power or current flow rate'),
  'ActivePowerL1?': type('number').describe('The Actvie Power Phase L1'),
  'ActivePowerL2?': type('number').describe('The Actvie Power Phase L2'),
  'ActivePowerL3?': type('number').describe('The Actvie Power Phase L3'),
  'ActivePowerUnit?': type('string').describe('The Unit of the Active Power Value'),
  'ActiveTariff?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Number of the Active Tariff',
  ),
  'AdditionalMeterSerialNumber?': type('string').describe(
    'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
  ),
  'AnalogOutput1?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The analog output number 1 (PWM signal) (0 - 32183)',
  ),
  'AnalogOutput2?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The analog output number 2 (PWM signal) (0 - 32183)',
  ),
  'ChargingStationState?': type(
    "'Booting' | 'ReadyNoCarConnected' | 'ReadyCarConnected' | 'StartedWaitForCar' | 'Charging' | 'Installation' | 'Authorize' | 'Offline'",
  ).describe('The state of a pico charging station. (Only available for pico charging stations)'),
  'CounterReading?': type('number').describe('The Meter Counter Reading (Total Energy used)'),
  'CounterReadingExport?': type('number').describe('The Meter Counter Reading only export'),
  'CounterReadingImport?': type('number').describe('The Meter Counter Reading only import'),
  'CounterReadingT1?': type('number').describe('The Meter Counter Reading Tariff 1'),
  'CounterReadingT2?': type('number').describe('The Meter Counter Reading Tariff 2'),
  'CounterReadingT3?': type('number').describe('The Meter Counter Reading Tariff 3'),
  'CounterReadingT4?': type('number').describe('The Meter Counter Reading Tariff 4'),
  'CounterReadingUnit?': type('string').describe('The Unit of the Counter Reading'),
  'Current?': type('number').describe('The Current (in A)'),
  'CurrentL1?': type('number').describe('The Current Phase L1 (in A)'),
  'CurrentL2?': type('number').describe('The Current Phase L2 (in A)'),
  'CurrentL3?': type('number').describe('The Current Phase L3 (in A)'),
  'DeviceEnergyType?': type(
    "'MeterTypeUnknown' | 'MeterTypeElectricity' | 'MeterTypeWater' | 'MeterTypeGas' | 'MeterTypeHeat' | 'MeterTypeHCA' | 'MeterTypeAllMeters' | 'MeterTypeTemperature' | 'MeterTypeMBusGateway' | 'MeterTypeRS485Gateway' | 'MeterTypeCustomDevice' | 'MeterTypeCompressedAir' | 'MeterTypeSolarLog' | 'MeterTypeVirtualMeter' | 'MeterTypeWMBusGateway'",
  ).describe('The Energy Type of this device'),
  'DigitalInput1?': type('boolean').describe('The digital input number 1'),
  'DigitalInput2?': type('boolean').describe('The digital input number 2'),
  'DigitalOutput1?': type('boolean').describe('The digital output number 1'),
  'DigitalOutput2?': type('boolean').describe('The digital output number 2'),
  'FamilyType?': type
    .enumerated(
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
    )
    .describe('The Family Type of the device.'),
  'FlowRate?': type('number').describe('The current flow rate (e.g. m3/h)'),
  'Id?': type('string').describe('The ID of the device'),
  'MeterSubType?': type(
    "'MeterSubTypeUnknown' | 'MeterSubTypeCold' | 'MeterSubTypeHeat' | 'MeterSubTypeChargingStation' | 'MeterSubTypeElectricity' | 'MeterSubTypeWater' | 'MeterSubTypeGas' | 'MeterSubTypeElectricityHeat' | 'MeterSubTypeTemperature' | 'MeterSubTypeVirtualBattery'",
  ).describe('The sub meter type (e.g. warmwater or coldwater)'),
  'Name?': type('string').describe('The Name of the Device'),
  'PowerFactor?': type('number').describe('The Power Factor (cos phi). Range: 0 - 1'),
  'PowerFactorL1?': type('number').describe('The Power Factor (cos phi) Phase L1. Range: 0 - 1'),
  'PowerFactorL2?': type('number').describe('The Power Factor (cos phi) Phase L2. Range: 0 - 1'),
  'PowerFactorL3?': type('number').describe('The Power Factor (cos phi) Phase L3. Range: 0 - 1'),
  'Serial?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Serial number'),
  'SwitchOn?': type('boolean').describe('Flag if the Switch is on on this device.'),
  'SwitchPhaseL1On?': type('boolean').describe('Flag if the Phase L1 is on on this device.'),
  'SwitchPhaseL2On?': type('boolean').describe('Flag if the Phase L2 is on on this device.'),
  'SwitchPhaseL3On?': type('boolean').describe('Flag if the Phase L3 is on on this device.'),
  'Temperature?': type('number').describe('The Temperature (in degree celsius)'),
  'ValueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time of last successful connection the the smart-me Cloud.'),
  'Voltage?': type('number').describe('The Voltage (in V)'),
  'VoltageL1?': type('number').describe('The Voltage Phase L1 (in V)'),
  'VoltageL2?': type('number').describe('The Voltage Phase L2 (in V)'),
  'VoltageL3?': type('number').describe('The Voltage Phase L3 (in V)'),
})
  .describe('Container Class for the Web API')
  .configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const DeviceInPastSchema = type({
  'CounterReading?': type('number').describe('The Meter Counter Reading (Total Energy used)'),
  'CounterReadingExport?': type('number').describe('The Meter Counter Reading Export'),
  'CounterReadingExportT1?': type('number').describe('The Meter Counter Reading Export Tariff 1'),
  'CounterReadingExportT2?': type('number').describe('The Meter Counter Reading Export Tariff 2'),
  'CounterReadingExportT3?': type('number').describe('The Meter Counter Reading Export Tariff 3'),
  'CounterReadingExportT4?': type('number').describe('The Meter Counter Reading Export Tariff 4'),
  'CounterReadingImport?': type('number').describe('The Meter Counter Reading Import'),
  'CounterReadingImportT1?': type('number').describe('The Meter Counter Reading Import Tariff 1'),
  'CounterReadingImportT2?': type('number').describe('The Meter Counter Reading Import Tariff 2'),
  'CounterReadingImportT3?': type('number').describe('The Meter Counter Reading Import Tariff 3'),
  'CounterReadingImportT4?': type('number').describe('The Meter Counter Reading Import Tariff 4'),
  'CounterReadingT1?': type('number').describe('The Meter Counter Reading Tariff 1'),
  'CounterReadingT2?': type('number').describe('The Meter Counter Reading Tariff 2'),
  'CounterReadingT3?': type('number').describe('The Meter Counter Reading Tariff 3'),
  'CounterReadingT4?': type('number').describe('The Meter Counter Reading Tariff 4'),
  'CounterReadingUnit?': type('string').describe('The Unit of the Counter Reading'),
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The Date of the Values'),
  'Id?': type('string').describe('The ID of the device'),
  'Serial?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Serial number'),
})
  .describe('Container Class for the Web API. Conatinas the MeterValues in the Past')
  .configure({ ref: 'DeviceInPast' })

export type DeviceInPast = typeof DeviceInPastSchema.infer

export const DeviceToPostSchema = type({
  'ActivePower?': type('number').describe('The Active Power or current flow rate. In kW or m3/h'),
  'CounterReading?': type('number').describe(
    'The Meter Counter Reading (Total Energy used) in kWh or m3.',
  ),
  'CounterReadingExport?': type('number').describe('The Meter Counter Reading only export'),
  'CounterReadingExportT1?': type('number').describe(
    'The Meter Counter Reading only export (Tariff 1)',
  ),
  'CounterReadingExportT2?': type('number').describe(
    'The Meter Counter Reading only export (Tariff 2)',
  ),
  'CounterReadingT1?': type('number').describe('The Meter Counter Reading Tariff 1 in kWh or m3.'),
  'CounterReadingT2?': type('number').describe('The Meter Counter Reading Tariff 2 in kWh or m3.'),
  'Current?': type('number').describe('The Current (in A)'),
  'CurrentL1?': type('number').describe('The Current Phase L1 (in A)'),
  'CurrentL2?': type('number').describe('The Current Phase L2 (in A)'),
  'CurrentL3?': type('number').describe('The Current Phase L3 (in A)'),
  'DeviceEnergyType?': type(
    "'MeterTypeUnknown' | 'MeterTypeElectricity' | 'MeterTypeWater' | 'MeterTypeGas' | 'MeterTypeHeat' | 'MeterTypeHCA' | 'MeterTypeAllMeters' | 'MeterTypeTemperature' | 'MeterTypeMBusGateway' | 'MeterTypeRS485Gateway' | 'MeterTypeCustomDevice' | 'MeterTypeCompressedAir' | 'MeterTypeSolarLog' | 'MeterTypeVirtualMeter' | 'MeterTypeWMBusGateway'",
  ).describe('The Energy Type of this device'),
  'DigitalInput1?': type('boolean').describe('The digital input number 1'),
  'Id?': type('string').describe('The ID of the device'),
  'MeterSubType?': type(
    "'MeterSubTypeUnknown' | 'MeterSubTypeCold' | 'MeterSubTypeHeat' | 'MeterSubTypeChargingStation' | 'MeterSubTypeElectricity' | 'MeterSubTypeWater' | 'MeterSubTypeGas' | 'MeterSubTypeElectricityHeat' | 'MeterSubTypeTemperature' | 'MeterSubTypeVirtualBattery'",
  ).describe('The Sub Type of this Meter.'),
  'Name?': type('string').describe('The Name of the Device'),
  'PowerFactor?': type('number').describe('The Power Factor (cos phi). Range: 0 - 1'),
  'PowerFactorL1?': type('number').describe('The Power Factor (cos phi) Phase L1. Range: 0 - 1'),
  'PowerFactorL2?': type('number').describe('The Power Factor (cos phi) Phase L2. Range: 0 - 1'),
  'PowerFactorL3?': type('number').describe('The Power Factor (cos phi) Phase L3. Range: 0 - 1'),
  'Serial?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Serial number'),
  'Temperature?': type('number').describe('The Temperature (in degree celsius)'),
  'ValueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The Date of the Value (in UTC). If this is null the Server Time is used.'),
  'Voltage?': type('number').describe('The Voltage (in V)'),
  'VoltageL1?': type('number').describe('The Voltage Phase L1 (in V)'),
  'VoltageL2?': type('number').describe('The Voltage Phase L2 (in V)'),
  'VoltageL3?': type('number').describe('The Voltage Phase L3 (in V)'),
})
  .describe('Container Class for the Web API')
  .configure({ ref: 'DeviceToPost' })

export type DeviceToPost = typeof DeviceToPostSchema.infer

export const FolderDataSchema = type({
  'ElectricityCounterValue?': type('number').describe('The Counter values for electricity (kWh)'),
  'ElectricityPower?': type('number').describe('The Power for electricity (kW)'),
  'GasCounterValue?': type('number').describe('The Counter values for Gas (m3)'),
  'GasFlowRate?': type('number').describe('The Flow Rate for Gas (m3/h)'),
  'HeatCounterValue?': type('number').describe('The Counter values for Heat (kWh)'),
  'HeatPower?': type('number').describe('The Power for Heat (kW)'),
  'WaterCounterValue?': type('number').describe('The Counter values for Water (m3)'),
  'WaterFlowRate?': type('number').describe('The Flow Rate for Water (m3/h)'),
})
  .describe('Container class for the folder API')
  .configure({ ref: 'FolderData' })

export type FolderData = typeof FolderDataSchema.infer

export const FolderMenuItemSchema = scope({
  AutoExportSettingsSchema: AutoExportSettingsSchema,
  FolderMenuItemSchema: [
    {
      'AutoExportSettings?': 'AutoExportSettingsSchema',
      'Children?': [
        'FolderMenuItemSchema[]',
        '@',
        'Children folder menu items (sub folder menu items)',
      ],
      'Description?': ['string', '@', 'The Description of the folder'],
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
      'Icon?': ['string', '@', 'The path to the Icon of this folder'],
      'Id?': ['string', '@', 'The id of the folder menu item'],
      'MeterSerialNumber?': [
        'string',
        '@',
        'The serial number if the folder menu item is a meter. \r\n            Serial number is handled as a string, as javascript on client side cannot handle long integers properly.',
      ],
      'Name?': ['string', '@', 'The Name of the item'],
      'UserId?': ['string', '@', 'The ID of the user of this folder (only for foldertype user)'],
    },
    '@',
    'A folder menu item',
  ],
})
  .export()
  .FolderMenuItemSchema.configure({ ref: 'FolderMenuItem' })

export type FolderMenuItem = typeof FolderMenuItemSchema.infer

export const FolderMenuConfigurationSchema = type({
  'BrowserTimeZoneName?': type('string').describe('The time zone name taken from the browser'),
  'BrowserUtcTime?': type('string').describe('The UTC time taken from the browser'),
  'Items?': type(FolderMenuItemSchema).array(),
})
  .describe("Container Class for the Web API representing a folder menu and it's items")
  .configure({ ref: 'FolderMenuConfiguration' })

export type FolderMenuConfiguration = typeof FolderMenuConfigurationSchema.infer

export const FolderSettingsSchema = type({
  'Description?': type('string').describe('The Description of the folder or meter'),
  'Enable?': type('boolean').describe('Flag if the meter is enabled (folder not supported yet)'),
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
  'SerialNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The serial number (meter only)'),
  'UseableForVirtualBillingMeters?': type('boolean').describe(
    'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
  ),
  'ValueCorrection?': type('number').describe('The value correction on this meter'),
  'ValueCorrectionParentFolder?': type('number').describe(
    'The value correction on all parent folders. but not on the meter itself',
  ),
  'VisualizationName?': type('string').describe('The name of the visualization of the folder'),
})
  .describe('Container for the folder settings')
  .configure({ ref: 'FolderSettings' })

export type FolderSettings = typeof FolderSettingsSchema.infer

export const InputConfigurationContainerSchema = type({
  'Name?': type('string').describe('The Name of the Input'),
  'Number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of the Input. (1 for Input 1)',
  ),
  'OffText?': type('string').describe('The visualization text for an OFF action'),
  'OnText?': type('string').describe('The visualization text for an ON action'),
  'Type?': type("'TariffInput' | 'DigitalInput'").describe('The Type of the output'),
})
  .describe('Configuration for the input of a meter (digital inputs)')
  .configure({ ref: 'InputConfigurationContainer' })

export type InputConfigurationContainer = typeof InputConfigurationContainerSchema.infer

export const InputInformationSchema = type({
  'Name?': type('string').describe('The Name of the Input'),
  'Number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Number of this Input. Use this as ID to switch it on or off.',
  ),
})
  .describe('Informations about the Inputs of a Meter or Folder')
  .configure({ ref: 'InputInformation' })

export type InputInformation = typeof InputInformationSchema.infer

export const MBusDataSchema = type({
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The Date of the M-BUS Telegram Readout (in UTC). If this is null the Server Time is used.',
  ),
  'Telegram?': type('string').describe(
    'The M-BUS Telegram as Hex string. \r\n            Example: 68 1F 1F 68 08 02 72 78 56 34 12 24 40 01 07 55 00 00 00 03 13 15 31 00 DA 02 3B 13 01 8B 60 04 37 18 02 18 16',
  ),
}).configure({ ref: 'MBusData' })

export type MBusData = typeof MBusDataSchema.infer

export const OutputInformationSchema = type({
  'ActionType?': type("'OnOffAction' | 'AnalogAction'").describe('The type of the Output'),
  'Name?': type('string').describe('The Name of the Output'),
  'Number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Number of this Output. Use this as ID to switch it on or off.',
  ),
  'ObisCode?': type('string').describe('The Obis Code for this Output'),
})
  .describe('Informations about the Outputs of a Meter or Folder')
  .configure({ ref: 'OutputInformation' })

export type OutputInformation = typeof OutputInformationSchema.infer

export const MeterFolderInformationSchema = type({
  'CommunicationModuleFirmwareVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The Version of the Communication Module (if exists)'),
  'CommunicationModuleHardwareVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The Version of the Communication Module (if exists)'),
  'FirmwareVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Firmware Version of a Meter',
  ),
  'HardwareVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Hardware Version of a Meter.',
  ),
  'InputInformations?': type(InputInformationSchema)
    .array()
    .describe('Informations about the available Inputs'),
  'IsFolder?': type('boolean').describe("Flag if it's a Folder or a Meter"),
  'Name?': type('string').describe('Name of the Meter or Folder'),
  'OutputInformations?': type(OutputInformationSchema)
    .array()
    .describe('Informations about the available Outputs'),
})
  .describe('Container Class for the Web API')
  .configure({ ref: 'MeterFolderInformation' })

export type MeterFolderInformation = typeof MeterFolderInformationSchema.infer

export const MeterFolderInformationToPostSchema = type({
  'Id?': type('string').describe('The ID of the device or folder'),
  'Name?': type('string').describe('Name of the Meter or Folder'),
})
  .describe('Container for a Meter or Folder Information to Post')
  .configure({ ref: 'MeterFolderInformationToPost' })

export type MeterFolderInformationToPost = typeof MeterFolderInformationToPostSchema.infer

export const ObjectSchema = type({}).configure({ ref: 'Object' })

export type Object = typeof ObjectSchema.infer

export const OutputConfigurationContainerSchema = type({
  'DigitalOutputNoConnectionAction?': type(
    "'Nothing' | 'TurnOff' | 'TurnOn' | 'SetPwmValue'",
  ).describe('The Action when the device has lost the connection'),
  'Name?': type('string').describe('The Name of the Output'),
  'Number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of the Output. (1 for Output 1, 2 for Output 2)',
  ),
  'S0PulseValue?': type("'PulseValue1000Kwh' | 'PulseValue10000Kwh'").describe(
    'The S0 Pulse Value',
  ),
  'Type?': type(
    "'ImpulseOutputActiveEnergy' | 'ImpulseOutputActiveEnergyImport' | 'ImpulseOutputActiveEnergyExport' | 'ImpulseOutputReactiveEnergy' | 'DigitalOutput' | 'AnalogPwmSignalOutput' | 'Disabled'",
  ).describe('The Type of the output'),
})
  .describe('Configuration for the outputs of a meter (analog/digital outputs)')
  .configure({ ref: 'OutputConfigurationContainer' })

export type OutputConfigurationContainer = typeof OutputConfigurationContainerSchema.infer

export const PicoChargingDataSchema = type({
  'ActiveChargingEnergy?': type('number').describe(
    'The energy used by this active charging (in kWh)',
  ),
  'ActiveChargingPower?': type('number').describe('The power of the active charging (in kW)'),
  'ConnectionMode?': type(
    "'NetworkToCloudConnectionMode_NoConnection' | 'NetworkToCloudConnectionMode_DirectWiFiConnection' | 'NetworkToCloudConnectionMode_GPRSConnection' | 'NetworkToCloudConnectionMode_NBIotConnection' | 'NetworkToCloudConnectionMode_LteCatM1Connection' | 'NetworkToCloudConnectionMode_MeshWiFiConnection' | 'NetworkToCloudConnectionMode_MeshMobileConnection'",
  ).describe('The mode how this station is connected to the cloud'),
  'Duration?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The duration of this charging in seconds',
  ),
  'LastWarningOrError?': type
    .enumerated(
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
    )
    .describe(
      'The last warning or error of the station. This message is only shown if the warning or error happend in the last 5 minutes.',
    ),
  'LastWarningOrErrorMessage?': type('string').describe(
    'The message of the last warning or error of the station.',
  ),
  'LastWarningOrErrorTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the LastWarningOrError happend'),
  'LoadSheddingState?': type("'MaxCurrent' | 'HalfCurrent' | 'MinCurrent' | 'NoCurrent'").describe(
    'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
  ),
  'LoadmanagementGroupName?': type('string').describe(
    'The name of the loadmanagement group. Or string.empty if the station is not in a group',
  ),
  'MaxAllowedChargingCurrent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Max allowed charging current in A'),
  'MaxDynamicCurrent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
  ),
  'MaxLoadmanagementGroupCurrent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Max. current of the loadmanagement group of this station (if there is any) in A'),
  'MaxStationCurrent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Max. current of the station in A'),
  'MinStationCurrent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Min. current of the station in A'),
  'State?': type(
    "'Booting' | 'ReadyNoCarConnected' | 'ReadyCarConnected' | 'StartedWaitForCar' | 'Charging' | 'Installation' | 'Authorize' | 'Offline'",
  ).describe('The state of the charging station'),
  'ValueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date of this values'),
})
  .describe('Container class for the pico charging station API')
  .configure({ ref: 'PicoChargingData' })

export type PicoChargingData = typeof PicoChargingDataSchema.infer

export const PicoChargingHistoryDataSchema = type({
  'Duration?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The duration in seconds',
  ),
  'EnergyUsed?': type('number').describe('The energy used (in kWh)'),
  'StartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The starttime of the charging (in UTC)'),
})
  .describe('Api container for the charging station history')
  .configure({ ref: 'PicoChargingHistoryData' })

export type PicoChargingHistoryData = typeof PicoChargingHistoryDataSchema.infer

export const PicoLoadmanagementGroupDtoSchema = type({
  'Id?': type('string').describe('The ID of the loadmanagement group'),
  'MaxCurrent?': type('number').describe('The max current of this loadmanagement group'),
  'Name?': type('string').describe('The name of the station'),
  'NumberOfStations?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of assigned stations'),
})
  .describe('DTO for the pico loadmanagement group')
  .configure({ ref: 'PicoLoadmanagementGroupDto' })

export type PicoLoadmanagementGroupDto = typeof PicoLoadmanagementGroupDtoSchema.infer

export const PicoSettingsDtoSchema = type({
  'AuthenticationType?': type("'None' | 'Backend'").describe('The authentication type'),
  'CarIdDetection?': type('boolean').describe('Flag if the car id detection is enabled'),
  'DisplayBrightness?': type('string').describe(
    'The Brightness of the LCD Matrix display. 0 = minimum, 255 = maximum',
  ),
  'DnsName?': type('string').describe("The DNS name of the pico's internal ip"),
  'FixCableLockEnable?': type('boolean').describe('Enable the fix lock of the charging cable'),
  'IdleImageUrl?': type('string').describe('The url of the idle image'),
  'InternalIp?': type('string').describe('The internal IP address'),
  'LoadmanagementGroupId?': type('string').describe('The ID of the loadmanagement group'),
  'MaxCurrent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max current of this station (in A)',
  ),
  'MinCurrent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The max current of this station (in A)',
  ),
  'ModbusTcp?': type('boolean').describe('Flag if ModbusTcp is enabled'),
  'Name?': type('string').describe('The name of the station'),
  'SerialNumber?': type('string').describe('The Serial number of the station'),
})
  .describe('DTO for the pico charging station settings')
  .configure({ ref: 'PicoSettingsDto' })

export type PicoSettingsDto = typeof PicoSettingsDtoSchema.infer

export const RegisterRealtimeApiDataSchema = type({
  'ApiUrl?': type('string').describe(
    'The URL of your endpoint. To this endpoint all the values are send to.',
  ),
  'BasicAuthPassword?': type('string').describe(
    'The Password (basic auth) of your endpoint. Leave empty of none.',
  ),
  'BasicAuthUsername?': type('string').describe(
    'The Username (basic auth) of your endpoint. Leave empty of none.',
  ),
  'Id?': type('string').describe('The ID of the registration'),
  'MeterId?': type('string').describe(
    'The ID of the Meter. Just used if the RegistrationType is "SingleMeterRegistration".',
  ),
  'RegistrationType?': type("'Disabled' | 'SingleMeterRegistration' | 'UserRegistration'").describe(
    'The Type of this registration (per meter, per user, ...)',
  ),
  'SerialNumber?': type('string').describe(
    'The serial number of the Meter. Just used if the RegistrationType is "SingleMeterRegistration" and the MeterId is null. \r\n            Example: 1 SME 01 63000000 or 6300000',
  ),
})
  .describe('Container class for the register realtime API API')
  .configure({ ref: 'RegisterRealtimeApiData' })

export type RegisterRealtimeApiData = typeof RegisterRealtimeApiDataSchema.infer

export const SwitchConfigurationContainerSchema = type({
  'CanSwitchOff?': type('boolean').describe(
    'Flag if the switch can be turned off or is always on.',
  ),
  'Number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of the phase. (e.g. 1 for Phase L1)',
  ),
})
  .describe('The configuration for a phase switch')
  .configure({ ref: 'SwitchConfigurationContainer' })

export type SwitchConfigurationContainer = typeof SwitchConfigurationContainerSchema.infer

export const SmartMeDeviceConfigurationContainerSchema = type({
  'DeviceEncryptionKey?': type('string').describe(
    'The encryption key used to decrypt messages received from an external meter (used only for the smart-me modules)',
  ),
  'DevicePinCode?': type('string').describe(
    'PIN code to enter on a external meter (e.g. for the FNN meters)',
  ),
  'DnsUpdateState?': type("'NoUpdate' | 'DnsUpdatePublicIp' | 'DnsUpdateInternalIp'").describe(
    'Configuration of the dynamic DNS service. More information: http://wiki.smart-me.com/index.php/Dynamisches_DNS',
  ),
  'EnableModbusTcp?': type('boolean').describe(
    'Enables or disables Modbus TCP (if the meter supports it).',
  ),
  'Id?': type('string').describe('The ID of the device'),
  'InputConfiguration?': type(InputConfigurationContainerSchema)
    .array()
    .describe('The configuration for the intput outputs'),
  'OutputConfiguration?': type(OutputConfigurationContainerSchema)
    .array()
    .describe('The configuration for the external outputs'),
  'ShowReactiveEnergy?': type('boolean').describe(
    'Shows the reactive energy values (if the meter supports it).',
  ),
  'SwitchConfiguration?': type(SwitchConfigurationContainerSchema)
    .array()
    .describe('The configuration for the phase switches'),
  'UploadInterval?': type(
    "'UploadInterval_1s' | 'UploadInterval_5s' | 'UploadInterval_10s' | 'UploadInterval_30s' | 'UploadInterval_60s' | 'UploadInterval_5min' | 'UploadInterval_15min' | 'UploadInterval_30min' | 'UploadInterval_60min' | 'UploadInterval_6h' | 'UploadInterval_12h' | 'UploadInterval_24h'",
  ).describe(
    'Number of seconds the device will upload the data. For smaller values maybe a professional license is needed.',
  ),
})
  .describe('API Container class for the meter configuration')
  .configure({ ref: 'SmartMeDeviceConfigurationContainer' })

export type SmartMeDeviceConfigurationContainer =
  typeof SmartMeDeviceConfigurationContainerSchema.infer

export const SubUserDataSchema = type({
  'AccessEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date. until this date the user has access'),
  'AccessTimeStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date. From this date the user has access'),
  'Email?': type('string').describe('The Email adress'),
  'Id?': type('string').describe('The ID of the user'),
  'NewPassword?': type('string').describe('If set this is used a new password'),
  'PermissionLevel?': type("'SelectedFolderAndSubfoldersMeters' | 'SelectedFolderOnly'").describe(
    'The permission level of the user',
  ),
  'Username?': type('string').describe('The username'),
})
  .describe('Container data for the sub user')
  .configure({ ref: 'SubUserData' })

export type SubUserData = typeof SubUserDataSchema.infer

export const UserSchema = scope({
  UserSchema: [
    {
      'ChildUsers?': ['UserSchema[]', '@', 'The Users created by this users.'],
      'Email?': ['string', '@', 'The EMail Address of the User'],
      'Id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ID of the User'),
      'IdAsString?': ['string', '@', 'The ID of the user as string'],
      'IsAdmin?': ['boolean', '@', 'Flag if this User is an Admin User'],
      'Permissions?': ['string[]', '@', 'Additional Permissions'],
      'Username?': ['string', '@', 'The Username of the User'],
    },
    '@',
    'Container Class for the Web API',
  ],
})
  .export()
  .UserSchema.configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const VMeterToActivateSchema = type({
  'SerialNumber?': type('string').describe('The Serialnumber of the Meter to activate.'),
})
  .describe('Actives a virtual Meter')
  .configure({ ref: 'VMeterToActivate' })

export type VMeterToActivate = typeof VMeterToActivateSchema.infer

export const VMeterToDeactivateSchema = type({
  'ID?': type('string').describe('The ID of the Virtual meter to deactivate'),
})
  .describe('Deactivates a virtual Meter')
  .configure({ ref: 'VMeterToDeactivate' })

export type VMeterToDeactivate = typeof VMeterToDeactivateSchema.infer

export const ValueDataSchema = type({
  'Obis?': type('string').describe(
    'The Obis code of this value. \r\n            A description you can find here:\r\n            http://wiki.smart-me.com/index.php/Obis_codes',
  ),
  'Value?': type('number').describe('The Value'),
})
  .describe('API Container for a (Device) Value')
  .configure({ ref: 'ValueData' })

export type ValueData = typeof ValueDataSchema.infer

export const ValuesDataSchema = type({
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The Date of the Value'),
  'DeviceId?': type('string').describe('The ID of the device'),
  'Values?': type(ValueDataSchema).array().describe('All values'),
})
  .describe('API Container for a Meter Value')
  .configure({ ref: 'ValuesData' })

export type ValuesData = typeof ValuesDataSchema.infer

export const VirtualTariffSchema = type({
  'Factor?': type('number').describe(
    'Says how many of the active power is used in this tariff. This is calculated from the last meter values.',
  ),
  'Id?': 'string',
  'Name?': 'string',
  'Type?': "'Battery' | 'Solar' | 'Normal'",
  'Unit?': 'string',
  'Value?': type('number').describe('The Counter Value of this tariff'),
}).configure({ ref: 'VirtualTariff' })

export type VirtualTariff = typeof VirtualTariffSchema.infer

export const VirtualTariffConsumptionDataSchema = type({
  'Consumption?': type('number').describe('The consumption (e.g. kWh) of this tariff'),
  'Currency?': type('string').describe('The currency of the price'),
  'Name?': type('string').describe('The Name of this virtual tariff'),
  'Price?': type('number').describe('The price of the energy in this timerange'),
  'TariffType?': type("'Battery' | 'Solar' | 'Normal'").describe(
    'The type of the virtual tariff (e.g. solar)',
  ),
})
  .describe('Container class for the virtual tariff consumption')
  .configure({ ref: 'VirtualTariffConsumptionData' })

export type VirtualTariffConsumptionData = typeof VirtualTariffConsumptionDataSchema.infer

export const VirtualTariffsOfFolderSchema = type({
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The DateTime (UTC) of this virtual tarfifs'),
  'FolderId?': 'string',
  'Name?': type('string').describe('The name of this folder'),
  'VirtualTariffs?': type(VirtualTariffSchema).array(),
}).configure({ ref: 'VirtualTariffsOfFolder' })

export type VirtualTariffsOfFolder = typeof VirtualTariffsOfFolderSchema.infer

export const BasicSecurityScheme = {
  description: 'Basic HTTP Authentication',
  scheme: 'basic',
  type: 'http',
}
