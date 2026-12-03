import { Type, type Static } from 'typebox'

export const AccessTokenToPutSchema = Type.Object(
  {
    CardId: Type.Optional(Type.Integer({ description: 'The ID of the Card' })),
    UserId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the User. The credentials provided must have permission to edit the user.\r\n            If no ID is provided, the user in the credentials is taken.',
      }),
    ),
  },
  { ref: 'AccessTokenToPut', description: 'Container Class for the Put action of an Access Token' },
)

export type AccessTokenToPut = Static<typeof AccessTokenToPutSchema>

export const ActionInformationSchema = Type.Object(
  {
    ActionType: Type.Optional(
      Type.Union([Type.Literal('OnOffAction'), Type.Literal('AnalogAction')], {
        description: 'The Type of this action.',
      }),
    ),
    MaxValue: Type.Optional(
      Type.Number({ description: 'The maximum value of this action (e.g. for an AnalogAction)' }),
    ),
    MinValue: Type.Optional(
      Type.Number({ description: 'The minimum value of this action (e.g. for an AnalogAction)' }),
    ),
    Name: Type.Optional(Type.String({ description: 'The Name of this action' })),
    ObisCode: Type.Optional(
      Type.String({ description: 'The Obis Code of this action. This is used as ID.' }),
    ),
  },
  { ref: 'ActionInformation', description: 'The Information about an Action of a device' },
)

export type ActionInformation = Static<typeof ActionInformationSchema>

export const ActionToPostItemSchema = Type.Object(
  {
    ObisCode: Type.Optional(Type.String({ description: 'The ObisCode (ID) of the Action' })),
    Value: Type.Optional(Type.Number({ description: 'The Value to Post' })),
  },
  { ref: 'ActionToPostItem', description: 'Container class for an action item' },
)

export type ActionToPostItem = Static<typeof ActionToPostItemSchema>

export const ActionToPostSchema = Type.Object(
  {
    Actions: Type.Optional(
      Type.Array(ActionToPostItemSchema, { description: 'List with all Actions for this device' }),
    ),
    DeviceID: Type.Optional(Type.String({ description: 'The ID of the Device' })),
  },
  { ref: 'ActionToPost', description: 'Container Class for an action to post' },
)

export type ActionToPost = Static<typeof ActionToPostSchema>

export const AdditionalDeviceInformationSchema = Type.Object(
  {
    AdditionalMeterSerialNumber: Type.Optional(
      Type.String({
        description:
          'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
      }),
    ),
    FirmwareVersion: Type.Optional(
      Type.Integer({ description: 'The Firmware Version of a Meter' }),
    ),
    HardwareVersion: Type.Optional(
      Type.Integer({ description: 'The Hardware Version of a Meter.' }),
    ),
    ID: Type.Optional(Type.String({ description: 'The ID of the device' })),
    NetworkConnection: Type.Optional(
      Type.String({
        description:
          'The mode how the device is connected to the network. Valid values are:\r\n            wifi, gprs, ltecatm1, ltenbiot, meshmobile, meshwifi',
      }),
    ),
    NetworkConnectionRSSI: Type.Optional(
      Type.Integer({ description: 'The connection RSSI value (0 is bad, 100 is best)' }),
    ),
  },
  { ref: 'AdditionalDeviceInformation', description: 'Additional Information For a device' },
)

export type AdditionalDeviceInformation = Static<typeof AdditionalDeviceInformationSchema>

export const AutoExportSettingsSchema = Type.Object(
  {
    ExportFormat: Type.Optional(Type.String({ description: 'The export format' })),
    ExportInterval: Type.Optional(
      Type.Union(
        [
          Type.Literal('NoExport'),
          Type.Literal('Hourly'),
          Type.Literal('Daily'),
          Type.Literal('Weekly'),
          Type.Literal('Monthly'),
          Type.Literal('QuaterYearly'),
          Type.Literal('HalfYearly'),
          Type.Literal('Yearly'),
        ],
        { description: 'The export interval of the auto export' },
      ),
    ),
    MeterPointId: Type.Optional(Type.String({ description: 'The meter point id set by the user' })),
    UploadType: Type.Optional(Type.String({ description: 'The upload type' })),
  },
  {
    ref: 'AutoExportSettings',
    description: 'Settings for the auto export functionality of a meter',
  },
)

export type AutoExportSettings = Static<typeof AutoExportSettingsSchema>

export const CustomDeviceValuesSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'The Name of the Value.' })),
    Value: Type.Optional(Type.Number({ description: 'The Value' })),
  },
  { ref: 'CustomDeviceValues', description: 'Container Class for the Custom Device Values' },
)

export type CustomDeviceValues = Static<typeof CustomDeviceValuesSchema>

export const CustomDeviceToPostSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'The ID of the device' })),
    Name: Type.Optional(Type.String({ description: 'The Name of the Device' })),
    Serial: Type.Optional(Type.Integer({ description: 'The Serial number' })),
    ValueDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The Date of the Value (in UTC). If this is null the Server Time is used.',
      }),
    ),
    Values: Type.Optional(
      Type.Array(CustomDeviceValuesSchema, { description: 'The Values of the custom Device' }),
    ),
  },
  { ref: 'CustomDeviceToPost', description: 'Container Class for the Web API' },
)

export type CustomDeviceToPost = Static<typeof CustomDeviceToPostSchema>

export const DeviceSchema = Type.Object(
  {
    ActivePower: Type.Optional(
      Type.Number({ description: 'The Actvie Power or current flow rate' }),
    ),
    ActivePowerL1: Type.Optional(Type.Number({ description: 'The Actvie Power Phase L1' })),
    ActivePowerL2: Type.Optional(Type.Number({ description: 'The Actvie Power Phase L2' })),
    ActivePowerL3: Type.Optional(Type.Number({ description: 'The Actvie Power Phase L3' })),
    ActivePowerUnit: Type.Optional(
      Type.String({ description: 'The Unit of the Active Power Value' }),
    ),
    ActiveTariff: Type.Optional(Type.Integer({ description: 'The Number of the Active Tariff' })),
    AdditionalMeterSerialNumber: Type.Optional(
      Type.String({
        description:
          'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
      }),
    ),
    AnalogOutput1: Type.Optional(
      Type.Integer({ description: 'The analog output number 1 (PWM signal) (0 - 32183)' }),
    ),
    AnalogOutput2: Type.Optional(
      Type.Integer({ description: 'The analog output number 2 (PWM signal) (0 - 32183)' }),
    ),
    ChargingStationState: Type.Optional(
      Type.Union(
        [
          Type.Literal('Booting'),
          Type.Literal('ReadyNoCarConnected'),
          Type.Literal('ReadyCarConnected'),
          Type.Literal('StartedWaitForCar'),
          Type.Literal('Charging'),
          Type.Literal('Installation'),
          Type.Literal('Authorize'),
          Type.Literal('Offline'),
        ],
        {
          description:
            'The state of a pico charging station. (Only available for pico charging stations)',
        },
      ),
    ),
    CounterReading: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading (Total Energy used)' }),
    ),
    CounterReadingExport: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading only export' }),
    ),
    CounterReadingImport: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading only import' }),
    ),
    CounterReadingT1: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Tariff 1' }),
    ),
    CounterReadingT2: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Tariff 2' }),
    ),
    CounterReadingT3: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Tariff 3' }),
    ),
    CounterReadingT4: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Tariff 4' }),
    ),
    CounterReadingUnit: Type.Optional(
      Type.String({ description: 'The Unit of the Counter Reading' }),
    ),
    Current: Type.Optional(Type.Number({ description: 'The Current (in A)' })),
    CurrentL1: Type.Optional(Type.Number({ description: 'The Current Phase L1 (in A)' })),
    CurrentL2: Type.Optional(Type.Number({ description: 'The Current Phase L2 (in A)' })),
    CurrentL3: Type.Optional(Type.Number({ description: 'The Current Phase L3 (in A)' })),
    DeviceEnergyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MeterTypeUnknown'),
          Type.Literal('MeterTypeElectricity'),
          Type.Literal('MeterTypeWater'),
          Type.Literal('MeterTypeGas'),
          Type.Literal('MeterTypeHeat'),
          Type.Literal('MeterTypeHCA'),
          Type.Literal('MeterTypeAllMeters'),
          Type.Literal('MeterTypeTemperature'),
          Type.Literal('MeterTypeMBusGateway'),
          Type.Literal('MeterTypeRS485Gateway'),
          Type.Literal('MeterTypeCustomDevice'),
          Type.Literal('MeterTypeCompressedAir'),
          Type.Literal('MeterTypeSolarLog'),
          Type.Literal('MeterTypeVirtualMeter'),
          Type.Literal('MeterTypeWMBusGateway'),
        ],
        { description: 'The Energy Type of this device' },
      ),
    ),
    DigitalInput1: Type.Optional(Type.Boolean({ description: 'The digital input number 1' })),
    DigitalInput2: Type.Optional(Type.Boolean({ description: 'The digital input number 2' })),
    DigitalOutput1: Type.Optional(Type.Boolean({ description: 'The digital output number 1' })),
    DigitalOutput2: Type.Optional(Type.Boolean({ description: 'The digital output number 2' })),
    FamilyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MeterFamilyTypeUnknown'),
          Type.Literal('MeterFamilyTypeSmartMeConnectV1'),
          Type.Literal('MeterFamiliyTypeSmartMeMeter'),
          Type.Literal('MeterFamiliyTypeSmartMeMeterWithSwitch'),
          Type.Literal('MeterFamilyTypeMBusGatewayV1'),
          Type.Literal('MeterFamilyTypeRS485GatewayV1'),
          Type.Literal('MeterFamilyTypeKamstrupModule'),
          Type.Literal('MeterFamilyTypeSmartMe3PhaseMeter80A'),
          Type.Literal('MeterFamilyTypeSmartMe3PhaseMeter32A'),
          Type.Literal('MeterFamilyTypeSmartMe3PhaseTelstarTransformer'),
          Type.Literal('MeterFamilyTypeLandisGyrModule'),
          Type.Literal('MeterFamilyTypeFnnOpticalModule'),
          Type.Literal('MeterFamilyTypeSmartMe3PhaseTelstar80AWiFi'),
          Type.Literal('MeterFamilyTypeSmartMe3PhaseTelstar80AMobile'),
          Type.Literal('MeterFamilyTypeSmartMe1PhaseMeter80AV2WiFi'),
          Type.Literal('MeterFamilyTypeSmartMe1PhaseMeter32AV2WiFi'),
          Type.Literal('MeterFamilyTypeSmartMe1PhaseMeter80AGprs'),
          Type.Literal('MeterFamilyTypeSmartMe1PhaseMeter32AGprs'),
          Type.Literal('MeterFamilyTypeWMBusGatewayV1'),
          Type.Literal('MeterFamilyTypeSmartMe3PhaseTelstarTransformerMobile'),
          Type.Literal('MeterFamilyTypeMithralHallV1'),
          Type.Literal('MeterFamilyTypeRestApiMeter'),
          Type.Literal('MeterFamilyTypeVirtualBillingMeter'),
        ],
        { description: 'The Family Type of the device.' },
      ),
    ),
    FlowRate: Type.Optional(Type.Number({ description: 'The current flow rate (e.g. m3/h)' })),
    Id: Type.Optional(Type.String({ description: 'The ID of the device' })),
    MeterSubType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MeterSubTypeUnknown'),
          Type.Literal('MeterSubTypeCold'),
          Type.Literal('MeterSubTypeHeat'),
          Type.Literal('MeterSubTypeChargingStation'),
          Type.Literal('MeterSubTypeElectricity'),
          Type.Literal('MeterSubTypeWater'),
          Type.Literal('MeterSubTypeGas'),
          Type.Literal('MeterSubTypeElectricityHeat'),
          Type.Literal('MeterSubTypeTemperature'),
          Type.Literal('MeterSubTypeVirtualBattery'),
        ],
        { description: 'The sub meter type (e.g. warmwater or coldwater)' },
      ),
    ),
    Name: Type.Optional(Type.String({ description: 'The Name of the Device' })),
    PowerFactor: Type.Optional(
      Type.Number({ description: 'The Power Factor (cos phi). Range: 0 - 1' }),
    ),
    PowerFactorL1: Type.Optional(
      Type.Number({ description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1' }),
    ),
    PowerFactorL2: Type.Optional(
      Type.Number({ description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1' }),
    ),
    PowerFactorL3: Type.Optional(
      Type.Number({ description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1' }),
    ),
    Serial: Type.Optional(Type.Integer({ description: 'The Serial number' })),
    SwitchOn: Type.Optional(
      Type.Boolean({ description: 'Flag if the Switch is on on this device.' }),
    ),
    SwitchPhaseL1On: Type.Optional(
      Type.Boolean({ description: 'Flag if the Phase L1 is on on this device.' }),
    ),
    SwitchPhaseL2On: Type.Optional(
      Type.Boolean({ description: 'Flag if the Phase L2 is on on this device.' }),
    ),
    SwitchPhaseL3On: Type.Optional(
      Type.Boolean({ description: 'Flag if the Phase L3 is on on this device.' }),
    ),
    Temperature: Type.Optional(Type.Number({ description: 'The Temperature (in degree celsius)' })),
    ValueDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time of last successful connection the the smart-me Cloud.',
      }),
    ),
    Voltage: Type.Optional(Type.Number({ description: 'The Voltage (in V)' })),
    VoltageL1: Type.Optional(Type.Number({ description: 'The Voltage Phase L1 (in V)' })),
    VoltageL2: Type.Optional(Type.Number({ description: 'The Voltage Phase L2 (in V)' })),
    VoltageL3: Type.Optional(Type.Number({ description: 'The Voltage Phase L3 (in V)' })),
  },
  { ref: 'Device', description: 'Container Class for the Web API' },
)

export type Device = Static<typeof DeviceSchema>

export const DeviceInPastSchema = Type.Object(
  {
    CounterReading: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading (Total Energy used)' }),
    ),
    CounterReadingExport: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Export' }),
    ),
    CounterReadingExportT1: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Export Tariff 1' }),
    ),
    CounterReadingExportT2: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Export Tariff 2' }),
    ),
    CounterReadingExportT3: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Export Tariff 3' }),
    ),
    CounterReadingExportT4: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Export Tariff 4' }),
    ),
    CounterReadingImport: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Import' }),
    ),
    CounterReadingImportT1: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Import Tariff 1' }),
    ),
    CounterReadingImportT2: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Import Tariff 2' }),
    ),
    CounterReadingImportT3: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Import Tariff 3' }),
    ),
    CounterReadingImportT4: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Import Tariff 4' }),
    ),
    CounterReadingT1: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Tariff 1' }),
    ),
    CounterReadingT2: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Tariff 2' }),
    ),
    CounterReadingT3: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Tariff 3' }),
    ),
    CounterReadingT4: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Tariff 4' }),
    ),
    CounterReadingUnit: Type.Optional(
      Type.String({ description: 'The Unit of the Counter Reading' }),
    ),
    Date: Type.Optional(
      Type.String({ format: 'date-time', description: 'The Date of the Values' }),
    ),
    Id: Type.Optional(Type.String({ description: 'The ID of the device' })),
    Serial: Type.Optional(Type.Integer({ description: 'The Serial number' })),
  },
  {
    ref: 'DeviceInPast',
    description: 'Container Class for the Web API. Conatinas the MeterValues in the Past',
  },
)

export type DeviceInPast = Static<typeof DeviceInPastSchema>

export const DeviceToPostSchema = Type.Object(
  {
    ActivePower: Type.Optional(
      Type.Number({ description: 'The Active Power or current flow rate. In kW or m3/h' }),
    ),
    CounterReading: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading (Total Energy used) in kWh or m3.' }),
    ),
    CounterReadingExport: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading only export' }),
    ),
    CounterReadingExportT1: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading only export (Tariff 1)' }),
    ),
    CounterReadingExportT2: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading only export (Tariff 2)' }),
    ),
    CounterReadingT1: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Tariff 1 in kWh or m3.' }),
    ),
    CounterReadingT2: Type.Optional(
      Type.Number({ description: 'The Meter Counter Reading Tariff 2 in kWh or m3.' }),
    ),
    Current: Type.Optional(Type.Number({ description: 'The Current (in A)' })),
    CurrentL1: Type.Optional(Type.Number({ description: 'The Current Phase L1 (in A)' })),
    CurrentL2: Type.Optional(Type.Number({ description: 'The Current Phase L2 (in A)' })),
    CurrentL3: Type.Optional(Type.Number({ description: 'The Current Phase L3 (in A)' })),
    DeviceEnergyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MeterTypeUnknown'),
          Type.Literal('MeterTypeElectricity'),
          Type.Literal('MeterTypeWater'),
          Type.Literal('MeterTypeGas'),
          Type.Literal('MeterTypeHeat'),
          Type.Literal('MeterTypeHCA'),
          Type.Literal('MeterTypeAllMeters'),
          Type.Literal('MeterTypeTemperature'),
          Type.Literal('MeterTypeMBusGateway'),
          Type.Literal('MeterTypeRS485Gateway'),
          Type.Literal('MeterTypeCustomDevice'),
          Type.Literal('MeterTypeCompressedAir'),
          Type.Literal('MeterTypeSolarLog'),
          Type.Literal('MeterTypeVirtualMeter'),
          Type.Literal('MeterTypeWMBusGateway'),
        ],
        { description: 'The Energy Type of this device' },
      ),
    ),
    DigitalInput1: Type.Optional(Type.Boolean({ description: 'The digital input number 1' })),
    Id: Type.Optional(Type.String({ description: 'The ID of the device' })),
    MeterSubType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MeterSubTypeUnknown'),
          Type.Literal('MeterSubTypeCold'),
          Type.Literal('MeterSubTypeHeat'),
          Type.Literal('MeterSubTypeChargingStation'),
          Type.Literal('MeterSubTypeElectricity'),
          Type.Literal('MeterSubTypeWater'),
          Type.Literal('MeterSubTypeGas'),
          Type.Literal('MeterSubTypeElectricityHeat'),
          Type.Literal('MeterSubTypeTemperature'),
          Type.Literal('MeterSubTypeVirtualBattery'),
        ],
        { description: 'The Sub Type of this Meter.' },
      ),
    ),
    Name: Type.Optional(Type.String({ description: 'The Name of the Device' })),
    PowerFactor: Type.Optional(
      Type.Number({ description: 'The Power Factor (cos phi). Range: 0 - 1' }),
    ),
    PowerFactorL1: Type.Optional(
      Type.Number({ description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1' }),
    ),
    PowerFactorL2: Type.Optional(
      Type.Number({ description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1' }),
    ),
    PowerFactorL3: Type.Optional(
      Type.Number({ description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1' }),
    ),
    Serial: Type.Optional(Type.Integer({ description: 'The Serial number' })),
    Temperature: Type.Optional(Type.Number({ description: 'The Temperature (in degree celsius)' })),
    ValueDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The Date of the Value (in UTC). If this is null the Server Time is used.',
      }),
    ),
    Voltage: Type.Optional(Type.Number({ description: 'The Voltage (in V)' })),
    VoltageL1: Type.Optional(Type.Number({ description: 'The Voltage Phase L1 (in V)' })),
    VoltageL2: Type.Optional(Type.Number({ description: 'The Voltage Phase L2 (in V)' })),
    VoltageL3: Type.Optional(Type.Number({ description: 'The Voltage Phase L3 (in V)' })),
  },
  { ref: 'DeviceToPost', description: 'Container Class for the Web API' },
)

export type DeviceToPost = Static<typeof DeviceToPostSchema>

export const FolderDataSchema = Type.Object(
  {
    ElectricityCounterValue: Type.Optional(
      Type.Number({ description: 'The Counter values for electricity (kWh)' }),
    ),
    ElectricityPower: Type.Optional(Type.Number({ description: 'The Power for electricity (kW)' })),
    GasCounterValue: Type.Optional(Type.Number({ description: 'The Counter values for Gas (m3)' })),
    GasFlowRate: Type.Optional(Type.Number({ description: 'The Flow Rate for Gas (m3/h)' })),
    HeatCounterValue: Type.Optional(
      Type.Number({ description: 'The Counter values for Heat (kWh)' }),
    ),
    HeatPower: Type.Optional(Type.Number({ description: 'The Power for Heat (kW)' })),
    WaterCounterValue: Type.Optional(
      Type.Number({ description: 'The Counter values for Water (m3)' }),
    ),
    WaterFlowRate: Type.Optional(Type.Number({ description: 'The Flow Rate for Water (m3/h)' })),
  },
  { ref: 'FolderData', description: 'Container class for the folder API' },
)

export type FolderData = Static<typeof FolderDataSchema>

export const FolderMenuItemSchema = Type.Cyclic(
  {
    FolderMenuItemSchema: Type.Object(
      {
        AutoExportSettings: Type.Optional(AutoExportSettingsSchema),
        Children: Type.Optional(
          Type.Array(Type.Ref('FolderMenuItemSchema'), {
            description: 'Children folder menu items (sub folder menu items)',
          }),
        ),
        Description: Type.Optional(Type.String({ description: 'The Description of the folder' })),
        FolderType: Type.Optional(
          Type.Union(
            [
              Type.Literal('Folder'),
              Type.Literal('Location'),
              Type.Literal('Factory'),
              Type.Literal('House'),
              Type.Literal('Office'),
              Type.Literal('Machine'),
              Type.Literal('VirtualMeter'),
              Type.Literal('ElecticityFolder'),
              Type.Literal('WaterFolder'),
              Type.Literal('HeatFolder'),
              Type.Literal('GasFolder'),
              Type.Literal('TemperatureFolder'),
              Type.Literal('Sun'),
              Type.Literal('Light'),
              Type.Literal('Ice'),
              Type.Literal('Sofa'),
              Type.Literal('Food'),
              Type.Literal('Coffee'),
              Type.Literal('Car'),
              Type.Literal('ChargingStation'),
              Type.Literal('Meter'),
              Type.Literal('User'),
              Type.Literal('Trash'),
              Type.Literal('GridPhotovoltaicPowerSystem'),
            ],
            { description: 'The folder type of the item' },
          ),
        ),
        Icon: Type.Optional(Type.String({ description: 'The path to the Icon of this folder' })),
        Id: Type.Optional(Type.String({ description: 'The id of the folder menu item' })),
        MeterSerialNumber: Type.Optional(
          Type.String({
            description:
              'The serial number if the folder menu item is a meter. \r\n            Serial number is handled as a string, as javascript on client side cannot handle long integers properly.',
          }),
        ),
        Name: Type.Optional(Type.String({ description: 'The Name of the item' })),
        UserId: Type.Optional(
          Type.String({
            description: 'The ID of the user of this folder (only for foldertype user)',
          }),
        ),
      },
      { description: 'A folder menu item' },
    ),
  },
  'FolderMenuItemSchema',
  { ref: 'FolderMenuItem' },
)

export type FolderMenuItem = Static<typeof FolderMenuItemSchema>

export const FolderMenuConfigurationSchema = Type.Object(
  {
    BrowserTimeZoneName: Type.Optional(
      Type.String({ description: 'The time zone name taken from the browser' }),
    ),
    BrowserUtcTime: Type.Optional(
      Type.String({ description: 'The UTC time taken from the browser' }),
    ),
    Items: Type.Optional(Type.Array(FolderMenuItemSchema)),
  },
  {
    ref: 'FolderMenuConfiguration',
    description: "Container Class for the Web API representing a folder menu and it's items",
  },
)

export type FolderMenuConfiguration = Static<typeof FolderMenuConfigurationSchema>

export const FolderSettingsSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.String({ description: 'The Description of the folder or meter' }),
    ),
    Enable: Type.Optional(
      Type.Boolean({ description: 'Flag if the meter is enabled (folder not supported yet)' }),
    ),
    FolderType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Folder'),
          Type.Literal('Location'),
          Type.Literal('Factory'),
          Type.Literal('House'),
          Type.Literal('Office'),
          Type.Literal('Machine'),
          Type.Literal('VirtualMeter'),
          Type.Literal('ElecticityFolder'),
          Type.Literal('WaterFolder'),
          Type.Literal('HeatFolder'),
          Type.Literal('GasFolder'),
          Type.Literal('TemperatureFolder'),
          Type.Literal('Sun'),
          Type.Literal('Light'),
          Type.Literal('Ice'),
          Type.Literal('Sofa'),
          Type.Literal('Food'),
          Type.Literal('Coffee'),
          Type.Literal('Car'),
          Type.Literal('ChargingStation'),
          Type.Literal('Meter'),
          Type.Literal('User'),
          Type.Literal('Trash'),
          Type.Literal('GridPhotovoltaicPowerSystem'),
        ],
        { description: 'The Type of the folder' },
      ),
    ),
    Name: Type.Optional(Type.String({ description: 'The Name of the folder or meter' })),
    ParentFolderId: Type.Optional(
      Type.String({ description: 'The parent folder ID of this item' }),
    ),
    SerialNumber: Type.Optional(Type.Integer({ description: 'The serial number (meter only)' })),
    UseableForVirtualBillingMeters: Type.Optional(
      Type.Boolean({
        description: 'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
      }),
    ),
    ValueCorrection: Type.Optional(
      Type.Number({ description: 'The value correction on this meter' }),
    ),
    ValueCorrectionParentFolder: Type.Optional(
      Type.Number({
        description: 'The value correction on all parent folders. but not on the meter itself',
      }),
    ),
    VisualizationName: Type.Optional(
      Type.String({ description: 'The name of the visualization of the folder' }),
    ),
  },
  { ref: 'FolderSettings', description: 'Container for the folder settings' },
)

export type FolderSettings = Static<typeof FolderSettingsSchema>

export const InputConfigurationContainerSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'The Name of the Input' })),
    Number: Type.Optional(
      Type.Integer({ description: 'The number of the Input. (1 for Input 1)' }),
    ),
    OffText: Type.Optional(
      Type.String({ description: 'The visualization text for an OFF action' }),
    ),
    OnText: Type.Optional(Type.String({ description: 'The visualization text for an ON action' })),
    Type: Type.Optional(
      Type.Union([Type.Literal('TariffInput'), Type.Literal('DigitalInput')], {
        description: 'The Type of the output',
      }),
    ),
  },
  {
    ref: 'InputConfigurationContainer',
    description: 'Configuration for the input of a meter (digital inputs)',
  },
)

export type InputConfigurationContainer = Static<typeof InputConfigurationContainerSchema>

export const InputInformationSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'The Name of the Input' })),
    Number: Type.Optional(
      Type.Integer({
        description: 'The Number of this Input. Use this as ID to switch it on or off.',
      }),
    ),
  },
  { ref: 'InputInformation', description: 'Informations about the Inputs of a Meter or Folder' },
)

export type InputInformation = Static<typeof InputInformationSchema>

export const MBusDataSchema = Type.Object(
  {
    Date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The Date of the M-BUS Telegram Readout (in UTC). If this is null the Server Time is used.',
      }),
    ),
    Telegram: Type.Optional(
      Type.String({
        description:
          'The M-BUS Telegram as Hex string. \r\n            Example: 68 1F 1F 68 08 02 72 78 56 34 12 24 40 01 07 55 00 00 00 03 13 15 31 00 DA 02 3B 13 01 8B 60 04 37 18 02 18 16',
      }),
    ),
  },
  { ref: 'MBusData' },
)

export type MBusData = Static<typeof MBusDataSchema>

export const OutputInformationSchema = Type.Object(
  {
    ActionType: Type.Optional(
      Type.Union([Type.Literal('OnOffAction'), Type.Literal('AnalogAction')], {
        description: 'The type of the Output',
      }),
    ),
    Name: Type.Optional(Type.String({ description: 'The Name of the Output' })),
    Number: Type.Optional(
      Type.Integer({
        description: 'The Number of this Output. Use this as ID to switch it on or off.',
      }),
    ),
    ObisCode: Type.Optional(Type.String({ description: 'The Obis Code for this Output' })),
  },
  { ref: 'OutputInformation', description: 'Informations about the Outputs of a Meter or Folder' },
)

export type OutputInformation = Static<typeof OutputInformationSchema>

export const MeterFolderInformationSchema = Type.Object(
  {
    CommunicationModuleFirmwareVersion: Type.Optional(
      Type.Integer({ description: 'The Version of the Communication Module (if exists)' }),
    ),
    CommunicationModuleHardwareVersion: Type.Optional(
      Type.Integer({ description: 'The Version of the Communication Module (if exists)' }),
    ),
    FirmwareVersion: Type.Optional(
      Type.Integer({ description: 'The Firmware Version of a Meter' }),
    ),
    HardwareVersion: Type.Optional(
      Type.Integer({ description: 'The Hardware Version of a Meter.' }),
    ),
    InputInformations: Type.Optional(
      Type.Array(InputInformationSchema, {
        description: 'Informations about the available Inputs',
      }),
    ),
    IsFolder: Type.Optional(Type.Boolean({ description: "Flag if it's a Folder or a Meter" })),
    Name: Type.Optional(Type.String({ description: 'Name of the Meter or Folder' })),
    OutputInformations: Type.Optional(
      Type.Array(OutputInformationSchema, {
        description: 'Informations about the available Outputs',
      }),
    ),
  },
  { ref: 'MeterFolderInformation', description: 'Container Class for the Web API' },
)

export type MeterFolderInformation = Static<typeof MeterFolderInformationSchema>

export const MeterFolderInformationToPostSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'The ID of the device or folder' })),
    Name: Type.Optional(Type.String({ description: 'Name of the Meter or Folder' })),
  },
  {
    ref: 'MeterFolderInformationToPost',
    description: 'Container for a Meter or Folder Information to Post',
  },
)

export type MeterFolderInformationToPost = Static<typeof MeterFolderInformationToPostSchema>

export const ObjectSchema = Type.Object({}, { ref: 'Object' })

export type Object = Static<typeof ObjectSchema>

export const OutputConfigurationContainerSchema = Type.Object(
  {
    DigitalOutputNoConnectionAction: Type.Optional(
      Type.Union(
        [
          Type.Literal('Nothing'),
          Type.Literal('TurnOff'),
          Type.Literal('TurnOn'),
          Type.Literal('SetPwmValue'),
        ],
        { description: 'The Action when the device has lost the connection' },
      ),
    ),
    Name: Type.Optional(Type.String({ description: 'The Name of the Output' })),
    Number: Type.Optional(
      Type.Integer({ description: 'The number of the Output. (1 for Output 1, 2 for Output 2)' }),
    ),
    S0PulseValue: Type.Optional(
      Type.Union([Type.Literal('PulseValue1000Kwh'), Type.Literal('PulseValue10000Kwh')], {
        description: 'The S0 Pulse Value',
      }),
    ),
    Type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ImpulseOutputActiveEnergy'),
          Type.Literal('ImpulseOutputActiveEnergyImport'),
          Type.Literal('ImpulseOutputActiveEnergyExport'),
          Type.Literal('ImpulseOutputReactiveEnergy'),
          Type.Literal('DigitalOutput'),
          Type.Literal('AnalogPwmSignalOutput'),
          Type.Literal('Disabled'),
        ],
        { description: 'The Type of the output' },
      ),
    ),
  },
  {
    ref: 'OutputConfigurationContainer',
    description: 'Configuration for the outputs of a meter (analog/digital outputs)',
  },
)

export type OutputConfigurationContainer = Static<typeof OutputConfigurationContainerSchema>

export const PicoChargingDataSchema = Type.Object(
  {
    ActiveChargingEnergy: Type.Optional(
      Type.Number({ description: 'The energy used by this active charging (in kWh)' }),
    ),
    ActiveChargingPower: Type.Optional(
      Type.Number({ description: 'The power of the active charging (in kW)' }),
    ),
    ConnectionMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('NetworkToCloudConnectionMode_NoConnection'),
          Type.Literal('NetworkToCloudConnectionMode_DirectWiFiConnection'),
          Type.Literal('NetworkToCloudConnectionMode_GPRSConnection'),
          Type.Literal('NetworkToCloudConnectionMode_NBIotConnection'),
          Type.Literal('NetworkToCloudConnectionMode_LteCatM1Connection'),
          Type.Literal('NetworkToCloudConnectionMode_MeshWiFiConnection'),
          Type.Literal('NetworkToCloudConnectionMode_MeshMobileConnection'),
        ],
        { description: 'The mode how this station is connected to the cloud' },
      ),
    ),
    Duration: Type.Optional(
      Type.Integer({ description: 'The duration of this charging in seconds' }),
    ),
    LastWarningOrError: Type.Optional(
      Type.Union(
        [
          Type.Literal('MeterDataloggerEvent'),
          Type.Literal('MeterRestart'),
          Type.Literal('PowerDown'),
          Type.Literal('MissingPhaseL1'),
          Type.Literal('MissingPhaseL2'),
          Type.Literal('MissingPhaseL3'),
          Type.Literal('TamperDetectionCover'),
          Type.Literal('MagneticFieldDetection'),
          Type.Literal('ClockAdjusted'),
          Type.Literal('Overvoltage'),
          Type.Literal('Undervoltage'),
          Type.Literal('OvervoltageL1'),
          Type.Literal('OvervoltageL2'),
          Type.Literal('OvervoltageL3'),
          Type.Literal('ChargingTransaction'),
          Type.Literal('PicoErrorControllerPanic'),
          Type.Literal('PicoErrorMidServicePanic'),
          Type.Literal('PicoWarningRcdTriggered'),
          Type.Literal('PicoWarningCableLockError'),
          Type.Literal('PicoWarningDiodeFailure'),
          Type.Literal('PicoWarningOverload'),
          Type.Literal('PicoWarningHighTemperature'),
        ],
        {
          description:
            'The last warning or error of the station. This message is only shown if the warning or error happend in the last 5 minutes.',
        },
      ),
    ),
    LastWarningOrErrorMessage: Type.Optional(
      Type.String({ description: 'The message of the last warning or error of the station.' }),
    ),
    LastWarningOrErrorTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the LastWarningOrError happend',
      }),
    ),
    LoadSheddingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('MaxCurrent'),
          Type.Literal('HalfCurrent'),
          Type.Literal('MinCurrent'),
          Type.Literal('NoCurrent'),
        ],
        {
          description:
            'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
        },
      ),
    ),
    LoadmanagementGroupName: Type.Optional(
      Type.String({
        description:
          'The name of the loadmanagement group. Or string.empty if the station is not in a group',
      }),
    ),
    MaxAllowedChargingCurrent: Type.Optional(
      Type.Integer({ description: 'Max allowed charging current in A' }),
    ),
    MaxDynamicCurrent: Type.Optional(
      Type.Integer({
        description:
          'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
      }),
    ),
    MaxLoadmanagementGroupCurrent: Type.Optional(
      Type.Integer({
        description:
          'Max. current of the loadmanagement group of this station (if there is any) in A',
      }),
    ),
    MaxStationCurrent: Type.Optional(
      Type.Integer({ description: 'Max. current of the station in A' }),
    ),
    MinStationCurrent: Type.Optional(
      Type.Integer({ description: 'Min. current of the station in A' }),
    ),
    State: Type.Optional(
      Type.Union(
        [
          Type.Literal('Booting'),
          Type.Literal('ReadyNoCarConnected'),
          Type.Literal('ReadyCarConnected'),
          Type.Literal('StartedWaitForCar'),
          Type.Literal('Charging'),
          Type.Literal('Installation'),
          Type.Literal('Authorize'),
          Type.Literal('Offline'),
        ],
        { description: 'The state of the charging station', readOnly: true },
      ),
    ),
    ValueDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date of this values' }),
    ),
  },
  { ref: 'PicoChargingData', description: 'Container class for the pico charging station API' },
)

export type PicoChargingData = Static<typeof PicoChargingDataSchema>

export const PicoChargingHistoryDataSchema = Type.Object(
  {
    Duration: Type.Optional(Type.Integer({ description: 'The duration in seconds' })),
    EnergyUsed: Type.Optional(Type.Number({ description: 'The energy used (in kWh)' })),
    StartTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'The starttime of the charging (in UTC)' }),
    ),
  },
  { ref: 'PicoChargingHistoryData', description: 'Api container for the charging station history' },
)

export type PicoChargingHistoryData = Static<typeof PicoChargingHistoryDataSchema>

export const PicoLoadmanagementGroupDtoSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'The ID of the loadmanagement group' })),
    MaxCurrent: Type.Optional(
      Type.Number({ description: 'The max current of this loadmanagement group' }),
    ),
    Name: Type.Optional(Type.String({ description: 'The name of the station' })),
    NumberOfStations: Type.Optional(
      Type.Integer({ description: 'The number of assigned stations' }),
    ),
  },
  { ref: 'PicoLoadmanagementGroupDto', description: 'DTO for the pico loadmanagement group' },
)

export type PicoLoadmanagementGroupDto = Static<typeof PicoLoadmanagementGroupDtoSchema>

export const PicoSettingsDtoSchema = Type.Object(
  {
    AuthenticationType: Type.Optional(
      Type.Union([Type.Literal('None'), Type.Literal('Backend')], {
        description: 'The authentication type',
      }),
    ),
    CarIdDetection: Type.Optional(
      Type.Boolean({ description: 'Flag if the car id detection is enabled' }),
    ),
    DisplayBrightness: Type.Optional(
      Type.String({
        description: 'The Brightness of the LCD Matrix display. 0 = minimum, 255 = maximum',
      }),
    ),
    DnsName: Type.Optional(Type.String({ description: "The DNS name of the pico's internal ip" })),
    FixCableLockEnable: Type.Optional(
      Type.Boolean({ description: 'Enable the fix lock of the charging cable' }),
    ),
    IdleImageUrl: Type.Optional(Type.String({ description: 'The url of the idle image' })),
    InternalIp: Type.Optional(Type.String({ description: 'The internal IP address' })),
    LoadmanagementGroupId: Type.Optional(
      Type.String({ description: 'The ID of the loadmanagement group' }),
    ),
    MaxCurrent: Type.Optional(
      Type.Integer({ description: 'The max current of this station (in A)' }),
    ),
    MinCurrent: Type.Optional(
      Type.Integer({ description: 'The max current of this station (in A)' }),
    ),
    ModbusTcp: Type.Optional(Type.Boolean({ description: 'Flag if ModbusTcp is enabled' })),
    Name: Type.Optional(Type.String({ description: 'The name of the station' })),
    SerialNumber: Type.Optional(Type.String({ description: 'The Serial number of the station' })),
  },
  { ref: 'PicoSettingsDto', description: 'DTO for the pico charging station settings' },
)

export type PicoSettingsDto = Static<typeof PicoSettingsDtoSchema>

export const RegisterRealtimeApiDataSchema = Type.Object(
  {
    ApiUrl: Type.Optional(
      Type.String({
        description: 'The URL of your endpoint. To this endpoint all the values are send to.',
      }),
    ),
    BasicAuthPassword: Type.Optional(
      Type.String({
        description: 'The Password (basic auth) of your endpoint. Leave empty of none.',
      }),
    ),
    BasicAuthUsername: Type.Optional(
      Type.String({
        description: 'The Username (basic auth) of your endpoint. Leave empty of none.',
      }),
    ),
    Id: Type.Optional(Type.String({ description: 'The ID of the registration' })),
    MeterId: Type.Optional(
      Type.String({
        description:
          'The ID of the Meter. Just used if the RegistrationType is "SingleMeterRegistration".',
      }),
    ),
    RegistrationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Disabled'),
          Type.Literal('SingleMeterRegistration'),
          Type.Literal('UserRegistration'),
        ],
        { description: 'The Type of this registration (per meter, per user, ...)' },
      ),
    ),
    SerialNumber: Type.Optional(
      Type.String({
        description:
          'The serial number of the Meter. Just used if the RegistrationType is "SingleMeterRegistration" and the MeterId is null. \r\n            Example: 1 SME 01 63000000 or 6300000',
      }),
    ),
  },
  {
    ref: 'RegisterRealtimeApiData',
    description: 'Container class for the register realtime API API',
  },
)

export type RegisterRealtimeApiData = Static<typeof RegisterRealtimeApiDataSchema>

export const SwitchConfigurationContainerSchema = Type.Object(
  {
    CanSwitchOff: Type.Optional(
      Type.Boolean({ description: 'Flag if the switch can be turned off or is always on.' }),
    ),
    Number: Type.Optional(
      Type.Integer({ description: 'The number of the phase. (e.g. 1 for Phase L1)' }),
    ),
  },
  { ref: 'SwitchConfigurationContainer', description: 'The configuration for a phase switch' },
)

export type SwitchConfigurationContainer = Static<typeof SwitchConfigurationContainerSchema>

export const SmartMeDeviceConfigurationContainerSchema = Type.Object(
  {
    DeviceEncryptionKey: Type.Optional(
      Type.String({
        description:
          'The encryption key used to decrypt messages received from an external meter (used only for the smart-me modules)',
      }),
    ),
    DevicePinCode: Type.Optional(
      Type.String({
        description: 'PIN code to enter on a external meter (e.g. for the FNN meters)',
      }),
    ),
    DnsUpdateState: Type.Optional(
      Type.Union(
        [
          Type.Literal('NoUpdate'),
          Type.Literal('DnsUpdatePublicIp'),
          Type.Literal('DnsUpdateInternalIp'),
        ],
        {
          description:
            'Configuration of the dynamic DNS service. More information: http://wiki.smart-me.com/index.php/Dynamisches_DNS',
        },
      ),
    ),
    EnableModbusTcp: Type.Optional(
      Type.Boolean({ description: 'Enables or disables Modbus TCP (if the meter supports it).' }),
    ),
    Id: Type.Optional(Type.String({ description: 'The ID of the device' })),
    InputConfiguration: Type.Optional(
      Type.Array(InputConfigurationContainerSchema, {
        description: 'The configuration for the intput outputs',
      }),
    ),
    OutputConfiguration: Type.Optional(
      Type.Array(OutputConfigurationContainerSchema, {
        description: 'The configuration for the external outputs',
      }),
    ),
    ShowReactiveEnergy: Type.Optional(
      Type.Boolean({ description: 'Shows the reactive energy values (if the meter supports it).' }),
    ),
    SwitchConfiguration: Type.Optional(
      Type.Array(SwitchConfigurationContainerSchema, {
        description: 'The configuration for the phase switches',
      }),
    ),
    UploadInterval: Type.Optional(
      Type.Union(
        [
          Type.Literal('UploadInterval_1s'),
          Type.Literal('UploadInterval_5s'),
          Type.Literal('UploadInterval_10s'),
          Type.Literal('UploadInterval_30s'),
          Type.Literal('UploadInterval_60s'),
          Type.Literal('UploadInterval_5min'),
          Type.Literal('UploadInterval_15min'),
          Type.Literal('UploadInterval_30min'),
          Type.Literal('UploadInterval_60min'),
          Type.Literal('UploadInterval_6h'),
          Type.Literal('UploadInterval_12h'),
          Type.Literal('UploadInterval_24h'),
        ],
        {
          description:
            'Number of seconds the device will upload the data. For smaller values maybe a professional license is needed.',
        },
      ),
    ),
  },
  {
    ref: 'SmartMeDeviceConfigurationContainer',
    description: 'API Container class for the meter configuration',
  },
)

export type SmartMeDeviceConfigurationContainer = Static<
  typeof SmartMeDeviceConfigurationContainerSchema
>

export const SubUserDataSchema = Type.Object(
  {
    AccessEndDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end date. until this date the user has access',
      }),
    ),
    AccessTimeStartDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start date. From this date the user has access',
      }),
    ),
    Email: Type.Optional(Type.String({ description: 'The Email adress' })),
    Id: Type.Optional(Type.String({ description: 'The ID of the user' })),
    NewPassword: Type.Optional(Type.String({ description: 'If set this is used a new password' })),
    PermissionLevel: Type.Optional(
      Type.Union(
        [Type.Literal('SelectedFolderAndSubfoldersMeters'), Type.Literal('SelectedFolderOnly')],
        { description: 'The permission level of the user' },
      ),
    ),
    Username: Type.Optional(Type.String({ description: 'The username' })),
  },
  { ref: 'SubUserData', description: 'Container data for the sub user' },
)

export type SubUserData = Static<typeof SubUserDataSchema>

export const UserSchema = Type.Cyclic(
  {
    UserSchema: Type.Object(
      {
        ChildUsers: Type.Optional(
          Type.Array(Type.Ref('UserSchema'), { description: 'The Users created by this users.' }),
        ),
        Email: Type.Optional(Type.String({ description: 'The EMail Address of the User' })),
        Id: Type.Optional(Type.Integer({ description: 'The ID of the User' })),
        IdAsString: Type.Optional(Type.String({ description: 'The ID of the user as string' })),
        IsAdmin: Type.Optional(Type.Boolean({ description: 'Flag if this User is an Admin User' })),
        Permissions: Type.Optional(
          Type.Array(Type.String(), { description: 'Additional Permissions' }),
        ),
        Username: Type.Optional(Type.String({ description: 'The Username of the User' })),
      },
      { description: 'Container Class for the Web API' },
    ),
  },
  'UserSchema',
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const VMeterToActivateSchema = Type.Object(
  {
    SerialNumber: Type.Optional(
      Type.String({ description: 'The Serialnumber of the Meter to activate.' }),
    ),
  },
  { ref: 'VMeterToActivate', description: 'Actives a virtual Meter' },
)

export type VMeterToActivate = Static<typeof VMeterToActivateSchema>

export const VMeterToDeactivateSchema = Type.Object(
  { ID: Type.Optional(Type.String({ description: 'The ID of the Virtual meter to deactivate' })) },
  { ref: 'VMeterToDeactivate', description: 'Deactivates a virtual Meter' },
)

export type VMeterToDeactivate = Static<typeof VMeterToDeactivateSchema>

export const ValueDataSchema = Type.Object(
  {
    Obis: Type.Optional(
      Type.String({
        description:
          'The Obis code of this value. \r\n            A description you can find here:\r\n            http://wiki.smart-me.com/index.php/Obis_codes',
      }),
    ),
    Value: Type.Optional(Type.Number({ description: 'The Value' })),
  },
  { ref: 'ValueData', description: 'API Container for a (Device) Value' },
)

export type ValueData = Static<typeof ValueDataSchema>

export const ValuesDataSchema = Type.Object(
  {
    Date: Type.Optional(Type.String({ format: 'date-time', description: 'The Date of the Value' })),
    DeviceId: Type.Optional(Type.String({ description: 'The ID of the device' })),
    Values: Type.Optional(Type.Array(ValueDataSchema, { description: 'All values' })),
  },
  { ref: 'ValuesData', description: 'API Container for a Meter Value' },
)

export type ValuesData = Static<typeof ValuesDataSchema>

export const VirtualTariffSchema = Type.Object(
  {
    Factor: Type.Optional(
      Type.Number({
        description:
          'Says how many of the active power is used in this tariff. This is calculated from the last meter values.',
      }),
    ),
    Id: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    Type: Type.Optional(
      Type.Union([Type.Literal('Battery'), Type.Literal('Solar'), Type.Literal('Normal')]),
    ),
    Unit: Type.Optional(Type.String()),
    Value: Type.Optional(Type.Number({ description: 'The Counter Value of this tariff' })),
  },
  { ref: 'VirtualTariff' },
)

export type VirtualTariff = Static<typeof VirtualTariffSchema>

export const VirtualTariffConsumptionDataSchema = Type.Object(
  {
    Consumption: Type.Optional(
      Type.Number({ description: 'The consumption (e.g. kWh) of this tariff' }),
    ),
    Currency: Type.Optional(Type.String({ description: 'The currency of the price' })),
    Name: Type.Optional(Type.String({ description: 'The Name of this virtual tariff' })),
    Price: Type.Optional(Type.Number({ description: 'The price of the energy in this timerange' })),
    TariffType: Type.Optional(
      Type.Union([Type.Literal('Battery'), Type.Literal('Solar'), Type.Literal('Normal')], {
        description: 'The type of the virtual tariff (e.g. solar)',
      }),
    ),
  },
  {
    ref: 'VirtualTariffConsumptionData',
    description: 'Container class for the virtual tariff consumption',
  },
)

export type VirtualTariffConsumptionData = Static<typeof VirtualTariffConsumptionDataSchema>

export const VirtualTariffsOfFolderSchema = Type.Object(
  {
    Date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The DateTime (UTC) of this virtual tarfifs',
        readOnly: true,
      }),
    ),
    FolderId: Type.Optional(Type.String({ readOnly: true })),
    Name: Type.Optional(Type.String({ description: 'The name of this folder', readOnly: true })),
    VirtualTariffs: Type.Optional(Type.Array(VirtualTariffSchema, { readOnly: true })),
  },
  { ref: 'VirtualTariffsOfFolder' },
)

export type VirtualTariffsOfFolder = Static<typeof VirtualTariffsOfFolderSchema>

export const BasicSecurityScheme = {
  description: 'Basic HTTP Authentication',
  scheme: 'basic',
  type: 'http',
}
