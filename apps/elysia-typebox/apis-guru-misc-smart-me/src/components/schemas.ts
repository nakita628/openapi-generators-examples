import { t } from 'elysia'

export const AccessTokenToPutSchema = t.Object(
  {
    CardId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The ID of the Card' }),
    ),
    UserId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The ID of the User. The credentials provided must have permission to edit the user.\r\n            If no ID is provided, the user in the credentials is taken.',
      }),
    ),
  },
  { description: 'Container Class for the Put action of an Access Token' },
)

export const ActionInformationSchema = t.Object(
  {
    ActionType: t.Optional(
      t.UnionEnum(['OnOffAction', 'AnalogAction'], {
        description: 'The Type of this action.',
        default: undefined,
      }),
    ),
    MaxValue: t.Optional(
      t.Number({
        format: 'double',
        description: 'The maximum value of this action (e.g. for an AnalogAction)',
      }),
    ),
    MinValue: t.Optional(
      t.Number({
        format: 'double',
        description: 'The minimum value of this action (e.g. for an AnalogAction)',
      }),
    ),
    Name: t.Optional(t.String({ description: 'The Name of this action' })),
    ObisCode: t.Optional(
      t.String({ description: 'The Obis Code of this action. This is used as ID.' }),
    ),
  },
  { description: 'The Information about an Action of a device' },
)

export const ActionToPostItemSchema = t.Object(
  {
    ObisCode: t.Optional(t.String({ description: 'The ObisCode (ID) of the Action' })),
    Value: t.Optional(t.Number({ format: 'double', description: 'The Value to Post' })),
  },
  { description: 'Container class for an action item' },
)

export const ActionToPostSchema = t.Object(
  {
    Actions: t.Optional(
      t.Array(ActionToPostItemSchema, { description: 'List with all Actions for this device' }),
    ),
    DeviceID: t.Optional(t.String({ description: 'The ID of the Device' })),
  },
  { description: 'Container Class for an action to post' },
)

export const AdditionalDeviceInformationSchema = t.Object(
  {
    AdditionalMeterSerialNumber: t.Optional(
      t.String({
        description:
          'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
      }),
    ),
    FirmwareVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Firmware Version of a Meter',
      }),
    ),
    HardwareVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Hardware Version of a Meter.',
      }),
    ),
    ID: t.Optional(t.String({ description: 'The ID of the device' })),
    NetworkConnection: t.Optional(
      t.String({
        description:
          'The mode how the device is connected to the network. Valid values are:\r\n            wifi, gprs, ltecatm1, ltenbiot, meshmobile, meshwifi',
      }),
    ),
    NetworkConnectionRSSI: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The connection RSSI value (0 is bad, 100 is best)',
      }),
    ),
  },
  { description: 'Additional Information For a device' },
)

export const AutoExportSettingsSchema = t.Object(
  {
    ExportFormat: t.Optional(t.String({ description: 'The export format' })),
    ExportInterval: t.Optional(
      t.UnionEnum(
        [
          'NoExport',
          'Hourly',
          'Daily',
          'Weekly',
          'Monthly',
          'QuaterYearly',
          'HalfYearly',
          'Yearly',
        ],
        { description: 'The export interval of the auto export', default: undefined },
      ),
    ),
    MeterPointId: t.Optional(t.String({ description: 'The meter point id set by the user' })),
    UploadType: t.Optional(t.String({ description: 'The upload type' })),
  },
  { description: 'Settings for the auto export functionality of a meter' },
)

export const CustomDeviceValuesSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'The Name of the Value.' })),
    Value: t.Optional(t.Number({ format: 'double', description: 'The Value' })),
  },
  { description: 'Container Class for the Custom Device Values' },
)

export const CustomDeviceToPostSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'The ID of the device' })),
    Name: t.Optional(t.String({ description: 'The Name of the Device' })),
    Serial: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Serial number' }),
    ),
    ValueDate: t.Optional(
      t.Date({
        description: 'The Date of the Value (in UTC). If this is null the Server Time is used.',
      }),
    ),
    Values: t.Optional(
      t.Array(CustomDeviceValuesSchema, { description: 'The Values of the custom Device' }),
    ),
  },
  { description: 'Container Class for the Web API' },
)

export const DeviceSchema = t.Object(
  {
    ActivePower: t.Optional(
      t.Number({ format: 'double', description: 'The Actvie Power or current flow rate' }),
    ),
    ActivePowerL1: t.Optional(
      t.Number({ format: 'double', description: 'The Actvie Power Phase L1' }),
    ),
    ActivePowerL2: t.Optional(
      t.Number({ format: 'double', description: 'The Actvie Power Phase L2' }),
    ),
    ActivePowerL3: t.Optional(
      t.Number({ format: 'double', description: 'The Actvie Power Phase L3' }),
    ),
    ActivePowerUnit: t.Optional(t.String({ description: 'The Unit of the Active Power Value' })),
    ActiveTariff: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Number of the Active Tariff',
      }),
    ),
    AdditionalMeterSerialNumber: t.Optional(
      t.String({
        description:
          'An additional Meter serial number. e.g. the number of a meter a smart-me device is connected to.',
      }),
    ),
    AnalogOutput1: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The analog output number 1 (PWM signal) (0 - 32183)',
      }),
    ),
    AnalogOutput2: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The analog output number 2 (PWM signal) (0 - 32183)',
      }),
    ),
    ChargingStationState: t.Optional(
      t.UnionEnum(
        [
          'Booting',
          'ReadyNoCarConnected',
          'ReadyCarConnected',
          'StartedWaitForCar',
          'Charging',
          'Installation',
          'Authorize',
          'Offline',
        ],
        {
          description:
            'The state of a pico charging station. (Only available for pico charging stations)',
          default: undefined,
        },
      ),
    ),
    CounterReading: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading (Total Energy used)' }),
    ),
    CounterReadingExport: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading only export' }),
    ),
    CounterReadingImport: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading only import' }),
    ),
    CounterReadingT1: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Tariff 1' }),
    ),
    CounterReadingT2: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Tariff 2' }),
    ),
    CounterReadingT3: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Tariff 3' }),
    ),
    CounterReadingT4: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Tariff 4' }),
    ),
    CounterReadingUnit: t.Optional(t.String({ description: 'The Unit of the Counter Reading' })),
    Current: t.Optional(t.Number({ format: 'double', description: 'The Current (in A)' })),
    CurrentL1: t.Optional(
      t.Number({ format: 'double', description: 'The Current Phase L1 (in A)' }),
    ),
    CurrentL2: t.Optional(
      t.Number({ format: 'double', description: 'The Current Phase L2 (in A)' }),
    ),
    CurrentL3: t.Optional(
      t.Number({ format: 'double', description: 'The Current Phase L3 (in A)' }),
    ),
    DeviceEnergyType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The Energy Type of this device', default: undefined },
      ),
    ),
    DigitalInput1: t.Optional(t.Boolean({ description: 'The digital input number 1' })),
    DigitalInput2: t.Optional(t.Boolean({ description: 'The digital input number 2' })),
    DigitalOutput1: t.Optional(t.Boolean({ description: 'The digital output number 1' })),
    DigitalOutput2: t.Optional(t.Boolean({ description: 'The digital output number 2' })),
    FamilyType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The Family Type of the device.', default: undefined },
      ),
    ),
    FlowRate: t.Optional(
      t.Number({ format: 'double', description: 'The current flow rate (e.g. m3/h)' }),
    ),
    Id: t.Optional(t.String({ description: 'The ID of the device' })),
    MeterSubType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The sub meter type (e.g. warmwater or coldwater)', default: undefined },
      ),
    ),
    Name: t.Optional(t.String({ description: 'The Name of the Device' })),
    PowerFactor: t.Optional(
      t.Number({ format: 'double', description: 'The Power Factor (cos phi). Range: 0 - 1' }),
    ),
    PowerFactorL1: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1',
      }),
    ),
    PowerFactorL2: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1',
      }),
    ),
    PowerFactorL3: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1',
      }),
    ),
    Serial: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Serial number' }),
    ),
    SwitchOn: t.Optional(t.Boolean({ description: 'Flag if the Switch is on on this device.' })),
    SwitchPhaseL1On: t.Optional(
      t.Boolean({ description: 'Flag if the Phase L1 is on on this device.' }),
    ),
    SwitchPhaseL2On: t.Optional(
      t.Boolean({ description: 'Flag if the Phase L2 is on on this device.' }),
    ),
    SwitchPhaseL3On: t.Optional(
      t.Boolean({ description: 'Flag if the Phase L3 is on on this device.' }),
    ),
    Temperature: t.Optional(
      t.Number({ format: 'double', description: 'The Temperature (in degree celsius)' }),
    ),
    ValueDate: t.Optional(
      t.Date({ description: 'Time of last successful connection the the smart-me Cloud.' }),
    ),
    Voltage: t.Optional(t.Number({ format: 'double', description: 'The Voltage (in V)' })),
    VoltageL1: t.Optional(
      t.Number({ format: 'double', description: 'The Voltage Phase L1 (in V)' }),
    ),
    VoltageL2: t.Optional(
      t.Number({ format: 'double', description: 'The Voltage Phase L2 (in V)' }),
    ),
    VoltageL3: t.Optional(
      t.Number({ format: 'double', description: 'The Voltage Phase L3 (in V)' }),
    ),
  },
  { description: 'Container Class for the Web API' },
)

export const DeviceInPastSchema = t.Object(
  {
    CounterReading: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading (Total Energy used)' }),
    ),
    CounterReadingExport: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Export' }),
    ),
    CounterReadingExportT1: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Export Tariff 1' }),
    ),
    CounterReadingExportT2: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Export Tariff 2' }),
    ),
    CounterReadingExportT3: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Export Tariff 3' }),
    ),
    CounterReadingExportT4: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Export Tariff 4' }),
    ),
    CounterReadingImport: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Import' }),
    ),
    CounterReadingImportT1: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Import Tariff 1' }),
    ),
    CounterReadingImportT2: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Import Tariff 2' }),
    ),
    CounterReadingImportT3: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Import Tariff 3' }),
    ),
    CounterReadingImportT4: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Import Tariff 4' }),
    ),
    CounterReadingT1: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Tariff 1' }),
    ),
    CounterReadingT2: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Tariff 2' }),
    ),
    CounterReadingT3: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Tariff 3' }),
    ),
    CounterReadingT4: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading Tariff 4' }),
    ),
    CounterReadingUnit: t.Optional(t.String({ description: 'The Unit of the Counter Reading' })),
    Date: t.Optional(t.Date({ description: 'The Date of the Values' })),
    Id: t.Optional(t.String({ description: 'The ID of the device' })),
    Serial: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Serial number' }),
    ),
  },
  { description: 'Container Class for the Web API. Conatinas the MeterValues in the Past' },
)

export const DeviceToPostSchema = t.Object(
  {
    ActivePower: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Active Power or current flow rate. In kW or m3/h',
      }),
    ),
    CounterReading: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Meter Counter Reading (Total Energy used) in kWh or m3.',
      }),
    ),
    CounterReadingExport: t.Optional(
      t.Number({ format: 'double', description: 'The Meter Counter Reading only export' }),
    ),
    CounterReadingExportT1: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Meter Counter Reading only export (Tariff 1)',
      }),
    ),
    CounterReadingExportT2: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Meter Counter Reading only export (Tariff 2)',
      }),
    ),
    CounterReadingT1: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Meter Counter Reading Tariff 1 in kWh or m3.',
      }),
    ),
    CounterReadingT2: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Meter Counter Reading Tariff 2 in kWh or m3.',
      }),
    ),
    Current: t.Optional(t.Number({ format: 'double', description: 'The Current (in A)' })),
    CurrentL1: t.Optional(
      t.Number({ format: 'double', description: 'The Current Phase L1 (in A)' }),
    ),
    CurrentL2: t.Optional(
      t.Number({ format: 'double', description: 'The Current Phase L2 (in A)' }),
    ),
    CurrentL3: t.Optional(
      t.Number({ format: 'double', description: 'The Current Phase L3 (in A)' }),
    ),
    DeviceEnergyType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The Energy Type of this device', default: undefined },
      ),
    ),
    DigitalInput1: t.Optional(t.Boolean({ description: 'The digital input number 1' })),
    Id: t.Optional(t.String({ description: 'The ID of the device' })),
    MeterSubType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The Sub Type of this Meter.', default: undefined },
      ),
    ),
    Name: t.Optional(t.String({ description: 'The Name of the Device' })),
    PowerFactor: t.Optional(
      t.Number({ format: 'double', description: 'The Power Factor (cos phi). Range: 0 - 1' }),
    ),
    PowerFactorL1: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Power Factor (cos phi) Phase L1. Range: 0 - 1',
      }),
    ),
    PowerFactorL2: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Power Factor (cos phi) Phase L2. Range: 0 - 1',
      }),
    ),
    PowerFactorL3: t.Optional(
      t.Number({
        format: 'double',
        description: 'The Power Factor (cos phi) Phase L3. Range: 0 - 1',
      }),
    ),
    Serial: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Serial number' }),
    ),
    Temperature: t.Optional(
      t.Number({ format: 'double', description: 'The Temperature (in degree celsius)' }),
    ),
    ValueDate: t.Optional(
      t.Date({
        description: 'The Date of the Value (in UTC). If this is null the Server Time is used.',
      }),
    ),
    Voltage: t.Optional(t.Number({ format: 'double', description: 'The Voltage (in V)' })),
    VoltageL1: t.Optional(
      t.Number({ format: 'double', description: 'The Voltage Phase L1 (in V)' }),
    ),
    VoltageL2: t.Optional(
      t.Number({ format: 'double', description: 'The Voltage Phase L2 (in V)' }),
    ),
    VoltageL3: t.Optional(
      t.Number({ format: 'double', description: 'The Voltage Phase L3 (in V)' }),
    ),
  },
  { description: 'Container Class for the Web API' },
)

export const FolderDataSchema = t.Object(
  {
    ElectricityCounterValue: t.Optional(
      t.Number({ format: 'double', description: 'The Counter values for electricity (kWh)' }),
    ),
    ElectricityPower: t.Optional(
      t.Number({ format: 'double', description: 'The Power for electricity (kW)' }),
    ),
    GasCounterValue: t.Optional(
      t.Number({ format: 'double', description: 'The Counter values for Gas (m3)' }),
    ),
    GasFlowRate: t.Optional(
      t.Number({ format: 'double', description: 'The Flow Rate for Gas (m3/h)' }),
    ),
    HeatCounterValue: t.Optional(
      t.Number({ format: 'double', description: 'The Counter values for Heat (kWh)' }),
    ),
    HeatPower: t.Optional(t.Number({ format: 'double', description: 'The Power for Heat (kW)' })),
    WaterCounterValue: t.Optional(
      t.Number({ format: 'double', description: 'The Counter values for Water (m3)' }),
    ),
    WaterFlowRate: t.Optional(
      t.Number({ format: 'double', description: 'The Flow Rate for Water (m3/h)' }),
    ),
  },
  { description: 'Container class for the folder API' },
)

export const FolderMenuItemSchema = t.Recursive((Self) =>
  t.Object(
    {
      AutoExportSettings: t.Optional(AutoExportSettingsSchema),
      Children: t.Optional(
        t.Array(Self, { description: 'Children folder menu items (sub folder menu items)' }),
      ),
      Description: t.Optional(t.String({ description: 'The Description of the folder' })),
      FolderType: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'The folder type of the item', default: undefined },
        ),
      ),
      Icon: t.Optional(t.String({ description: 'The path to the Icon of this folder' })),
      Id: t.Optional(t.String({ description: 'The id of the folder menu item' })),
      MeterSerialNumber: t.Optional(
        t.String({
          description:
            'The serial number if the folder menu item is a meter. \r\n            Serial number is handled as a string, as javascript on client side cannot handle long integers properly.',
        }),
      ),
      Name: t.Optional(t.String({ description: 'The Name of the item' })),
      UserId: t.Optional(
        t.String({ description: 'The ID of the user of this folder (only for foldertype user)' }),
      ),
    },
    { description: 'A folder menu item' },
  ),
)

export const FolderMenuConfigurationSchema = t.Object(
  {
    BrowserTimeZoneName: t.Optional(
      t.String({ description: 'The time zone name taken from the browser' }),
    ),
    BrowserUtcTime: t.Optional(t.String({ description: 'The UTC time taken from the browser' })),
    Items: t.Optional(t.Array(FolderMenuItemSchema)),
  },
  { description: "Container Class for the Web API representing a folder menu and it's items" },
)

export const FolderSettingsSchema = t.Object(
  {
    Description: t.Optional(t.String({ description: 'The Description of the folder or meter' })),
    Enable: t.Optional(
      t.Boolean({ description: 'Flag if the meter is enabled (folder not supported yet)' }),
    ),
    FolderType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The Type of the folder', default: undefined },
      ),
    ),
    Name: t.Optional(t.String({ description: 'The Name of the folder or meter' })),
    ParentFolderId: t.Optional(t.String({ description: 'The parent folder ID of this item' })),
    SerialNumber: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The serial number (meter only)',
      }),
    ),
    UseableForVirtualBillingMeters: t.Optional(
      t.Boolean({
        description: 'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
      }),
    ),
    ValueCorrection: t.Optional(
      t.Number({ format: 'double', description: 'The value correction on this meter' }),
    ),
    ValueCorrectionParentFolder: t.Optional(
      t.Number({
        format: 'double',
        description: 'The value correction on all parent folders. but not on the meter itself',
      }),
    ),
    VisualizationName: t.Optional(
      t.String({ description: 'The name of the visualization of the folder' }),
    ),
  },
  { description: 'Container for the folder settings' },
)

export const InputConfigurationContainerSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'The Name of the Input' })),
    Number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of the Input. (1 for Input 1)',
      }),
    ),
    OffText: t.Optional(t.String({ description: 'The visualization text for an OFF action' })),
    OnText: t.Optional(t.String({ description: 'The visualization text for an ON action' })),
    Type: t.Optional(
      t.UnionEnum(['TariffInput', 'DigitalInput'], {
        description: 'The Type of the output',
        default: undefined,
      }),
    ),
  },
  { description: 'Configuration for the input of a meter (digital inputs)' },
)

export const InputInformationSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'The Name of the Input' })),
    Number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Number of this Input. Use this as ID to switch it on or off.',
      }),
    ),
  },
  { description: 'Informations about the Inputs of a Meter or Folder' },
)

export const MBusDataSchema = t.Object({
  Date: t.Optional(
    t.Date({
      description:
        'The Date of the M-BUS Telegram Readout (in UTC). If this is null the Server Time is used.',
    }),
  ),
  Telegram: t.Optional(
    t.String({
      description:
        'The M-BUS Telegram as Hex string. \r\n            Example: 68 1F 1F 68 08 02 72 78 56 34 12 24 40 01 07 55 00 00 00 03 13 15 31 00 DA 02 3B 13 01 8B 60 04 37 18 02 18 16',
    }),
  ),
})

export const OutputInformationSchema = t.Object(
  {
    ActionType: t.Optional(
      t.UnionEnum(['OnOffAction', 'AnalogAction'], {
        description: 'The type of the Output',
        default: undefined,
      }),
    ),
    Name: t.Optional(t.String({ description: 'The Name of the Output' })),
    Number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Number of this Output. Use this as ID to switch it on or off.',
      }),
    ),
    ObisCode: t.Optional(t.String({ description: 'The Obis Code for this Output' })),
  },
  { description: 'Informations about the Outputs of a Meter or Folder' },
)

export const MeterFolderInformationSchema = t.Object(
  {
    CommunicationModuleFirmwareVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Version of the Communication Module (if exists)',
      }),
    ),
    CommunicationModuleHardwareVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Version of the Communication Module (if exists)',
      }),
    ),
    FirmwareVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Firmware Version of a Meter',
      }),
    ),
    HardwareVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Hardware Version of a Meter.',
      }),
    ),
    InputInformations: t.Optional(
      t.Array(InputInformationSchema, { description: 'Informations about the available Inputs' }),
    ),
    IsFolder: t.Optional(t.Boolean({ description: "Flag if it's a Folder or a Meter" })),
    Name: t.Optional(t.String({ description: 'Name of the Meter or Folder' })),
    OutputInformations: t.Optional(
      t.Array(OutputInformationSchema, { description: 'Informations about the available Outputs' }),
    ),
  },
  { description: 'Container Class for the Web API' },
)

export const MeterFolderInformationToPostSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'The ID of the device or folder' })),
    Name: t.Optional(t.String({ description: 'Name of the Meter or Folder' })),
  },
  { description: 'Container for a Meter or Folder Information to Post' },
)

export const ObjectSchema = t.Object({})

export const OutputConfigurationContainerSchema = t.Object(
  {
    DigitalOutputNoConnectionAction: t.Optional(
      t.UnionEnum(['Nothing', 'TurnOff', 'TurnOn', 'SetPwmValue'], {
        description: 'The Action when the device has lost the connection',
        default: undefined,
      }),
    ),
    Name: t.Optional(t.String({ description: 'The Name of the Output' })),
    Number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of the Output. (1 for Output 1, 2 for Output 2)',
      }),
    ),
    S0PulseValue: t.Optional(
      t.UnionEnum(['PulseValue1000Kwh', 'PulseValue10000Kwh'], {
        description: 'The S0 Pulse Value',
        default: undefined,
      }),
    ),
    Type: t.Optional(
      t.UnionEnum(
        [
          'ImpulseOutputActiveEnergy',
          'ImpulseOutputActiveEnergyImport',
          'ImpulseOutputActiveEnergyExport',
          'ImpulseOutputReactiveEnergy',
          'DigitalOutput',
          'AnalogPwmSignalOutput',
          'Disabled',
        ],
        { description: 'The Type of the output', default: undefined },
      ),
    ),
  },
  { description: 'Configuration for the outputs of a meter (analog/digital outputs)' },
)

export const PicoChargingDataSchema = t.Object(
  {
    ActiveChargingEnergy: t.Optional(
      t.Number({
        format: 'double',
        description: 'The energy used by this active charging (in kWh)',
      }),
    ),
    ActiveChargingPower: t.Optional(
      t.Number({ format: 'double', description: 'The power of the active charging (in kW)' }),
    ),
    ConnectionMode: t.Optional(
      t.UnionEnum(
        [
          'NetworkToCloudConnectionMode_NoConnection',
          'NetworkToCloudConnectionMode_DirectWiFiConnection',
          'NetworkToCloudConnectionMode_GPRSConnection',
          'NetworkToCloudConnectionMode_NBIotConnection',
          'NetworkToCloudConnectionMode_LteCatM1Connection',
          'NetworkToCloudConnectionMode_MeshWiFiConnection',
          'NetworkToCloudConnectionMode_MeshMobileConnection',
        ],
        { description: 'The mode how this station is connected to the cloud', default: undefined },
      ),
    ),
    Duration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The duration of this charging in seconds',
      }),
    ),
    LastWarningOrError: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The last warning or error of the station. This message is only shown if the warning or error happend in the last 5 minutes.',
          default: undefined,
        },
      ),
    ),
    LastWarningOrErrorMessage: t.Optional(
      t.String({ description: 'The message of the last warning or error of the station.' }),
    ),
    LastWarningOrErrorTime: t.Optional(
      t.Date({ description: 'The time when the LastWarningOrError happend' }),
    ),
    LoadSheddingState: t.Optional(
      t.UnionEnum(['MaxCurrent', 'HalfCurrent', 'MinCurrent', 'NoCurrent'], {
        description:
          'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
        default: undefined,
      }),
    ),
    LoadmanagementGroupName: t.Optional(
      t.String({
        description:
          'The name of the loadmanagement group. Or string.empty if the station is not in a group',
      }),
    ),
    MaxAllowedChargingCurrent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max allowed charging current in A',
      }),
    ),
    MaxDynamicCurrent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Max. dynamic current (e.g. set over API or Modbus TCP) of this station or the loadmanagement group of the station if the station is in a group. in A',
      }),
    ),
    MaxLoadmanagementGroupCurrent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Max. current of the loadmanagement group of this station (if there is any) in A',
      }),
    ),
    MaxStationCurrent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max. current of the station in A',
      }),
    ),
    MinStationCurrent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Min. current of the station in A',
      }),
    ),
    State: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'Booting',
          'ReadyNoCarConnected',
          'ReadyCarConnected',
          'StartedWaitForCar',
          'Charging',
          'Installation',
          'Authorize',
          'Offline',
        ],
        { description: 'The state of the charging station', readOnly: true, default: undefined },
      ),
    ),
    ValueDate: t.Optional(t.Date({ description: 'The date of this values' })),
  },
  { description: 'Container class for the pico charging station API' },
)

export const PicoChargingHistoryDataSchema = t.Object(
  {
    Duration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The duration in seconds',
      }),
    ),
    EnergyUsed: t.Optional(t.Number({ format: 'double', description: 'The energy used (in kWh)' })),
    StartTime: t.Optional(t.Date({ description: 'The starttime of the charging (in UTC)' })),
  },
  { description: 'Api container for the charging station history' },
)

export const PicoLoadmanagementGroupDtoSchema = t.Object(
  {
    Id: t.Optional(t.String({ description: 'The ID of the loadmanagement group' })),
    MaxCurrent: t.Optional(
      t.Number({ format: 'double', description: 'The max current of this loadmanagement group' }),
    ),
    Name: t.Optional(t.String({ description: 'The name of the station' })),
    NumberOfStations: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of assigned stations',
      }),
    ),
  },
  { description: 'DTO for the pico loadmanagement group' },
)

export const PicoSettingsDtoSchema = t.Object(
  {
    AuthenticationType: t.Optional(
      t.UnionEnum(['None', 'Backend'], {
        description: 'The authentication type',
        default: undefined,
      }),
    ),
    CarIdDetection: t.Optional(
      t.Boolean({ description: 'Flag if the car id detection is enabled' }),
    ),
    DisplayBrightness: t.Optional(
      t.String({
        format: 'byte',
        description: 'The Brightness of the LCD Matrix display. 0 = minimum, 255 = maximum',
      }),
    ),
    DnsName: t.Optional(t.String({ description: "The DNS name of the pico's internal ip" })),
    FixCableLockEnable: t.Optional(
      t.Boolean({ description: 'Enable the fix lock of the charging cable' }),
    ),
    IdleImageUrl: t.Optional(t.String({ description: 'The url of the idle image' })),
    InternalIp: t.Optional(t.String({ description: 'The internal IP address' })),
    LoadmanagementGroupId: t.Optional(
      t.String({ description: 'The ID of the loadmanagement group' }),
    ),
    MaxCurrent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The max current of this station (in A)',
      }),
    ),
    MinCurrent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The max current of this station (in A)',
      }),
    ),
    ModbusTcp: t.Optional(t.Boolean({ description: 'Flag if ModbusTcp is enabled' })),
    Name: t.Optional(t.String({ description: 'The name of the station' })),
    SerialNumber: t.Optional(t.String({ description: 'The Serial number of the station' })),
  },
  { description: 'DTO for the pico charging station settings' },
)

export const RegisterRealtimeApiDataSchema = t.Object(
  {
    ApiUrl: t.Optional(
      t.String({
        description: 'The URL of your endpoint. To this endpoint all the values are send to.',
      }),
    ),
    BasicAuthPassword: t.Optional(
      t.String({ description: 'The Password (basic auth) of your endpoint. Leave empty of none.' }),
    ),
    BasicAuthUsername: t.Optional(
      t.String({ description: 'The Username (basic auth) of your endpoint. Leave empty of none.' }),
    ),
    Id: t.Optional(t.String({ description: 'The ID of the registration' })),
    MeterId: t.Optional(
      t.String({
        description:
          'The ID of the Meter. Just used if the RegistrationType is "SingleMeterRegistration".',
      }),
    ),
    RegistrationType: t.Optional(
      t.UnionEnum(['Disabled', 'SingleMeterRegistration', 'UserRegistration'], {
        description: 'The Type of this registration (per meter, per user, ...)',
        default: undefined,
      }),
    ),
    SerialNumber: t.Optional(
      t.String({
        description:
          'The serial number of the Meter. Just used if the RegistrationType is "SingleMeterRegistration" and the MeterId is null. \r\n            Example: 1 SME 01 63000000 or 6300000',
      }),
    ),
  },
  { description: 'Container class for the register realtime API API' },
)

export const SwitchConfigurationContainerSchema = t.Object(
  {
    CanSwitchOff: t.Optional(
      t.Boolean({ description: 'Flag if the switch can be turned off or is always on.' }),
    ),
    Number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of the phase. (e.g. 1 for Phase L1)',
      }),
    ),
  },
  { description: 'The configuration for a phase switch' },
)

export const SmartMeDeviceConfigurationContainerSchema = t.Object(
  {
    DeviceEncryptionKey: t.Optional(
      t.String({
        description:
          'The encryption key used to decrypt messages received from an external meter (used only for the smart-me modules)',
      }),
    ),
    DevicePinCode: t.Optional(
      t.String({ description: 'PIN code to enter on a external meter (e.g. for the FNN meters)' }),
    ),
    DnsUpdateState: t.Optional(
      t.UnionEnum(['NoUpdate', 'DnsUpdatePublicIp', 'DnsUpdateInternalIp'], {
        description:
          'Configuration of the dynamic DNS service. More information: http://wiki.smart-me.com/index.php/Dynamisches_DNS',
        default: undefined,
      }),
    ),
    EnableModbusTcp: t.Optional(
      t.Boolean({ description: 'Enables or disables Modbus TCP (if the meter supports it).' }),
    ),
    Id: t.Optional(t.String({ description: 'The ID of the device' })),
    InputConfiguration: t.Optional(
      t.Array(InputConfigurationContainerSchema, {
        description: 'The configuration for the intput outputs',
      }),
    ),
    OutputConfiguration: t.Optional(
      t.Array(OutputConfigurationContainerSchema, {
        description: 'The configuration for the external outputs',
      }),
    ),
    ShowReactiveEnergy: t.Optional(
      t.Boolean({ description: 'Shows the reactive energy values (if the meter supports it).' }),
    ),
    SwitchConfiguration: t.Optional(
      t.Array(SwitchConfigurationContainerSchema, {
        description: 'The configuration for the phase switches',
      }),
    ),
    UploadInterval: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Number of seconds the device will upload the data. For smaller values maybe a professional license is needed.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'API Container class for the meter configuration' },
)

export const SubUserDataSchema = t.Object(
  {
    AccessEndDate: t.Optional(
      t.Date({ description: 'The end date. until this date the user has access' }),
    ),
    AccessTimeStartDate: t.Optional(
      t.Date({ description: 'The start date. From this date the user has access' }),
    ),
    Email: t.Optional(t.String({ description: 'The Email adress' })),
    Id: t.Optional(t.String({ description: 'The ID of the user' })),
    NewPassword: t.Optional(t.String({ description: 'If set this is used a new password' })),
    PermissionLevel: t.Optional(
      t.UnionEnum(['SelectedFolderAndSubfoldersMeters', 'SelectedFolderOnly'], {
        description: 'The permission level of the user',
        default: undefined,
      }),
    ),
    Username: t.Optional(t.String({ description: 'The username' })),
  },
  { description: 'Container data for the sub user' },
)

export const UserSchema = t.Recursive((Self) =>
  t.Object(
    {
      ChildUsers: t.Optional(t.Array(Self, { description: 'The Users created by this users.' })),
      Email: t.Optional(t.String({ description: 'The EMail Address of the User' })),
      Id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The ID of the User',
        }),
      ),
      IdAsString: t.Optional(t.String({ description: 'The ID of the user as string' })),
      IsAdmin: t.Optional(t.Boolean({ description: 'Flag if this User is an Admin User' })),
      Permissions: t.Optional(t.Array(t.String(), { description: 'Additional Permissions' })),
      Username: t.Optional(t.String({ description: 'The Username of the User' })),
    },
    { description: 'Container Class for the Web API' },
  ),
)

export const VMeterToActivateSchema = t.Object(
  {
    SerialNumber: t.Optional(
      t.String({ description: 'The Serialnumber of the Meter to activate.' }),
    ),
  },
  { description: 'Actives a virtual Meter' },
)

export const VMeterToDeactivateSchema = t.Object(
  { ID: t.Optional(t.String({ description: 'The ID of the Virtual meter to deactivate' })) },
  { description: 'Deactivates a virtual Meter' },
)

export const ValueDataSchema = t.Object(
  {
    Obis: t.Optional(
      t.String({
        description:
          'The Obis code of this value. \r\n            A description you can find here:\r\n            http://wiki.smart-me.com/index.php/Obis_codes',
      }),
    ),
    Value: t.Optional(t.Number({ format: 'double', description: 'The Value' })),
  },
  { description: 'API Container for a (Device) Value' },
)

export const ValuesDataSchema = t.Object(
  {
    Date: t.Optional(t.Date({ description: 'The Date of the Value' })),
    DeviceId: t.Optional(t.String({ description: 'The ID of the device' })),
    Values: t.Optional(t.Array(ValueDataSchema, { description: 'All values' })),
  },
  { description: 'API Container for a Meter Value' },
)

export const VirtualTariffSchema = t.Object({
  Factor: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Says how many of the active power is used in this tariff. This is calculated from the last meter values.',
    }),
  ),
  Id: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  Type: t.Optional(t.UnionEnum(['Battery', 'Solar', 'Normal'], { default: undefined })),
  Unit: t.Optional(t.String()),
  Value: t.Optional(
    t.Number({ format: 'double', description: 'The Counter Value of this tariff' }),
  ),
})

export const VirtualTariffConsumptionDataSchema = t.Object(
  {
    Consumption: t.Optional(
      t.Number({ format: 'double', description: 'The consumption (e.g. kWh) of this tariff' }),
    ),
    Currency: t.Optional(t.String({ description: 'The currency of the price' })),
    Name: t.Optional(t.String({ description: 'The Name of this virtual tariff' })),
    Price: t.Optional(
      t.Number({ format: 'double', description: 'The price of the energy in this timerange' }),
    ),
    TariffType: t.Optional(
      t.UnionEnum(['Battery', 'Solar', 'Normal'], {
        description: 'The type of the virtual tariff (e.g. solar)',
        default: undefined,
      }),
    ),
  },
  { description: 'Container class for the virtual tariff consumption' },
)

export const VirtualTariffsOfFolderSchema = t.Object({
  Date: t.ReadonlyOptional(
    t.Date({ description: 'The DateTime (UTC) of this virtual tarfifs', readOnly: true }),
  ),
  FolderId: t.ReadonlyOptional(t.String({ readOnly: true })),
  Name: t.ReadonlyOptional(t.String({ description: 'The name of this folder', readOnly: true })),
  VirtualTariffs: t.ReadonlyOptional(t.Array(VirtualTariffSchema, { readOnly: true })),
})
