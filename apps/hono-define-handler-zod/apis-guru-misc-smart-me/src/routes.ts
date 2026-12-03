import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessTokenToPutSchema = z
  .object({
    CardId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the Card' })
      .exactOptional(),
    UserId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the User. The credentials provided must have permission to edit the user.\r\n            If no ID is provided, the user in the credentials is taken.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Container Class for the Put action of an Access Token' })

export type AccessTokenToPut = z.infer<typeof AccessTokenToPutSchema>

export const ActionInformationSchema = z
  .object({
    ActionType: z
      .enum(['OnOffAction', 'AnalogAction'])
      .meta({ description: 'The Type of this action.' })
      .exactOptional(),
    MaxValue: z
      .number()
      .meta({ description: 'The maximum value of this action (e.g. for an AnalogAction)' })
      .exactOptional(),
    MinValue: z
      .number()
      .meta({ description: 'The minimum value of this action (e.g. for an AnalogAction)' })
      .exactOptional(),
    Name: z.string().meta({ description: 'The Name of this action' }).exactOptional(),
    ObisCode: z
      .string()
      .meta({ description: 'The Obis Code of this action. This is used as ID.' })
      .exactOptional(),
  })
  .meta({ description: 'The Information about an Action of a device' })

export type ActionInformation = z.infer<typeof ActionInformationSchema>

export const ActionToPostItemSchema = z
  .object({
    ObisCode: z.string().meta({ description: 'The ObisCode (ID) of the Action' }).exactOptional(),
    Value: z.number().meta({ description: 'The Value to Post' }).exactOptional(),
  })
  .meta({ description: 'Container class for an action item' })

export type ActionToPostItem = z.infer<typeof ActionToPostItemSchema>

export const ActionToPostSchema = z
  .object({
    Actions: z
      .array(ActionToPostItemSchema)
      .meta({ description: 'List with all Actions for this device' })
      .exactOptional(),
    DeviceID: z.string().meta({ description: 'The ID of the Device' }).exactOptional(),
  })
  .meta({ description: 'Container Class for an action to post' })

export type ActionToPost = z.infer<typeof ActionToPostSchema>

export const AdditionalDeviceInformationSchema = z
  .object({
    AdditionalMeterSerialNumber: z
      .string()
      .meta({
        description:
          'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
      })
      .exactOptional(),
    FirmwareVersion: z
      .int32()
      .meta({ description: 'The Firmware Version of a Meter' })
      .exactOptional(),
    HardwareVersion: z
      .int32()
      .meta({ description: 'The Hardware Version of a Meter.' })
      .exactOptional(),
    ID: z.string().meta({ description: 'The ID of the device' }).exactOptional(),
    NetworkConnection: z
      .string()
      .meta({
        description:
          'The mode how the device is connected to the network. Valid values are:\r\n            wifi, gprs, ltecatm1, ltenbiot, meshmobile, meshwifi',
      })
      .exactOptional(),
    NetworkConnectionRSSI: z
      .int32()
      .meta({ description: 'The connection RSSI value (0 is bad, 100 is best)' })
      .exactOptional(),
  })
  .meta({ description: 'Additional Information For a device' })

export type AdditionalDeviceInformation = z.infer<typeof AdditionalDeviceInformationSchema>

export const AutoExportSettingsSchema = z
  .object({
    ExportFormat: z.string().meta({ description: 'The export format' }).exactOptional(),
    ExportInterval: z
      .enum([
        'NoExport',
        'Hourly',
        'Daily',
        'Weekly',
        'Monthly',
        'QuaterYearly',
        'HalfYearly',
        'Yearly',
      ])
      .meta({ description: 'The export interval of the auto export' })
      .exactOptional(),
    MeterPointId: z
      .string()
      .meta({ description: 'The meter point id set by the user' })
      .exactOptional(),
    UploadType: z.string().meta({ description: 'The upload type' }).exactOptional(),
  })
  .meta({ description: 'Settings for the auto export functionality of a meter' })

export type AutoExportSettings = z.infer<typeof AutoExportSettingsSchema>

export const CustomDeviceValuesSchema = z
  .object({
    Name: z.string().meta({ description: 'The Name of the Value.' }).exactOptional(),
    Value: z.number().meta({ description: 'The Value' }).exactOptional(),
  })
  .meta({ description: 'Container Class for the Custom Device Values' })

export type CustomDeviceValues = z.infer<typeof CustomDeviceValuesSchema>

export const CustomDeviceToPostSchema = z
  .object({
    Id: z.string().meta({ description: 'The ID of the device' }).exactOptional(),
    Name: z.string().meta({ description: 'The Name of the Device' }).exactOptional(),
    Serial: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Serial number' })
      .exactOptional(),
    ValueDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The Date of the Value (in UTC). If this is null the Server Time is used.',
      })
      .exactOptional(),
    Values: z
      .array(CustomDeviceValuesSchema)
      .meta({ description: 'The Values of the custom Device' })
      .exactOptional(),
  })
  .meta({ description: 'Container Class for the Web API' })

export type CustomDeviceToPost = z.infer<typeof CustomDeviceToPostSchema>

export const DeviceSchema = z
  .object({
    ActivePower: z
      .number()
      .meta({ description: 'The Actvie Power or current flow rate' })
      .exactOptional(),
    ActivePowerL1: z.number().meta({ description: 'The Actvie Power Phase L1' }).exactOptional(),
    ActivePowerL2: z.number().meta({ description: 'The Actvie Power Phase L2' }).exactOptional(),
    ActivePowerL3: z.number().meta({ description: 'The Actvie Power Phase L3' }).exactOptional(),
    ActivePowerUnit: z
      .string()
      .meta({ description: 'The Unit of the Active Power Value' })
      .exactOptional(),
    ActiveTariff: z
      .int32()
      .meta({ description: 'The Number of the Active Tariff' })
      .exactOptional(),
    AdditionalMeterSerialNumber: z
      .string()
      .meta({
        description:
          'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
      })
      .exactOptional(),
    AnalogOutput1: z
      .int32()
      .meta({ description: 'The analog output number 1 (PWM signal) (0 - 32183)' })
      .exactOptional(),
    AnalogOutput2: z
      .int32()
      .meta({ description: 'The analog output number 2 (PWM signal) (0 - 32183)' })
      .exactOptional(),
    ChargingStationState: z
      .enum([
        'Booting',
        'ReadyNoCarConnected',
        'ReadyCarConnected',
        'StartedWaitForCar',
        'Charging',
        'Installation',
        'Authorize',
        'Offline',
      ])
      .meta({
        description:
          'The state of a pico charging station. (Only available for pico charging stations)',
      })
      .exactOptional(),
    CounterReading: z
      .number()
      .meta({ description: 'The Meter Counter Reading (Total Energy used)' })
      .exactOptional(),
    CounterReadingExport: z
      .number()
      .meta({ description: 'The Meter Counter Reading only export' })
      .exactOptional(),
    CounterReadingImport: z
      .number()
      .meta({ description: 'The Meter Counter Reading only import' })
      .exactOptional(),
    CounterReadingT1: z
      .number()
      .meta({ description: 'The Meter Counter Reading Tariff 1' })
      .exactOptional(),
    CounterReadingT2: z
      .number()
      .meta({ description: 'The Meter Counter Reading Tariff 2' })
      .exactOptional(),
    CounterReadingT3: z
      .number()
      .meta({ description: 'The Meter Counter Reading Tariff 3' })
      .exactOptional(),
    CounterReadingT4: z
      .number()
      .meta({ description: 'The Meter Counter Reading Tariff 4' })
      .exactOptional(),
    CounterReadingUnit: z
      .string()
      .meta({ description: 'The Unit of the Counter Reading' })
      .exactOptional(),
    Current: z.number().meta({ description: 'The Current (in A)' }).exactOptional(),
    CurrentL1: z.number().meta({ description: 'The Current Phase L1 (in A)' }).exactOptional(),
    CurrentL2: z.number().meta({ description: 'The Current Phase L2 (in A)' }).exactOptional(),
    CurrentL3: z.number().meta({ description: 'The Current Phase L3 (in A)' }).exactOptional(),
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
    DigitalInput1: z.boolean().meta({ description: 'The digital input number 1' }).exactOptional(),
    DigitalInput2: z.boolean().meta({ description: 'The digital input number 2' }).exactOptional(),
    DigitalOutput1: z
      .boolean()
      .meta({ description: 'The digital output number 1' })
      .exactOptional(),
    DigitalOutput2: z
      .boolean()
      .meta({ description: 'The digital output number 2' })
      .exactOptional(),
    FamilyType: z
      .enum([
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
      ])
      .meta({ description: 'The Family Type of the device.' })
      .exactOptional(),
    FlowRate: z.number().meta({ description: 'The current flow rate (e.g. m3/h)' }).exactOptional(),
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
      .meta({ description: 'The sub meter type (e.g. warmwater or coldwater)' })
      .exactOptional(),
    Name: z.string().meta({ description: 'The Name of the Device' }).exactOptional(),
    PowerFactor: z
      .number()
      .meta({ description: 'The Power Factor (cos phi). Range: 0 - 1' })
      .exactOptional(),
    PowerFactorL1: z
      .number()
      .meta({ description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1' })
      .exactOptional(),
    PowerFactorL2: z
      .number()
      .meta({ description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1' })
      .exactOptional(),
    PowerFactorL3: z
      .number()
      .meta({ description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1' })
      .exactOptional(),
    Serial: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Serial number' })
      .exactOptional(),
    SwitchOn: z
      .boolean()
      .meta({ description: 'Flag if the Switch is on on this device.' })
      .exactOptional(),
    SwitchPhaseL1On: z
      .boolean()
      .meta({ description: 'Flag if the Phase L1 is on on this device.' })
      .exactOptional(),
    SwitchPhaseL2On: z
      .boolean()
      .meta({ description: 'Flag if the Phase L2 is on on this device.' })
      .exactOptional(),
    SwitchPhaseL3On: z
      .boolean()
      .meta({ description: 'Flag if the Phase L3 is on on this device.' })
      .exactOptional(),
    Temperature: z
      .number()
      .meta({ description: 'The Temperature (in degree celsius)' })
      .exactOptional(),
    ValueDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of last successful connection the the smart-me Cloud.' })
      .exactOptional(),
    Voltage: z.number().meta({ description: 'The Voltage (in V)' }).exactOptional(),
    VoltageL1: z.number().meta({ description: 'The Voltage Phase L1 (in V)' }).exactOptional(),
    VoltageL2: z.number().meta({ description: 'The Voltage Phase L2 (in V)' }).exactOptional(),
    VoltageL3: z.number().meta({ description: 'The Voltage Phase L3 (in V)' }).exactOptional(),
  })
  .meta({ description: 'Container Class for the Web API' })

export type Device = z.infer<typeof DeviceSchema>

export const DeviceInPastSchema = z
  .object({
    CounterReading: z
      .number()
      .meta({ description: 'The Meter Counter Reading (Total Energy used)' })
      .exactOptional(),
    CounterReadingExport: z
      .number()
      .meta({ description: 'The Meter Counter Reading Export' })
      .exactOptional(),
    CounterReadingExportT1: z
      .number()
      .meta({ description: 'The Meter Counter Reading Export Tariff 1' })
      .exactOptional(),
    CounterReadingExportT2: z
      .number()
      .meta({ description: 'The Meter Counter Reading Export Tariff 2' })
      .exactOptional(),
    CounterReadingExportT3: z
      .number()
      .meta({ description: 'The Meter Counter Reading Export Tariff 3' })
      .exactOptional(),
    CounterReadingExportT4: z
      .number()
      .meta({ description: 'The Meter Counter Reading Export Tariff 4' })
      .exactOptional(),
    CounterReadingImport: z
      .number()
      .meta({ description: 'The Meter Counter Reading Import' })
      .exactOptional(),
    CounterReadingImportT1: z
      .number()
      .meta({ description: 'The Meter Counter Reading Import Tariff 1' })
      .exactOptional(),
    CounterReadingImportT2: z
      .number()
      .meta({ description: 'The Meter Counter Reading Import Tariff 2' })
      .exactOptional(),
    CounterReadingImportT3: z
      .number()
      .meta({ description: 'The Meter Counter Reading Import Tariff 3' })
      .exactOptional(),
    CounterReadingImportT4: z
      .number()
      .meta({ description: 'The Meter Counter Reading Import Tariff 4' })
      .exactOptional(),
    CounterReadingT1: z
      .number()
      .meta({ description: 'The Meter Counter Reading Tariff 1' })
      .exactOptional(),
    CounterReadingT2: z
      .number()
      .meta({ description: 'The Meter Counter Reading Tariff 2' })
      .exactOptional(),
    CounterReadingT3: z
      .number()
      .meta({ description: 'The Meter Counter Reading Tariff 3' })
      .exactOptional(),
    CounterReadingT4: z
      .number()
      .meta({ description: 'The Meter Counter Reading Tariff 4' })
      .exactOptional(),
    CounterReadingUnit: z
      .string()
      .meta({ description: 'The Unit of the Counter Reading' })
      .exactOptional(),
    Date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The Date of the Values' })
      .exactOptional(),
    Id: z.string().meta({ description: 'The ID of the device' }).exactOptional(),
    Serial: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Serial number' })
      .exactOptional(),
  })
  .meta({ description: 'Container Class for the Web API. Conatinas the MeterValues in the Past' })

export type DeviceInPast = z.infer<typeof DeviceInPastSchema>

export const DeviceToPostSchema = z
  .object({
    ActivePower: z
      .number()
      .meta({ description: 'The Active Power or current flow rate. In kW or m3/h' })
      .exactOptional(),
    CounterReading: z
      .number()
      .meta({ description: 'The Meter Counter Reading (Total Energy used) in kWh or m3.' })
      .exactOptional(),
    CounterReadingExport: z
      .number()
      .meta({ description: 'The Meter Counter Reading only export' })
      .exactOptional(),
    CounterReadingExportT1: z
      .number()
      .meta({ description: 'The Meter Counter Reading only export (Tariff 1)' })
      .exactOptional(),
    CounterReadingExportT2: z
      .number()
      .meta({ description: 'The Meter Counter Reading only export (Tariff 2)' })
      .exactOptional(),
    CounterReadingT1: z
      .number()
      .meta({ description: 'The Meter Counter Reading Tariff 1 in kWh or m3.' })
      .exactOptional(),
    CounterReadingT2: z
      .number()
      .meta({ description: 'The Meter Counter Reading Tariff 2 in kWh or m3.' })
      .exactOptional(),
    Current: z.number().meta({ description: 'The Current (in A)' }).exactOptional(),
    CurrentL1: z.number().meta({ description: 'The Current Phase L1 (in A)' }).exactOptional(),
    CurrentL2: z.number().meta({ description: 'The Current Phase L2 (in A)' }).exactOptional(),
    CurrentL3: z.number().meta({ description: 'The Current Phase L3 (in A)' }).exactOptional(),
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
    DigitalInput1: z.boolean().meta({ description: 'The digital input number 1' }).exactOptional(),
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
      .number()
      .meta({ description: 'The Power Factor (cos phi). Range: 0 - 1' })
      .exactOptional(),
    PowerFactorL1: z
      .number()
      .meta({ description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1' })
      .exactOptional(),
    PowerFactorL2: z
      .number()
      .meta({ description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1' })
      .exactOptional(),
    PowerFactorL3: z
      .number()
      .meta({ description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1' })
      .exactOptional(),
    Serial: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Serial number' })
      .exactOptional(),
    Temperature: z
      .number()
      .meta({ description: 'The Temperature (in degree celsius)' })
      .exactOptional(),
    ValueDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The Date of the Value (in UTC). If this is null the Server Time is used.',
      })
      .exactOptional(),
    Voltage: z.number().meta({ description: 'The Voltage (in V)' }).exactOptional(),
    VoltageL1: z.number().meta({ description: 'The Voltage Phase L1 (in V)' }).exactOptional(),
    VoltageL2: z.number().meta({ description: 'The Voltage Phase L2 (in V)' }).exactOptional(),
    VoltageL3: z.number().meta({ description: 'The Voltage Phase L3 (in V)' }).exactOptional(),
  })
  .meta({ description: 'Container Class for the Web API' })

export type DeviceToPost = z.infer<typeof DeviceToPostSchema>

export const FolderDataSchema = z
  .object({
    ElectricityCounterValue: z
      .number()
      .meta({ description: 'The Counter values for electricity (kWh)' })
      .exactOptional(),
    ElectricityPower: z
      .number()
      .meta({ description: 'The Power for electricity (kW)' })
      .exactOptional(),
    GasCounterValue: z
      .number()
      .meta({ description: 'The Counter values for Gas (m3)' })
      .exactOptional(),
    GasFlowRate: z.number().meta({ description: 'The Flow Rate for Gas (m3/h)' }).exactOptional(),
    HeatCounterValue: z
      .number()
      .meta({ description: 'The Counter values for Heat (kWh)' })
      .exactOptional(),
    HeatPower: z.number().meta({ description: 'The Power for Heat (kW)' }).exactOptional(),
    WaterCounterValue: z
      .number()
      .meta({ description: 'The Counter values for Water (m3)' })
      .exactOptional(),
    WaterFlowRate: z
      .number()
      .meta({ description: 'The Flow Rate for Water (m3/h)' })
      .exactOptional(),
  })
  .meta({ description: 'Container class for the folder API' })

export type FolderData = z.infer<typeof FolderDataSchema>

type FolderMenuItemType = {
  AutoExportSettings?: z.infer<typeof AutoExportSettingsSchema>
  Children?: FolderMenuItemType[]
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

export const FolderMenuItemSchema: z.ZodType<FolderMenuItemType> = z
  .object({
    AutoExportSettings: AutoExportSettingsSchema.exactOptional(),
    Children: z
      .array(z.lazy(() => FolderMenuItemSchema))
      .meta({ description: 'Children folder menu items (sub folder menu items)' })
      .exactOptional(),
    Description: z.string().meta({ description: 'The Description of the folder' }).exactOptional(),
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
    Icon: z.string().meta({ description: 'The path to the Icon of this folder' }).exactOptional(),
    Id: z.string().meta({ description: 'The id of the folder menu item' }).exactOptional(),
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
      .meta({ description: 'The ID of the user of this folder (only for foldertype user)' })
      .exactOptional(),
  })
  .meta({ description: 'A folder menu item' })

export type FolderMenuItem = z.infer<typeof FolderMenuItemSchema>

export const FolderMenuConfigurationSchema = z
  .object({
    BrowserTimeZoneName: z
      .string()
      .meta({ description: 'The time zone name taken from the browser' })
      .exactOptional(),
    BrowserUtcTime: z
      .string()
      .meta({ description: 'The UTC time taken from the browser' })
      .exactOptional(),
    Items: z.array(FolderMenuItemSchema).exactOptional(),
  })
  .meta({
    description: "Container Class for the Web API representing a folder menu and it's items",
  })

export type FolderMenuConfiguration = z.infer<typeof FolderMenuConfigurationSchema>

export const FolderSettingsSchema = z
  .object({
    Description: z
      .string()
      .meta({ description: 'The Description of the folder or meter' })
      .exactOptional(),
    Enable: z
      .boolean()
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
    SerialNumber: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The serial number (meter only)' })
      .exactOptional(),
    UseableForVirtualBillingMeters: z
      .boolean()
      .meta({
        description: 'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
      })
      .exactOptional(),
    ValueCorrection: z
      .number()
      .meta({ description: 'The value correction on this meter' })
      .exactOptional(),
    ValueCorrectionParentFolder: z
      .number()
      .meta({
        description: 'The value correction on all parent folders. but not on the meter itself',
      })
      .exactOptional(),
    VisualizationName: z
      .string()
      .meta({ description: 'The name of the visualization of the folder' })
      .exactOptional(),
  })
  .meta({ description: 'Container for the folder settings' })

export type FolderSettings = z.infer<typeof FolderSettingsSchema>

export const InputConfigurationContainerSchema = z
  .object({
    Name: z.string().meta({ description: 'The Name of the Input' }).exactOptional(),
    Number: z
      .int32()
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
  .meta({ description: 'Configuration for the input of a meter (digital inputs)' })

export type InputConfigurationContainer = z.infer<typeof InputConfigurationContainerSchema>

export const InputInformationSchema = z
  .object({
    Name: z.string().meta({ description: 'The Name of the Input' }).exactOptional(),
    Number: z
      .int32()
      .meta({ description: 'The Number of this Input. Use this as ID to switch it on or off.' })
      .exactOptional(),
  })
  .meta({ description: 'Informations about the Inputs of a Meter or Folder' })

export type InputInformation = z.infer<typeof InputInformationSchema>

export const MBusDataSchema = z.object({
  Date: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The Date of the M-BUS Telegram Readout (in UTC). If this is null the Server Time is used.',
    })
    .exactOptional(),
  Telegram: z
    .string()
    .meta({
      description:
        'The M-BUS Telegram as Hex string. \r\n            Example: 68 1F 1F 68 08 02 72 78 56 34 12 24 40 01 07 55 00 00 00 03 13 15 31 00 DA 02 3B 13 01 8B 60 04 37 18 02 18 16',
    })
    .exactOptional(),
})

export type MBusData = z.infer<typeof MBusDataSchema>

export const OutputInformationSchema = z
  .object({
    ActionType: z
      .enum(['OnOffAction', 'AnalogAction'])
      .meta({ description: 'The type of the Output' })
      .exactOptional(),
    Name: z.string().meta({ description: 'The Name of the Output' }).exactOptional(),
    Number: z
      .int32()
      .meta({ description: 'The Number of this Output. Use this as ID to switch it on or off.' })
      .exactOptional(),
    ObisCode: z.string().meta({ description: 'The Obis Code for this Output' }).exactOptional(),
  })
  .meta({ description: 'Informations about the Outputs of a Meter or Folder' })

export type OutputInformation = z.infer<typeof OutputInformationSchema>

export const MeterFolderInformationSchema = z
  .object({
    CommunicationModuleFirmwareVersion: z
      .int32()
      .meta({ description: 'The Version of the Communication Module (if exists)' })
      .exactOptional(),
    CommunicationModuleHardwareVersion: z
      .int32()
      .meta({ description: 'The Version of the Communication Module (if exists)' })
      .exactOptional(),
    FirmwareVersion: z
      .int32()
      .meta({ description: 'The Firmware Version of a Meter' })
      .exactOptional(),
    HardwareVersion: z
      .int32()
      .meta({ description: 'The Hardware Version of a Meter.' })
      .exactOptional(),
    InputInformations: z
      .array(InputInformationSchema)
      .meta({ description: 'Informations about the available Inputs' })
      .exactOptional(),
    IsFolder: z.boolean().meta({ description: "Flag if it's a Folder or a Meter" }).exactOptional(),
    Name: z.string().meta({ description: 'Name of the Meter or Folder' }).exactOptional(),
    OutputInformations: z
      .array(OutputInformationSchema)
      .meta({ description: 'Informations about the available Outputs' })
      .exactOptional(),
  })
  .meta({ description: 'Container Class for the Web API' })

export type MeterFolderInformation = z.infer<typeof MeterFolderInformationSchema>

export const MeterFolderInformationToPostSchema = z
  .object({
    Id: z.string().meta({ description: 'The ID of the device or folder' }).exactOptional(),
    Name: z.string().meta({ description: 'Name of the Meter or Folder' }).exactOptional(),
  })
  .meta({ description: 'Container for a Meter or Folder Information to Post' })

export type MeterFolderInformationToPost = z.infer<typeof MeterFolderInformationToPostSchema>

export const ObjectSchema = z.object({})

export type Object = z.infer<typeof ObjectSchema>

export const OutputConfigurationContainerSchema = z
  .object({
    DigitalOutputNoConnectionAction: z
      .enum(['Nothing', 'TurnOff', 'TurnOn', 'SetPwmValue'])
      .meta({ description: 'The Action when the device has lost the connection' })
      .exactOptional(),
    Name: z.string().meta({ description: 'The Name of the Output' }).exactOptional(),
    Number: z
      .int32()
      .meta({ description: 'The number of the Output. (1 for Output 1, 2 for Output 2)' })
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
  .meta({ description: 'Configuration for the outputs of a meter (analog/digital outputs)' })

export type OutputConfigurationContainer = z.infer<typeof OutputConfigurationContainerSchema>

export const PicoChargingDataSchema = z
  .object({
    ActiveChargingEnergy: z
      .number()
      .meta({ description: 'The energy used by this active charging (in kWh)' })
      .exactOptional(),
    ActiveChargingPower: z
      .number()
      .meta({ description: 'The power of the active charging (in kW)' })
      .exactOptional(),
    ConnectionMode: z
      .enum([
        'NetworkToCloudConnectionMode_NoConnection',
        'NetworkToCloudConnectionMode_DirectWiFiConnection',
        'NetworkToCloudConnectionMode_GPRSConnection',
        'NetworkToCloudConnectionMode_NBIotConnection',
        'NetworkToCloudConnectionMode_LteCatM1Connection',
        'NetworkToCloudConnectionMode_MeshWiFiConnection',
        'NetworkToCloudConnectionMode_MeshMobileConnection',
      ])
      .meta({ description: 'The mode how this station is connected to the cloud' })
      .exactOptional(),
    Duration: z
      .int32()
      .meta({ description: 'The duration of this charging in seconds' })
      .exactOptional(),
    LastWarningOrError: z
      .enum([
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
      ])
      .meta({
        description:
          'The last warning or error of the station. This message is only shown if the warning or error happend in the last 5 minutes.',
      })
      .exactOptional(),
    LastWarningOrErrorMessage: z
      .string()
      .meta({ description: 'The message of the last warning or error of the station.' })
      .exactOptional(),
    LastWarningOrErrorTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the LastWarningOrError happend' })
      .exactOptional(),
    LoadSheddingState: z
      .enum(['MaxCurrent', 'HalfCurrent', 'MinCurrent', 'NoCurrent'])
      .meta({
        description:
          'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
      })
      .exactOptional(),
    LoadmanagementGroupName: z
      .string()
      .meta({
        description:
          'The name of the loadmanagement group. Or string.empty if the station is not in a group',
      })
      .exactOptional(),
    MaxAllowedChargingCurrent: z
      .int32()
      .meta({ description: 'Max allowed charging current in A' })
      .exactOptional(),
    MaxDynamicCurrent: z
      .int32()
      .meta({
        description:
          'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
      })
      .exactOptional(),
    MaxLoadmanagementGroupCurrent: z
      .int32()
      .meta({
        description:
          'Max. current of the loadmanagement group of this station (if there is any) in A',
      })
      .exactOptional(),
    MaxStationCurrent: z
      .int32()
      .meta({ description: 'Max. current of the station in A' })
      .exactOptional(),
    MinStationCurrent: z
      .int32()
      .meta({ description: 'Min. current of the station in A' })
      .exactOptional(),
    State: z
      .enum([
        'Booting',
        'ReadyNoCarConnected',
        'ReadyCarConnected',
        'StartedWaitForCar',
        'Charging',
        'Installation',
        'Authorize',
        'Offline',
      ])
      .meta({ description: 'The state of the charging station', readOnly: true })
      .exactOptional(),
    ValueDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date of this values' })
      .exactOptional(),
  })
  .meta({ description: 'Container class for the pico charging station API' })

export type PicoChargingData = z.infer<typeof PicoChargingDataSchema>

export const PicoChargingHistoryDataSchema = z
  .object({
    Duration: z.int32().meta({ description: 'The duration in seconds' }).exactOptional(),
    EnergyUsed: z.number().meta({ description: 'The energy used (in kWh)' }).exactOptional(),
    StartTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The starttime of the charging (in UTC)' })
      .exactOptional(),
  })
  .meta({ description: 'Api container for the charging station history' })

export type PicoChargingHistoryData = z.infer<typeof PicoChargingHistoryDataSchema>

export const PicoLoadmanagementGroupDtoSchema = z
  .object({
    Id: z.string().meta({ description: 'The ID of the loadmanagement group' }).exactOptional(),
    MaxCurrent: z
      .number()
      .meta({ description: 'The max current of this loadmanagement group' })
      .exactOptional(),
    Name: z.string().meta({ description: 'The name of the station' }).exactOptional(),
    NumberOfStations: z
      .int32()
      .meta({ description: 'The number of assigned stations' })
      .exactOptional(),
  })
  .meta({ description: 'DTO for the pico loadmanagement group' })

export type PicoLoadmanagementGroupDto = z.infer<typeof PicoLoadmanagementGroupDtoSchema>

export const PicoSettingsDtoSchema = z
  .object({
    AuthenticationType: z
      .enum(['None', 'Backend'])
      .meta({ description: 'The authentication type' })
      .exactOptional(),
    CarIdDetection: z
      .boolean()
      .meta({ description: 'Flag if the car id detection is enabled' })
      .exactOptional(),
    DisplayBrightness: z
      .string()
      .meta({ description: 'The Brightness of the LCD Matrix display. 0 = minimum, 255 = maximum' })
      .exactOptional(),
    DnsName: z
      .string()
      .meta({ description: "The DNS name of the pico's internal ip" })
      .exactOptional(),
    FixCableLockEnable: z
      .boolean()
      .meta({ description: 'Enable the fix lock of the charging cable' })
      .exactOptional(),
    IdleImageUrl: z.string().meta({ description: 'The url of the idle image' }).exactOptional(),
    InternalIp: z.string().meta({ description: 'The internal IP address' }).exactOptional(),
    LoadmanagementGroupId: z
      .string()
      .meta({ description: 'The ID of the loadmanagement group' })
      .exactOptional(),
    MaxCurrent: z
      .int32()
      .meta({ description: 'The max current of this station (in A)' })
      .exactOptional(),
    MinCurrent: z
      .int32()
      .meta({ description: 'The max current of this station (in A)' })
      .exactOptional(),
    ModbusTcp: z.boolean().meta({ description: 'Flag if ModbusTcp is enabled' }).exactOptional(),
    Name: z.string().meta({ description: 'The name of the station' }).exactOptional(),
    SerialNumber: z
      .string()
      .meta({ description: 'The Serial number of the station' })
      .exactOptional(),
  })
  .meta({ description: 'DTO for the pico charging station settings' })

export type PicoSettingsDto = z.infer<typeof PicoSettingsDtoSchema>

export const RegisterRealtimeApiDataSchema = z
  .object({
    ApiUrl: z
      .string()
      .meta({
        description: 'The URL of your endpoint. To this endpoint all the values are send to.',
      })
      .exactOptional(),
    BasicAuthPassword: z
      .string()
      .meta({ description: 'The Password (basic auth) of your endpoint. Leave empty of none.' })
      .exactOptional(),
    BasicAuthUsername: z
      .string()
      .meta({ description: 'The Username (basic auth) of your endpoint. Leave empty of none.' })
      .exactOptional(),
    Id: z.string().meta({ description: 'The ID of the registration' }).exactOptional(),
    MeterId: z
      .string()
      .meta({
        description:
          'The ID of the Meter. Just used if the RegistrationType is "SingleMeterRegistration".',
      })
      .exactOptional(),
    RegistrationType: z
      .enum(['Disabled', 'SingleMeterRegistration', 'UserRegistration'])
      .meta({ description: 'The Type of this registration (per meter, per user, ...)' })
      .exactOptional(),
    SerialNumber: z
      .string()
      .meta({
        description:
          'The serial number of the Meter. Just used if the RegistrationType is "SingleMeterRegistration" and the MeterId is null. \r\n            Example: 1 SME 01 63000000 or 6300000',
      })
      .exactOptional(),
  })
  .meta({ description: 'Container class for the register realtime API API' })

export type RegisterRealtimeApiData = z.infer<typeof RegisterRealtimeApiDataSchema>

export const SwitchConfigurationContainerSchema = z
  .object({
    CanSwitchOff: z
      .boolean()
      .meta({ description: 'Flag if the switch can be turned off or is always on.' })
      .exactOptional(),
    Number: z
      .int32()
      .meta({ description: 'The number of the phase. (e.g. 1 for Phase L1)' })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for a phase switch' })

export type SwitchConfigurationContainer = z.infer<typeof SwitchConfigurationContainerSchema>

export const SmartMeDeviceConfigurationContainerSchema = z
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
      .meta({ description: 'PIN code to enter on a external meter (e.g. for the FNN meters)' })
      .exactOptional(),
    DnsUpdateState: z
      .enum(['NoUpdate', 'DnsUpdatePublicIp', 'DnsUpdateInternalIp'])
      .meta({
        description:
          'Configuration of the dynamic DNS service. More information: http://wiki.smart-me.com/index.php/Dynamisches_DNS',
      })
      .exactOptional(),
    EnableModbusTcp: z
      .boolean()
      .meta({ description: 'Enables or disables Modbus TCP (if the meter supports it).' })
      .exactOptional(),
    Id: z.string().meta({ description: 'The ID of the device' }).exactOptional(),
    InputConfiguration: z
      .array(InputConfigurationContainerSchema)
      .meta({ description: 'The configuration for the intput outputs' })
      .exactOptional(),
    OutputConfiguration: z
      .array(OutputConfigurationContainerSchema)
      .meta({ description: 'The configuration for the external outputs' })
      .exactOptional(),
    ShowReactiveEnergy: z
      .boolean()
      .meta({ description: 'Shows the reactive energy values (if the meter supports it).' })
      .exactOptional(),
    SwitchConfiguration: z
      .array(SwitchConfigurationContainerSchema)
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
  .meta({ description: 'API Container class for the meter configuration' })

export type SmartMeDeviceConfigurationContainer = z.infer<
  typeof SmartMeDeviceConfigurationContainerSchema
>

export const SubUserDataSchema = z
  .object({
    AccessEndDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end date. until this date the user has access' })
      .exactOptional(),
    AccessTimeStartDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start date. From this date the user has access' })
      .exactOptional(),
    Email: z.string().meta({ description: 'The Email adress' }).exactOptional(),
    Id: z.string().meta({ description: 'The ID of the user' }).exactOptional(),
    NewPassword: z
      .string()
      .meta({ description: 'If set this is used a new password' })
      .exactOptional(),
    PermissionLevel: z
      .enum(['SelectedFolderAndSubfoldersMeters', 'SelectedFolderOnly'])
      .meta({ description: 'The permission level of the user' })
      .exactOptional(),
    Username: z.string().meta({ description: 'The username' }).exactOptional(),
  })
  .meta({ description: 'Container data for the sub user' })

export type SubUserData = z.infer<typeof SubUserDataSchema>

type UserType = {
  ChildUsers?: UserType[]
  Email?: string
  Id?: number
  IdAsString?: string
  IsAdmin?: boolean
  Permissions?: string[]
  Username?: string
}

export const UserSchema: z.ZodType<UserType> = z
  .object({
    ChildUsers: z
      .array(z.lazy(() => UserSchema))
      .meta({ description: 'The Users created by this users.' })
      .exactOptional(),
    Email: z.string().meta({ description: 'The EMail Address of the User' }).exactOptional(),
    Id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the User' })
      .exactOptional(),
    IdAsString: z.string().meta({ description: 'The ID of the user as string' }).exactOptional(),
    IsAdmin: z
      .boolean()
      .meta({ description: 'Flag if this User is an Admin User' })
      .exactOptional(),
    Permissions: z
      .array(z.string())
      .meta({ description: 'Additional Permissions' })
      .exactOptional(),
    Username: z.string().meta({ description: 'The Username of the User' }).exactOptional(),
  })
  .meta({ description: 'Container Class for the Web API' })

export type User = z.infer<typeof UserSchema>

export const VMeterToActivateSchema = z
  .object({
    SerialNumber: z
      .string()
      .meta({ description: 'The Serialnumber of the Meter to activate.' })
      .exactOptional(),
  })
  .meta({ description: 'Actives a virtual Meter' })

export type VMeterToActivate = z.infer<typeof VMeterToActivateSchema>

export const VMeterToDeactivateSchema = z
  .object({
    ID: z
      .string()
      .meta({ description: 'The ID of the Virtual meter to deactivate' })
      .exactOptional(),
  })
  .meta({ description: 'Deactivates a virtual Meter' })

export type VMeterToDeactivate = z.infer<typeof VMeterToDeactivateSchema>

export const ValueDataSchema = z
  .object({
    Obis: z
      .string()
      .meta({
        description:
          'The Obis code of this value. \r\n            A description you can find here:\r\n            http://wiki.smart-me.com/index.php/Obis_codes',
      })
      .exactOptional(),
    Value: z.number().meta({ description: 'The Value' }).exactOptional(),
  })
  .meta({ description: 'API Container for a (Device) Value' })

export type ValueData = z.infer<typeof ValueDataSchema>

export const ValuesDataSchema = z
  .object({
    Date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The Date of the Value' })
      .exactOptional(),
    DeviceId: z.string().meta({ description: 'The ID of the device' }).exactOptional(),
    Values: z.array(ValueDataSchema).meta({ description: 'All values' }).exactOptional(),
  })
  .meta({ description: 'API Container for a Meter Value' })

export type ValuesData = z.infer<typeof ValuesDataSchema>

export const VirtualTariffSchema = z.object({
  Factor: z
    .number()
    .meta({
      description:
        'Says how many of the active power is used in this tariff. This is calculated from the last meter values.',
    })
    .exactOptional(),
  Id: z.string().exactOptional(),
  Name: z.string().exactOptional(),
  Type: z.enum(['Battery', 'Solar', 'Normal']).exactOptional(),
  Unit: z.string().exactOptional(),
  Value: z.number().meta({ description: 'The Counter Value of this tariff' }).exactOptional(),
})

export type VirtualTariff = z.infer<typeof VirtualTariffSchema>

export const VirtualTariffConsumptionDataSchema = z
  .object({
    Consumption: z
      .number()
      .meta({ description: 'The consumption (e.g. kWh) of this tariff' })
      .exactOptional(),
    Currency: z.string().meta({ description: 'The currency of the price' }).exactOptional(),
    Name: z.string().meta({ description: 'The Name of this virtual tariff' }).exactOptional(),
    Price: z
      .number()
      .meta({ description: 'The price of the energy in this timerange' })
      .exactOptional(),
    TariffType: z
      .enum(['Battery', 'Solar', 'Normal'])
      .meta({ description: 'The type of the virtual tariff (e.g. solar)' })
      .exactOptional(),
  })
  .meta({ description: 'Container class for the virtual tariff consumption' })

export type VirtualTariffConsumptionData = z.infer<typeof VirtualTariffConsumptionDataSchema>

export const VirtualTariffsOfFolderSchema = z.object({
  Date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The DateTime (UTC) of this virtual tarfifs', readOnly: true })
    .exactOptional(),
  FolderId: z.string().meta({ readOnly: true }).exactOptional(),
  Name: z.string().meta({ description: 'The name of this folder', readOnly: true }).exactOptional(),
  VirtualTariffs: z.array(VirtualTariffSchema).meta({ readOnly: true }).exactOptional(),
})

export type VirtualTariffsOfFolder = z.infer<typeof VirtualTariffsOfFolderSchema>

export const BasicSecurityScheme = {
  description: 'Basic HTTP Authentication',
  scheme: 'basic',
  type: 'http',
}

export const putApiAccessTokenHandler = defineHandler({
  form: z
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
  json: AccessTokenToPutSchema,
  response: z.string(),
})

export const getApiAccountLoginHandler = defineHandler({ response: ObjectSchema })

export const postApiAccountLoginHandler = defineHandler({ response: ObjectSchema })

export const postApiActionsHandler = defineHandler({
  form: z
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
  json: ActionToPostSchema,
})

export const getApiActionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(ActionInformationSchema),
})

export const getApiAdditionalDeviceInformationIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AdditionalDeviceInformationSchema,
})

export const getApiCustomDeviceHandler = defineHandler({
  response: z.array(CustomDeviceToPostSchema),
})

export const postApiCustomDeviceHandler = defineHandler({
  form: z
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
          description: 'The Date of the Value (in UTC). If this is null the Server Time is used.',
        })
        .exactOptional(),
      Values: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                Name: z.string().meta({ description: 'The Name of the Value.' }).exactOptional(),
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
  json: CustomDeviceToPostSchema,
  response: CustomDeviceToPostSchema,
})

export const getApiCustomDeviceIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CustomDeviceToPostSchema,
})

export const getApiDeviceBySerialHandler = defineHandler({
  query: z.object({ serial: z.coerce.bigint().pipe(z.int64()) }),
  response: DeviceSchema,
})

export const getApiDevicesHandler = defineHandler({ response: z.array(DeviceSchema) })

export const postApiDevicesHandler = defineHandler({
  form: z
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
          description: 'The Date of the Value (in UTC). If this is null the Server Time is used.',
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
  json: DeviceToPostSchema,
  response: DeviceToPostSchema,
})

export const getApiDevicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeviceSchema,
})

export const putApiDevicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    switchState: z.stringbool(),
    switchNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ObjectSchema,
})

export const getApiDevicesByEnergyHandler = defineHandler({
  query: z.object({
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
  response: z.array(DeviceSchema),
})

export const getApiDevicesBySubTypeHandler = defineHandler({
  query: z.object({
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
  response: z.array(DeviceSchema),
})

export const getApiFastSendDeviceValuesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getApiFolderIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: FolderDataSchema,
})

export const getApiFolderMenuHandler = defineHandler({
  query: z.object({ filter: z.string().exactOptional() }),
  response: FolderMenuConfigurationSchema,
})

export const postApiFolderMenuHandler = defineHandler({
  form: z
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
  param: z.object({ id: z.string() }),
  response: MeterFolderInformationSchema,
})

export const getApiMeterValuesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ date: z.iso.datetime({ offset: true }) }),
  response: DeviceInPastSchema,
})

export const getApiRegisterForRealtimeApiHandler = defineHandler({
  response: z.array(RegisterRealtimeApiDataSchema),
})

export const postApiRegisterForRealtimeApiHandler = defineHandler({
  form: RegisterRealtimeApiDataSchema,
  json: RegisterRealtimeApiDataSchema,
})

export const deleteApiRegisterForRealtimeApiIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postApiSmartMeDeviceConfigurationHandler = defineHandler({
  form: z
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
        .meta({ description: 'PIN code to enter on a external meter (e.g. for the FNN meters)' })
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
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
                Name: z.string().meta({ description: 'The Name of the Output' }).exactOptional(),
                Number: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
                description: 'Configuration for the outputs of a meter (analog/digital outputs)',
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
                  .meta({ description: 'Flag if the switch can be turned off or is always on.' })
                  .exactOptional(),
                Number: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
  json: SmartMeDeviceConfigurationContainerSchema,
})

export const getApiSmartMeDeviceConfigurationIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SmartMeDeviceConfigurationContainerSchema,
})

export const postApiSubUserHandler = defineHandler({
  form: SubUserDataSchema,
  json: SubUserDataSchema,
})

export const getApiSubUserIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SubUserDataSchema,
})

export const deleteApiSubUserIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getApiUserHandler = defineHandler({ response: UserSchema })

export const deleteApiUserHandler = defineHandler({ response: ObjectSchema })

export const getApiValuesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ValuesDataSchema,
})

export const getApiValuesInPastIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ date: z.iso.datetime({ offset: true }) }),
  response: ValuesDataSchema,
})

export const getApiValuesInPastMultipleIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    startDate: z.iso.datetime({ offset: true }),
    endDate: z.iso.datetime({ offset: true }),
    interval: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(ValuesDataSchema),
})

export const getApiVirtualBillingMeterActiveHandler = defineHandler({
  response: z.array(DeviceSchema),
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

export const getApiVirtualBillingMetersHandler = defineHandler({ response: z.array(DeviceSchema) })

export const getApiVirtualMeterCalculateFormulaHandler = defineHandler({
  query: z.object({ formula: z.string() }),
  response: DeviceSchema,
})

export const getApiVirtualTariffHandler = defineHandler({
  response: z.array(VirtualTariffsOfFolderSchema),
})

export const getApiVirtualTariffIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: VirtualTariffsOfFolderSchema,
})

export const getApiVirtualTariffConsumptionHandler = defineHandler({
  query: z.object({
    folderId: z.string(),
    startDate: z.iso.datetime({ offset: true }),
    endDate: z.iso.datetime({ offset: true }),
  }),
  response: z.array(VirtualTariffConsumptionDataSchema),
})

export const getApiVirtualTariffsForPropertyIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(VirtualTariffsOfFolderSchema),
})

export const getApiVirtualTariffsStatusForPropertyIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.string(),
})

export const postApiFolderAssignHandler = defineHandler({
  query: z.object({ source: z.string(), target: z.string() }),
})

export const getApiFolderSettingsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: FolderSettingsSchema,
})

export const postApiFolderSettingsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  form: z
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
          description: 'The value correction on all parent folders. but not on the meter itself',
        })
        .exactOptional(),
      VisualizationName: z
        .string()
        .meta({ description: 'The name of the visualization of the folder' })
        .exactOptional(),
    })
    .meta({ description: 'Container for the folder settings' }),
  json: FolderSettingsSchema,
  response: FolderMenuItemSchema,
})

export const deleteApiFolderSettingsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postApiFolderUserAssignHandler = defineHandler({
  query: z.object({ source: z.string(), target: z.string(), oldFolder: z.string() }),
})

export const deleteApiFolderUserAssignHandler = defineHandler({
  query: z.object({ source: z.string(), target: z.string() }),
})

export const getApiOauthAuthorizeHandler = defineHandler({
  query: z.object({
    client_id: z.string(),
    redirect_uri: z.string(),
    state: z.string(),
    scope: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
  }),
  response: ObjectSchema,
})

export const postApiOauthAuthorizeHandler = defineHandler({
  query: z.object({
    client_id: z.string(),
    redirect_uri: z.string(),
    state: z.string(),
    scope: z.string().exactOptional(),
    client_secret: z.string().exactOptional(),
  }),
  response: ObjectSchema,
})

export const getApiPicoHandler = defineHandler({ response: z.array(DeviceSchema) })

export const getApiPicoChargingIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PicoChargingDataSchema,
})

export const getApiPicoHistoryIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(PicoChargingHistoryDataSchema),
})

export const getApiPicoLoadmanagementgroupHandler = defineHandler({
  response: z.array(PicoLoadmanagementGroupDtoSchema),
})

export const postApiPicoLoadmanagementgroupCurrentSerialHandler = defineHandler({
  param: z.object({ serial: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    current: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ObjectSchema,
})

export const getApiPicoLoadmanagementgroupIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PicoLoadmanagementGroupDtoSchema,
})

export const getApiPicoSettingsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PicoSettingsDtoSchema,
})

export const postApiPicoTryenablecablelockIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ObjectSchema,
})
