import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessTokenToPutSchema = v.pipe(
  v.partial(
    v.object({
      CardId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the Card'),
      ),
      UserId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
)

export type AccessTokenToPut = v.InferOutput<typeof AccessTokenToPutSchema>

export const ActionInformationSchema = v.pipe(
  v.partial(
    v.object({
      ActionType: v.pipe(
        v.picklist(['OnOffAction', 'AnalogAction']),
        v.description('The Type of this action.'),
      ),
      MaxValue: v.pipe(
        v.number(),
        v.description('The maximum value of this action (e.g. for an AnalogAction)'),
      ),
      MinValue: v.pipe(
        v.number(),
        v.description('The minimum value of this action (e.g. for an AnalogAction)'),
      ),
      Name: v.pipe(v.string(), v.description('The Name of this action')),
      ObisCode: v.pipe(
        v.string(),
        v.description('The Obis Code of this action. This is used as ID.'),
      ),
    }),
  ),
  v.description('The Information about an Action of a device'),
)

export type ActionInformation = v.InferOutput<typeof ActionInformationSchema>

export const ActionToPostItemSchema = v.pipe(
  v.partial(
    v.object({
      ObisCode: v.pipe(v.string(), v.description('The ObisCode (ID) of the Action')),
      Value: v.pipe(v.number(), v.description('The Value to Post')),
    }),
  ),
  v.description('Container class for an action item'),
)

export type ActionToPostItem = v.InferOutput<typeof ActionToPostItemSchema>

export const ActionToPostSchema = v.pipe(
  v.partial(
    v.object({
      Actions: v.pipe(
        v.array(ActionToPostItemSchema),
        v.description('List with all Actions for this device'),
      ),
      DeviceID: v.pipe(v.string(), v.description('The ID of the Device')),
    }),
  ),
  v.description('Container Class for an action to post'),
)

export type ActionToPost = v.InferOutput<typeof ActionToPostSchema>

export const AdditionalDeviceInformationSchema = v.pipe(
  v.partial(
    v.object({
      AdditionalMeterSerialNumber: v.pipe(
        v.string(),
        v.description(
          'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
        ),
      ),
      FirmwareVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Firmware Version of a Meter'),
      ),
      HardwareVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Hardware Version of a Meter.'),
      ),
      ID: v.pipe(v.string(), v.description('The ID of the device')),
      NetworkConnection: v.pipe(
        v.string(),
        v.description(
          'The mode how the device is connected to the network. Valid values are:\r\n            wifi, gprs, ltecatm1, ltenbiot, meshmobile, meshwifi',
        ),
      ),
      NetworkConnectionRSSI: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The connection RSSI value (0 is bad, 100 is best)'),
      ),
    }),
  ),
  v.description('Additional Information For a device'),
)

export type AdditionalDeviceInformation = v.InferOutput<typeof AdditionalDeviceInformationSchema>

export const AutoExportSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ExportFormat: v.pipe(v.string(), v.description('The export format')),
      ExportInterval: v.pipe(
        v.picklist([
          'NoExport',
          'Hourly',
          'Daily',
          'Weekly',
          'Monthly',
          'QuaterYearly',
          'HalfYearly',
          'Yearly',
        ]),
        v.description('The export interval of the auto export'),
      ),
      MeterPointId: v.pipe(v.string(), v.description('The meter point id set by the user')),
      UploadType: v.pipe(v.string(), v.description('The upload type')),
    }),
  ),
  v.description('Settings for the auto export functionality of a meter'),
)

export type AutoExportSettings = v.InferOutput<typeof AutoExportSettingsSchema>

export const CustomDeviceValuesSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(v.string(), v.description('The Name of the Value.')),
      Value: v.pipe(v.number(), v.description('The Value')),
    }),
  ),
  v.description('Container Class for the Custom Device Values'),
)

export type CustomDeviceValues = v.InferOutput<typeof CustomDeviceValuesSchema>

export const CustomDeviceToPostSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(v.string(), v.description('The ID of the device')),
      Name: v.pipe(v.string(), v.description('The Name of the Device')),
      Serial: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
        v.description('The Date of the Value (in UTC). If this is null the Server Time is used.'),
      ),
      Values: v.pipe(
        v.array(CustomDeviceValuesSchema),
        v.description('The Values of the custom Device'),
      ),
    }),
  ),
  v.description('Container Class for the Web API'),
)

export type CustomDeviceToPost = v.InferOutput<typeof CustomDeviceToPostSchema>

export const DeviceSchema = v.pipe(
  v.partial(
    v.object({
      ActivePower: v.pipe(v.number(), v.description('The Actvie Power or current flow rate')),
      ActivePowerL1: v.pipe(v.number(), v.description('The Actvie Power Phase L1')),
      ActivePowerL2: v.pipe(v.number(), v.description('The Actvie Power Phase L2')),
      ActivePowerL3: v.pipe(v.number(), v.description('The Actvie Power Phase L3')),
      ActivePowerUnit: v.pipe(v.string(), v.description('The Unit of the Active Power Value')),
      ActiveTariff: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Number of the Active Tariff'),
      ),
      AdditionalMeterSerialNumber: v.pipe(
        v.string(),
        v.description(
          'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
        ),
      ),
      AnalogOutput1: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The analog output number 1 (PWM signal) (0 - 32183)'),
      ),
      AnalogOutput2: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The analog output number 2 (PWM signal) (0 - 32183)'),
      ),
      ChargingStationState: v.pipe(
        v.picklist([
          'Booting',
          'ReadyNoCarConnected',
          'ReadyCarConnected',
          'StartedWaitForCar',
          'Charging',
          'Installation',
          'Authorize',
          'Offline',
        ]),
        v.description(
          'The state of a pico charging station. (Only available for pico charging stations)',
        ),
      ),
      CounterReading: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading (Total Energy used)'),
      ),
      CounterReadingExport: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading only export'),
      ),
      CounterReadingImport: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading only import'),
      ),
      CounterReadingT1: v.pipe(v.number(), v.description('The Meter Counter Reading Tariff 1')),
      CounterReadingT2: v.pipe(v.number(), v.description('The Meter Counter Reading Tariff 2')),
      CounterReadingT3: v.pipe(v.number(), v.description('The Meter Counter Reading Tariff 3')),
      CounterReadingT4: v.pipe(v.number(), v.description('The Meter Counter Reading Tariff 4')),
      CounterReadingUnit: v.pipe(v.string(), v.description('The Unit of the Counter Reading')),
      Current: v.pipe(v.number(), v.description('The Current (in A)')),
      CurrentL1: v.pipe(v.number(), v.description('The Current Phase L1 (in A)')),
      CurrentL2: v.pipe(v.number(), v.description('The Current Phase L2 (in A)')),
      CurrentL3: v.pipe(v.number(), v.description('The Current Phase L3 (in A)')),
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
      DigitalInput1: v.pipe(v.boolean(), v.description('The digital input number 1')),
      DigitalInput2: v.pipe(v.boolean(), v.description('The digital input number 2')),
      DigitalOutput1: v.pipe(v.boolean(), v.description('The digital output number 1')),
      DigitalOutput2: v.pipe(v.boolean(), v.description('The digital output number 2')),
      FamilyType: v.pipe(
        v.picklist([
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
        ]),
        v.description('The Family Type of the device.'),
      ),
      FlowRate: v.pipe(v.number(), v.description('The current flow rate (e.g. m3/h)')),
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
        v.description('The sub meter type (e.g. warmwater or coldwater)'),
      ),
      Name: v.pipe(v.string(), v.description('The Name of the Device')),
      PowerFactor: v.pipe(v.number(), v.description('The Power Factor (cos phi). Range: 0 - 1')),
      PowerFactorL1: v.pipe(
        v.number(),
        v.description('The Power Factor (cos phi) Phase L1. Range: 0 - 1'),
      ),
      PowerFactorL2: v.pipe(
        v.number(),
        v.description('The Power Factor (cos phi) Phase L2. Range: 0 - 1'),
      ),
      PowerFactorL3: v.pipe(
        v.number(),
        v.description('The Power Factor (cos phi) Phase L3. Range: 0 - 1'),
      ),
      Serial: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The Serial number'),
      ),
      SwitchOn: v.pipe(v.boolean(), v.description('Flag if the Switch is on on this device.')),
      SwitchPhaseL1On: v.pipe(
        v.boolean(),
        v.description('Flag if the Phase L1 is on on this device.'),
      ),
      SwitchPhaseL2On: v.pipe(
        v.boolean(),
        v.description('Flag if the Phase L2 is on on this device.'),
      ),
      SwitchPhaseL3On: v.pipe(
        v.boolean(),
        v.description('Flag if the Phase L3 is on on this device.'),
      ),
      Temperature: v.pipe(v.number(), v.description('The Temperature (in degree celsius)')),
      ValueDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time of last successful connection the the smart-me Cloud.'),
      ),
      Voltage: v.pipe(v.number(), v.description('The Voltage (in V)')),
      VoltageL1: v.pipe(v.number(), v.description('The Voltage Phase L1 (in V)')),
      VoltageL2: v.pipe(v.number(), v.description('The Voltage Phase L2 (in V)')),
      VoltageL3: v.pipe(v.number(), v.description('The Voltage Phase L3 (in V)')),
    }),
  ),
  v.description('Container Class for the Web API'),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceInPastSchema = v.pipe(
  v.partial(
    v.object({
      CounterReading: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading (Total Energy used)'),
      ),
      CounterReadingExport: v.pipe(v.number(), v.description('The Meter Counter Reading Export')),
      CounterReadingExportT1: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading Export Tariff 1'),
      ),
      CounterReadingExportT2: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading Export Tariff 2'),
      ),
      CounterReadingExportT3: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading Export Tariff 3'),
      ),
      CounterReadingExportT4: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading Export Tariff 4'),
      ),
      CounterReadingImport: v.pipe(v.number(), v.description('The Meter Counter Reading Import')),
      CounterReadingImportT1: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading Import Tariff 1'),
      ),
      CounterReadingImportT2: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading Import Tariff 2'),
      ),
      CounterReadingImportT3: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading Import Tariff 3'),
      ),
      CounterReadingImportT4: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading Import Tariff 4'),
      ),
      CounterReadingT1: v.pipe(v.number(), v.description('The Meter Counter Reading Tariff 1')),
      CounterReadingT2: v.pipe(v.number(), v.description('The Meter Counter Reading Tariff 2')),
      CounterReadingT3: v.pipe(v.number(), v.description('The Meter Counter Reading Tariff 3')),
      CounterReadingT4: v.pipe(v.number(), v.description('The Meter Counter Reading Tariff 4')),
      CounterReadingUnit: v.pipe(v.string(), v.description('The Unit of the Counter Reading')),
      Date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The Date of the Values'),
      ),
      Id: v.pipe(v.string(), v.description('The ID of the device')),
      Serial: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The Serial number'),
      ),
    }),
  ),
  v.description('Container Class for the Web API. Conatinas the MeterValues in the Past'),
)

export type DeviceInPast = v.InferOutput<typeof DeviceInPastSchema>

export const DeviceToPostSchema = v.pipe(
  v.partial(
    v.object({
      ActivePower: v.pipe(
        v.number(),
        v.description('The Active Power or current flow rate. In kW or m3/h'),
      ),
      CounterReading: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading (Total Energy used) in kWh or m3.'),
      ),
      CounterReadingExport: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading only export'),
      ),
      CounterReadingExportT1: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading only export (Tariff 1)'),
      ),
      CounterReadingExportT2: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading only export (Tariff 2)'),
      ),
      CounterReadingT1: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading Tariff 1 in kWh or m3.'),
      ),
      CounterReadingT2: v.pipe(
        v.number(),
        v.description('The Meter Counter Reading Tariff 2 in kWh or m3.'),
      ),
      Current: v.pipe(v.number(), v.description('The Current (in A)')),
      CurrentL1: v.pipe(v.number(), v.description('The Current Phase L1 (in A)')),
      CurrentL2: v.pipe(v.number(), v.description('The Current Phase L2 (in A)')),
      CurrentL3: v.pipe(v.number(), v.description('The Current Phase L3 (in A)')),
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
      DigitalInput1: v.pipe(v.boolean(), v.description('The digital input number 1')),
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
      PowerFactor: v.pipe(v.number(), v.description('The Power Factor (cos phi). Range: 0 - 1')),
      PowerFactorL1: v.pipe(
        v.number(),
        v.description('The Power Factor (cos phi) Phase L1. Range: 0 - 1'),
      ),
      PowerFactorL2: v.pipe(
        v.number(),
        v.description('The Power Factor (cos phi) Phase L2. Range: 0 - 1'),
      ),
      PowerFactorL3: v.pipe(
        v.number(),
        v.description('The Power Factor (cos phi) Phase L3. Range: 0 - 1'),
      ),
      Serial: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The Serial number'),
      ),
      Temperature: v.pipe(v.number(), v.description('The Temperature (in degree celsius)')),
      ValueDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The Date of the Value (in UTC). If this is null the Server Time is used.'),
      ),
      Voltage: v.pipe(v.number(), v.description('The Voltage (in V)')),
      VoltageL1: v.pipe(v.number(), v.description('The Voltage Phase L1 (in V)')),
      VoltageL2: v.pipe(v.number(), v.description('The Voltage Phase L2 (in V)')),
      VoltageL3: v.pipe(v.number(), v.description('The Voltage Phase L3 (in V)')),
    }),
  ),
  v.description('Container Class for the Web API'),
)

export type DeviceToPost = v.InferOutput<typeof DeviceToPostSchema>

export const FolderDataSchema = v.pipe(
  v.partial(
    v.object({
      ElectricityCounterValue: v.pipe(
        v.number(),
        v.description('The Counter values for electricity (kWh)'),
      ),
      ElectricityPower: v.pipe(v.number(), v.description('The Power for electricity (kW)')),
      GasCounterValue: v.pipe(v.number(), v.description('The Counter values for Gas (m3)')),
      GasFlowRate: v.pipe(v.number(), v.description('The Flow Rate for Gas (m3/h)')),
      HeatCounterValue: v.pipe(v.number(), v.description('The Counter values for Heat (kWh)')),
      HeatPower: v.pipe(v.number(), v.description('The Power for Heat (kW)')),
      WaterCounterValue: v.pipe(v.number(), v.description('The Counter values for Water (m3)')),
      WaterFlowRate: v.pipe(v.number(), v.description('The Flow Rate for Water (m3/h)')),
    }),
  ),
  v.description('Container class for the folder API'),
)

export type FolderData = v.InferOutput<typeof FolderDataSchema>

type FolderMenuItemType = {
  AutoExportSettings?: v.InferOutput<typeof AutoExportSettingsSchema> | undefined
  Children?: FolderMenuItemType[] | undefined
  Description?: string | undefined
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
    | undefined
  Icon?: string | undefined
  Id?: string | undefined
  MeterSerialNumber?: string | undefined
  Name?: string | undefined
  UserId?: string | undefined
}

export const FolderMenuItemSchema: v.GenericSchema<FolderMenuItemType> = v.pipe(
  v.partial(
    v.object({
      AutoExportSettings: AutoExportSettingsSchema,
      Children: v.pipe(
        v.array(v.lazy(() => FolderMenuItemSchema)),
        v.description('Children folder menu items (sub folder menu items)'),
      ),
      Description: v.pipe(v.string(), v.description('The Description of the folder')),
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
      Icon: v.pipe(v.string(), v.description('The path to the Icon of this folder')),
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
        v.description('The ID of the user of this folder (only for foldertype user)'),
      ),
    }),
  ),
  v.description('A folder menu item'),
)

export type FolderMenuItem = v.InferOutput<typeof FolderMenuItemSchema>

export const FolderMenuConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      BrowserTimeZoneName: v.pipe(
        v.string(),
        v.description('The time zone name taken from the browser'),
      ),
      BrowserUtcTime: v.pipe(v.string(), v.description('The UTC time taken from the browser')),
      Items: v.array(FolderMenuItemSchema),
    }),
  ),
  v.description("Container Class for the Web API representing a folder menu and it's items"),
)

export type FolderMenuConfiguration = v.InferOutput<typeof FolderMenuConfigurationSchema>

export const FolderSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.pipe(v.string(), v.description('The Description of the folder or meter')),
      Enable: v.pipe(
        v.boolean(),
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
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The serial number (meter only)'),
      ),
      UseableForVirtualBillingMeters: v.pipe(
        v.boolean(),
        v.description('Flag if the meter is usable for virtual billing meters (e.g. washroom)'),
      ),
      ValueCorrection: v.pipe(v.number(), v.description('The value correction on this meter')),
      ValueCorrectionParentFolder: v.pipe(
        v.number(),
        v.description('The value correction on all parent folders. but not on the meter itself'),
      ),
      VisualizationName: v.pipe(
        v.string(),
        v.description('The name of the visualization of the folder'),
      ),
    }),
  ),
  v.description('Container for the folder settings'),
)

export type FolderSettings = v.InferOutput<typeof FolderSettingsSchema>

export const InputConfigurationContainerSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(v.string(), v.description('The Name of the Input')),
      Number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of the Input. (1 for Input 1)'),
      ),
      OffText: v.pipe(v.string(), v.description('The visualization text for an OFF action')),
      OnText: v.pipe(v.string(), v.description('The visualization text for an ON action')),
      Type: v.pipe(
        v.picklist(['TariffInput', 'DigitalInput']),
        v.description('The Type of the output'),
      ),
    }),
  ),
  v.description('Configuration for the input of a meter (digital inputs)'),
)

export type InputConfigurationContainer = v.InferOutput<typeof InputConfigurationContainerSchema>

export const InputInformationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(v.string(), v.description('The Name of the Input')),
      Number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Number of this Input. Use this as ID to switch it on or off.'),
      ),
    }),
  ),
  v.description('Informations about the Inputs of a Meter or Folder'),
)

export type InputInformation = v.InferOutput<typeof InputInformationSchema>

export const MBusDataSchema = v.partial(
  v.object({
    Date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The Date of the M-BUS Telegram Readout (in UTC). If this is null the Server Time is used.',
      ),
    ),
    Telegram: v.pipe(
      v.string(),
      v.description(
        'The M-BUS Telegram as Hex string. \r\n            Example: 68 1F 1F 68 08 02 72 78 56 34 12 24 40 01 07 55 00 00 00 03 13 15 31 00 DA 02 3B 13 01 8B 60 04 37 18 02 18 16',
      ),
    ),
  }),
)

export type MBusData = v.InferOutput<typeof MBusDataSchema>

export const OutputInformationSchema = v.pipe(
  v.partial(
    v.object({
      ActionType: v.pipe(
        v.picklist(['OnOffAction', 'AnalogAction']),
        v.description('The type of the Output'),
      ),
      Name: v.pipe(v.string(), v.description('The Name of the Output')),
      Number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Number of this Output. Use this as ID to switch it on or off.'),
      ),
      ObisCode: v.pipe(v.string(), v.description('The Obis Code for this Output')),
    }),
  ),
  v.description('Informations about the Outputs of a Meter or Folder'),
)

export type OutputInformation = v.InferOutput<typeof OutputInformationSchema>

export const MeterFolderInformationSchema = v.pipe(
  v.partial(
    v.object({
      CommunicationModuleFirmwareVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Version of the Communication Module (if exists)'),
      ),
      CommunicationModuleHardwareVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Version of the Communication Module (if exists)'),
      ),
      FirmwareVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Firmware Version of a Meter'),
      ),
      HardwareVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Hardware Version of a Meter.'),
      ),
      InputInformations: v.pipe(
        v.array(InputInformationSchema),
        v.description('Informations about the available Inputs'),
      ),
      IsFolder: v.pipe(v.boolean(), v.description("Flag if it's a Folder or a Meter")),
      Name: v.pipe(v.string(), v.description('Name of the Meter or Folder')),
      OutputInformations: v.pipe(
        v.array(OutputInformationSchema),
        v.description('Informations about the available Outputs'),
      ),
    }),
  ),
  v.description('Container Class for the Web API'),
)

export type MeterFolderInformation = v.InferOutput<typeof MeterFolderInformationSchema>

export const MeterFolderInformationToPostSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(v.string(), v.description('The ID of the device or folder')),
      Name: v.pipe(v.string(), v.description('Name of the Meter or Folder')),
    }),
  ),
  v.description('Container for a Meter or Folder Information to Post'),
)

export type MeterFolderInformationToPost = v.InferOutput<typeof MeterFolderInformationToPostSchema>

export const ObjectSchema = v.partial(v.object({}))

export type Object = v.InferOutput<typeof ObjectSchema>

export const OutputConfigurationContainerSchema = v.pipe(
  v.partial(
    v.object({
      DigitalOutputNoConnectionAction: v.pipe(
        v.picklist(['Nothing', 'TurnOff', 'TurnOn', 'SetPwmValue']),
        v.description('The Action when the device has lost the connection'),
      ),
      Name: v.pipe(v.string(), v.description('The Name of the Output')),
      Number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of the Output. (1 for Output 1, 2 for Output 2)'),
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
  v.description('Configuration for the outputs of a meter (analog/digital outputs)'),
)

export type OutputConfigurationContainer = v.InferOutput<typeof OutputConfigurationContainerSchema>

export const PicoChargingDataSchema = v.pipe(
  v.partial(
    v.object({
      ActiveChargingEnergy: v.pipe(
        v.number(),
        v.description('The energy used by this active charging (in kWh)'),
      ),
      ActiveChargingPower: v.pipe(
        v.number(),
        v.description('The power of the active charging (in kW)'),
      ),
      ConnectionMode: v.pipe(
        v.picklist([
          'NetworkToCloudConnectionMode_NoConnection',
          'NetworkToCloudConnectionMode_DirectWiFiConnection',
          'NetworkToCloudConnectionMode_GPRSConnection',
          'NetworkToCloudConnectionMode_NBIotConnection',
          'NetworkToCloudConnectionMode_LteCatM1Connection',
          'NetworkToCloudConnectionMode_MeshWiFiConnection',
          'NetworkToCloudConnectionMode_MeshMobileConnection',
        ]),
        v.description('The mode how this station is connected to the cloud'),
      ),
      Duration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The duration of this charging in seconds'),
      ),
      LastWarningOrError: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The last warning or error of the station. This message is only shown if the warning or error happend in the last 5 minutes.',
        ),
      ),
      LastWarningOrErrorMessage: v.pipe(
        v.string(),
        v.description('The message of the last warning or error of the station.'),
      ),
      LastWarningOrErrorTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the LastWarningOrError happend'),
      ),
      LoadSheddingState: v.pipe(
        v.picklist(['MaxCurrent', 'HalfCurrent', 'MinCurrent', 'NoCurrent']),
        v.description(
          'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
        ),
      ),
      LoadmanagementGroupName: v.pipe(
        v.string(),
        v.description(
          'The name of the loadmanagement group. Or string.empty if the station is not in a group',
        ),
      ),
      MaxAllowedChargingCurrent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max allowed charging current in A'),
      ),
      MaxDynamicCurrent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
        ),
      ),
      MaxLoadmanagementGroupCurrent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Max. current of the loadmanagement group of this station (if there is any) in A',
        ),
      ),
      MaxStationCurrent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max. current of the station in A'),
      ),
      MinStationCurrent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Min. current of the station in A'),
      ),
      State: v.pipe(
        v.picklist([
          'Booting',
          'ReadyNoCarConnected',
          'ReadyCarConnected',
          'StartedWaitForCar',
          'Charging',
          'Installation',
          'Authorize',
          'Offline',
        ]),
        v.description('The state of the charging station'),
        v.metadata({ readOnly: true }),
      ),
      ValueDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date of this values'),
      ),
    }),
  ),
  v.description('Container class for the pico charging station API'),
)

export type PicoChargingData = v.InferOutput<typeof PicoChargingDataSchema>

export const PicoChargingHistoryDataSchema = v.pipe(
  v.partial(
    v.object({
      Duration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The duration in seconds'),
      ),
      EnergyUsed: v.pipe(v.number(), v.description('The energy used (in kWh)')),
      StartTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The starttime of the charging (in UTC)'),
      ),
    }),
  ),
  v.description('Api container for the charging station history'),
)

export type PicoChargingHistoryData = v.InferOutput<typeof PicoChargingHistoryDataSchema>

export const PicoLoadmanagementGroupDtoSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(v.string(), v.description('The ID of the loadmanagement group')),
      MaxCurrent: v.pipe(v.number(), v.description('The max current of this loadmanagement group')),
      Name: v.pipe(v.string(), v.description('The name of the station')),
      NumberOfStations: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of assigned stations'),
      ),
    }),
  ),
  v.description('DTO for the pico loadmanagement group'),
)

export type PicoLoadmanagementGroupDto = v.InferOutput<typeof PicoLoadmanagementGroupDtoSchema>

export const PicoSettingsDtoSchema = v.pipe(
  v.partial(
    v.object({
      AuthenticationType: v.pipe(
        v.picklist(['None', 'Backend']),
        v.description('The authentication type'),
      ),
      CarIdDetection: v.pipe(v.boolean(), v.description('Flag if the car id detection is enabled')),
      DisplayBrightness: v.pipe(
        v.string(),
        v.description('The Brightness of the LCD Matrix display. 0 = minimum, 255 = maximum'),
      ),
      DnsName: v.pipe(v.string(), v.description("The DNS name of the pico's internal ip")),
      FixCableLockEnable: v.pipe(
        v.boolean(),
        v.description('Enable the fix lock of the charging cable'),
      ),
      IdleImageUrl: v.pipe(v.string(), v.description('The url of the idle image')),
      InternalIp: v.pipe(v.string(), v.description('The internal IP address')),
      LoadmanagementGroupId: v.pipe(
        v.string(),
        v.description('The ID of the loadmanagement group'),
      ),
      MaxCurrent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The max current of this station (in A)'),
      ),
      MinCurrent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The max current of this station (in A)'),
      ),
      ModbusTcp: v.pipe(v.boolean(), v.description('Flag if ModbusTcp is enabled')),
      Name: v.pipe(v.string(), v.description('The name of the station')),
      SerialNumber: v.pipe(v.string(), v.description('The Serial number of the station')),
    }),
  ),
  v.description('DTO for the pico charging station settings'),
)

export type PicoSettingsDto = v.InferOutput<typeof PicoSettingsDtoSchema>

export const RegisterRealtimeApiDataSchema = v.pipe(
  v.partial(
    v.object({
      ApiUrl: v.pipe(
        v.string(),
        v.description('The URL of your endpoint. To this endpoint all the values are send to.'),
      ),
      BasicAuthPassword: v.pipe(
        v.string(),
        v.description('The Password (basic auth) of your endpoint. Leave empty of none.'),
      ),
      BasicAuthUsername: v.pipe(
        v.string(),
        v.description('The Username (basic auth) of your endpoint. Leave empty of none.'),
      ),
      Id: v.pipe(v.string(), v.description('The ID of the registration')),
      MeterId: v.pipe(
        v.string(),
        v.description(
          'The ID of the Meter. Just used if the RegistrationType is "SingleMeterRegistration".',
        ),
      ),
      RegistrationType: v.pipe(
        v.picklist(['Disabled', 'SingleMeterRegistration', 'UserRegistration']),
        v.description('The Type of this registration (per meter, per user, ...)'),
      ),
      SerialNumber: v.pipe(
        v.string(),
        v.description(
          'The serial number of the Meter. Just used if the RegistrationType is "SingleMeterRegistration" and the MeterId is null. \r\n            Example: 1 SME 01 63000000 or 6300000',
        ),
      ),
    }),
  ),
  v.description('Container class for the register realtime API API'),
)

export type RegisterRealtimeApiData = v.InferOutput<typeof RegisterRealtimeApiDataSchema>

export const SwitchConfigurationContainerSchema = v.pipe(
  v.partial(
    v.object({
      CanSwitchOff: v.pipe(
        v.boolean(),
        v.description('Flag if the switch can be turned off or is always on.'),
      ),
      Number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of the phase. (e.g. 1 for Phase L1)'),
      ),
    }),
  ),
  v.description('The configuration for a phase switch'),
)

export type SwitchConfigurationContainer = v.InferOutput<typeof SwitchConfigurationContainerSchema>

export const SmartMeDeviceConfigurationContainerSchema = v.pipe(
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
        v.boolean(),
        v.description('Enables or disables Modbus TCP (if the meter supports it).'),
      ),
      Id: v.pipe(v.string(), v.description('The ID of the device')),
      InputConfiguration: v.pipe(
        v.array(InputConfigurationContainerSchema),
        v.description('The configuration for the intput outputs'),
      ),
      OutputConfiguration: v.pipe(
        v.array(OutputConfigurationContainerSchema),
        v.description('The configuration for the external outputs'),
      ),
      ShowReactiveEnergy: v.pipe(
        v.boolean(),
        v.description('Shows the reactive energy values (if the meter supports it).'),
      ),
      SwitchConfiguration: v.pipe(
        v.array(SwitchConfigurationContainerSchema),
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
)

export type SmartMeDeviceConfigurationContainer = v.InferOutput<
  typeof SmartMeDeviceConfigurationContainerSchema
>

export const SubUserDataSchema = v.pipe(
  v.partial(
    v.object({
      AccessEndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date. until this date the user has access'),
      ),
      AccessTimeStartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date. From this date the user has access'),
      ),
      Email: v.pipe(v.string(), v.description('The Email adress')),
      Id: v.pipe(v.string(), v.description('The ID of the user')),
      NewPassword: v.pipe(v.string(), v.description('If set this is used a new password')),
      PermissionLevel: v.pipe(
        v.picklist(['SelectedFolderAndSubfoldersMeters', 'SelectedFolderOnly']),
        v.description('The permission level of the user'),
      ),
      Username: v.pipe(v.string(), v.description('The username')),
    }),
  ),
  v.description('Container data for the sub user'),
)

export type SubUserData = v.InferOutput<typeof SubUserDataSchema>

type UserType = {
  ChildUsers?: UserType[] | undefined
  Email?: string | undefined
  Id?: number | undefined
  IdAsString?: string | undefined
  IsAdmin?: boolean | undefined
  Permissions?: string[] | undefined
  Username?: string | undefined
}

export const UserSchema: v.GenericSchema<UserType> = v.pipe(
  v.partial(
    v.object({
      ChildUsers: v.pipe(
        v.array(v.lazy(() => UserSchema)),
        v.description('The Users created by this users.'),
      ),
      Email: v.pipe(v.string(), v.description('The EMail Address of the User')),
      Id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the User'),
      ),
      IdAsString: v.pipe(v.string(), v.description('The ID of the user as string')),
      IsAdmin: v.pipe(v.boolean(), v.description('Flag if this User is an Admin User')),
      Permissions: v.pipe(v.array(v.string()), v.description('Additional Permissions')),
      Username: v.pipe(v.string(), v.description('The Username of the User')),
    }),
  ),
  v.description('Container Class for the Web API'),
)

export type User = v.InferOutput<typeof UserSchema>

export const VMeterToActivateSchema = v.pipe(
  v.partial(
    v.object({
      SerialNumber: v.pipe(v.string(), v.description('The Serialnumber of the Meter to activate.')),
    }),
  ),
  v.description('Actives a virtual Meter'),
)

export type VMeterToActivate = v.InferOutput<typeof VMeterToActivateSchema>

export const VMeterToDeactivateSchema = v.pipe(
  v.partial(
    v.object({
      ID: v.pipe(v.string(), v.description('The ID of the Virtual meter to deactivate')),
    }),
  ),
  v.description('Deactivates a virtual Meter'),
)

export type VMeterToDeactivate = v.InferOutput<typeof VMeterToDeactivateSchema>

export const ValueDataSchema = v.pipe(
  v.partial(
    v.object({
      Obis: v.pipe(
        v.string(),
        v.description(
          'The Obis code of this value. \r\n            A description you can find here:\r\n            http://wiki.smart-me.com/index.php/Obis_codes',
        ),
      ),
      Value: v.pipe(v.number(), v.description('The Value')),
    }),
  ),
  v.description('API Container for a (Device) Value'),
)

export type ValueData = v.InferOutput<typeof ValueDataSchema>

export const ValuesDataSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The Date of the Value'),
      ),
      DeviceId: v.pipe(v.string(), v.description('The ID of the device')),
      Values: v.pipe(v.array(ValueDataSchema), v.description('All values')),
    }),
  ),
  v.description('API Container for a Meter Value'),
)

export type ValuesData = v.InferOutput<typeof ValuesDataSchema>

export const VirtualTariffSchema = v.partial(
  v.object({
    Factor: v.pipe(
      v.number(),
      v.description(
        'Says how many of the active power is used in this tariff. This is calculated from the last meter values.',
      ),
    ),
    Id: v.string(),
    Name: v.string(),
    Type: v.picklist(['Battery', 'Solar', 'Normal']),
    Unit: v.string(),
    Value: v.pipe(v.number(), v.description('The Counter Value of this tariff')),
  }),
)

export type VirtualTariff = v.InferOutput<typeof VirtualTariffSchema>

export const VirtualTariffConsumptionDataSchema = v.pipe(
  v.partial(
    v.object({
      Consumption: v.pipe(v.number(), v.description('The consumption (e.g. kWh) of this tariff')),
      Currency: v.pipe(v.string(), v.description('The currency of the price')),
      Name: v.pipe(v.string(), v.description('The Name of this virtual tariff')),
      Price: v.pipe(v.number(), v.description('The price of the energy in this timerange')),
      TariffType: v.pipe(
        v.picklist(['Battery', 'Solar', 'Normal']),
        v.description('The type of the virtual tariff (e.g. solar)'),
      ),
    }),
  ),
  v.description('Container class for the virtual tariff consumption'),
)

export type VirtualTariffConsumptionData = v.InferOutput<typeof VirtualTariffConsumptionDataSchema>

export const VirtualTariffsOfFolderSchema = v.partial(
  v.object({
    Date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The DateTime (UTC) of this virtual tarfifs'),
      v.metadata({ readOnly: true }),
    ),
    FolderId: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Name: v.pipe(
      v.string(),
      v.description('The name of this folder'),
      v.metadata({ readOnly: true }),
    ),
    VirtualTariffs: v.pipe(v.array(VirtualTariffSchema), v.metadata({ readOnly: true })),
  }),
)

export type VirtualTariffsOfFolder = v.InferOutput<typeof VirtualTariffsOfFolderSchema>

export const BasicSecurityScheme = {
  description: 'Basic HTTP Authentication',
  scheme: 'basic',
  type: 'http',
}

export const putApiAccessTokenHandler = defineHandler({
  form: v.pipe(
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
  json: AccessTokenToPutSchema,
  response: v.string(),
})

export const getApiAccountLoginHandler = defineHandler({ response: ObjectSchema })

export const postApiAccountLoginHandler = defineHandler({ response: ObjectSchema })

export const postApiActionsHandler = defineHandler({
  form: v.pipe(
    v.partial(
      v.object({
        Actions: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    ObisCode: v.pipe(v.string(), v.description('The ObisCode (ID) of the Action')),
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
  json: ActionToPostSchema,
})

export const getApiActionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(ActionInformationSchema),
})

export const getApiAdditionalDeviceInformationIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AdditionalDeviceInformationSchema,
})

export const getApiCustomDeviceHandler = defineHandler({
  response: v.array(CustomDeviceToPostSchema),
})

export const postApiCustomDeviceHandler = defineHandler({
  form: v.pipe(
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
          v.description('The Date of the Value (in UTC). If this is null the Server Time is used.'),
        ),
        Values: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  json: CustomDeviceToPostSchema,
  response: CustomDeviceToPostSchema,
})

export const getApiCustomDeviceIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CustomDeviceToPostSchema,
})

export const getApiDeviceBySerialHandler = defineHandler({
  query: v.object({
    serial: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: DeviceSchema,
})

export const getApiDevicesHandler = defineHandler({ response: v.array(DeviceSchema) })

export const postApiDevicesHandler = defineHandler({
  form: v.pipe(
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
          v.description('The Date of the Value (in UTC). If this is null the Server Time is used.'),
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
  json: DeviceToPostSchema,
  response: DeviceToPostSchema,
})

export const getApiDevicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DeviceSchema,
})

export const putApiDevicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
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
  response: ObjectSchema,
})

export const getApiDevicesByEnergyHandler = defineHandler({
  query: v.object({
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
  response: v.array(DeviceSchema),
})

export const getApiDevicesBySubTypeHandler = defineHandler({
  query: v.object({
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
  response: v.array(DeviceSchema),
})

export const getApiFastSendDeviceValuesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getApiFolderIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: FolderDataSchema,
})

export const getApiFolderMenuHandler = defineHandler({
  query: v.partial(v.object({ filter: v.string() })),
  response: FolderMenuConfigurationSchema,
})

export const postApiFolderMenuHandler = defineHandler({
  form: v.pipe(
    v.partial(
      v.object({
        BrowserTimeZoneName: v.pipe(
          v.string(),
          v.description('The time zone name taken from the browser'),
        ),
        BrowserUtcTime: v.pipe(v.string(), v.description('The UTC time taken from the browser')),
        Items: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
                  Description: v.pipe(v.string(), v.description('The Description of the folder')),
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
                  Icon: v.pipe(v.string(), v.description('The path to the Icon of this folder')),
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
                    v.description('The ID of the user of this folder (only for foldertype user)'),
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
  json: FolderMenuConfigurationSchema,
})

export const getApiHealthHandler = defineHandler({ response: ObjectSchema })

export const postApiMBusHandler = defineHandler({
  form: MBusDataSchema,
  json: MBusDataSchema,
  response: ObjectSchema,
})

export const postApiMeterFolderInformationHandler = defineHandler({
  form: MeterFolderInformationToPostSchema,
  json: MeterFolderInformationToPostSchema,
})

export const getApiMeterFolderInformationIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MeterFolderInformationSchema,
})

export const getApiMeterValuesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  response: DeviceInPastSchema,
})

export const getApiRegisterForRealtimeApiHandler = defineHandler({
  response: v.array(RegisterRealtimeApiDataSchema),
})

export const postApiRegisterForRealtimeApiHandler = defineHandler({
  form: RegisterRealtimeApiDataSchema,
  json: RegisterRealtimeApiDataSchema,
})

export const deleteApiRegisterForRealtimeApiIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postApiSmartMeDeviceConfigurationHandler = defineHandler({
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    Name: v.pipe(v.string(), v.description('The Name of the Input')),
                    Number: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The number of the Output. (1 for Output 1, 2 for Output 2)'),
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
                v.description('Configuration for the outputs of a meter (analog/digital outputs)'),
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
  json: SmartMeDeviceConfigurationContainerSchema,
})

export const getApiSmartMeDeviceConfigurationIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SmartMeDeviceConfigurationContainerSchema,
})

export const postApiSubUserHandler = defineHandler({
  form: SubUserDataSchema,
  json: SubUserDataSchema,
})

export const getApiSubUserIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SubUserDataSchema,
})

export const deleteApiSubUserIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getApiUserHandler = defineHandler({ response: UserSchema })

export const deleteApiUserHandler = defineHandler({ response: ObjectSchema })

export const getApiValuesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ValuesDataSchema,
})

export const getApiValuesInPastIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  response: ValuesDataSchema,
})

export const getApiValuesInPastMultipleIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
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
  response: v.array(ValuesDataSchema),
})

export const getApiVirtualBillingMeterActiveHandler = defineHandler({
  response: v.array(DeviceSchema),
})

export const postApiVirtualBillingMeterActiveHandler = defineHandler({
  form: VMeterToActivateSchema,
  json: VMeterToActivateSchema,
  response: DeviceSchema,
})

export const postApiVirtualBillingMeterDeactivateHandler = defineHandler({
  form: VMeterToDeactivateSchema,
  json: VMeterToDeactivateSchema,
  response: ObjectSchema,
})

export const getApiVirtualBillingMetersHandler = defineHandler({ response: v.array(DeviceSchema) })

export const getApiVirtualMeterCalculateFormulaHandler = defineHandler({
  query: v.object({ formula: v.string() }),
  response: DeviceSchema,
})

export const getApiVirtualTariffHandler = defineHandler({
  response: v.array(VirtualTariffsOfFolderSchema),
})

export const getApiVirtualTariffIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: VirtualTariffsOfFolderSchema,
})

export const getApiVirtualTariffConsumptionHandler = defineHandler({
  query: v.object({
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
  response: v.array(VirtualTariffConsumptionDataSchema),
})

export const getApiVirtualTariffsForPropertyIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(VirtualTariffsOfFolderSchema),
})

export const getApiVirtualTariffsStatusForPropertyIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.string(),
})

export const postApiFolderAssignHandler = defineHandler({
  query: v.object({ source: v.string(), target: v.string() }),
})

export const getApiFolderSettingsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: FolderSettingsSchema,
})

export const postApiFolderSettingsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  form: v.pipe(
    v.partial(
      v.object({
        Description: v.pipe(v.string(), v.description('The Description of the folder or meter')),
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
          v.description('Flag if the meter is usable for virtual billing meters (e.g. washroom)'),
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
          v.description('The value correction on all parent folders. but not on the meter itself'),
        ),
        VisualizationName: v.pipe(
          v.string(),
          v.description('The name of the visualization of the folder'),
        ),
      }),
    ),
    v.description('Container for the folder settings'),
  ),
  json: FolderSettingsSchema,
  response: FolderMenuItemSchema,
})

export const deleteApiFolderSettingsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postApiFolderUserAssignHandler = defineHandler({
  query: v.object({ source: v.string(), target: v.string(), oldFolder: v.string() }),
})

export const deleteApiFolderUserAssignHandler = defineHandler({
  query: v.object({ source: v.string(), target: v.string() }),
})

export const getApiOauthAuthorizeHandler = defineHandler({
  query: v.object({
    client_id: v.string(),
    redirect_uri: v.string(),
    state: v.string(),
    scope: v.optional(v.string()),
    client_secret: v.optional(v.string()),
  }),
  response: ObjectSchema,
})

export const postApiOauthAuthorizeHandler = defineHandler({
  query: v.object({
    client_id: v.string(),
    redirect_uri: v.string(),
    state: v.string(),
    scope: v.optional(v.string()),
    client_secret: v.optional(v.string()),
  }),
  response: ObjectSchema,
})

export const getApiPicoHandler = defineHandler({ response: v.array(DeviceSchema) })

export const getApiPicoChargingIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PicoChargingDataSchema,
})

export const getApiPicoHistoryIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(PicoChargingHistoryDataSchema),
})

export const getApiPicoLoadmanagementgroupHandler = defineHandler({
  response: v.array(PicoLoadmanagementGroupDtoSchema),
})

export const postApiPicoLoadmanagementgroupCurrentSerialHandler = defineHandler({
  param: v.object({
    serial: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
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
  response: ObjectSchema,
})

export const getApiPicoLoadmanagementgroupIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PicoLoadmanagementGroupDtoSchema,
})

export const getApiPicoSettingsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PicoSettingsDtoSchema,
})

export const postApiPicoTryenablecablelockIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ObjectSchema,
})
