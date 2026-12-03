import { Elysia, t } from 'elysia'
import {
  AccessTokenToPutSchema,
  ActionInformationSchema,
  ActionToPostSchema,
  ActionToPostItemSchema,
  AdditionalDeviceInformationSchema,
  AutoExportSettingsSchema,
  CustomDeviceToPostSchema,
  CustomDeviceValuesSchema,
  DeviceSchema,
  DeviceInPastSchema,
  DeviceToPostSchema,
  FolderDataSchema,
  FolderMenuConfigurationSchema,
  FolderMenuItemSchema,
  FolderSettingsSchema,
  InputConfigurationContainerSchema,
  InputInformationSchema,
  MBusDataSchema,
  MeterFolderInformationSchema,
  MeterFolderInformationToPostSchema,
  ObjectSchema,
  OutputConfigurationContainerSchema,
  OutputInformationSchema,
  PicoChargingDataSchema,
  PicoChargingHistoryDataSchema,
  PicoLoadmanagementGroupDtoSchema,
  PicoSettingsDtoSchema,
  RegisterRealtimeApiDataSchema,
  SmartMeDeviceConfigurationContainerSchema,
  SubUserDataSchema,
  SwitchConfigurationContainerSchema,
  UserSchema,
  VMeterToActivateSchema,
  VMeterToDeactivateSchema,
  ValueDataSchema,
  ValuesDataSchema,
  VirtualTariffSchema,
  VirtualTariffConsumptionDataSchema,
  VirtualTariffsOfFolderSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AccessTokenToPut: AccessTokenToPutSchema,
    ActionInformation: ActionInformationSchema,
    ActionToPost: ActionToPostSchema,
    ActionToPostItem: ActionToPostItemSchema,
    AdditionalDeviceInformation: AdditionalDeviceInformationSchema,
    AutoExportSettings: AutoExportSettingsSchema,
    CustomDeviceToPost: CustomDeviceToPostSchema,
    CustomDeviceValues: CustomDeviceValuesSchema,
    Device: DeviceSchema,
    DeviceInPast: DeviceInPastSchema,
    DeviceToPost: DeviceToPostSchema,
    FolderData: FolderDataSchema,
    FolderMenuConfiguration: FolderMenuConfigurationSchema,
    FolderMenuItem: FolderMenuItemSchema,
    FolderSettings: FolderSettingsSchema,
    InputConfigurationContainer: InputConfigurationContainerSchema,
    InputInformation: InputInformationSchema,
    MBusData: MBusDataSchema,
    MeterFolderInformation: MeterFolderInformationSchema,
    MeterFolderInformationToPost: MeterFolderInformationToPostSchema,
    Object: ObjectSchema,
    OutputConfigurationContainer: OutputConfigurationContainerSchema,
    OutputInformation: OutputInformationSchema,
    PicoChargingData: PicoChargingDataSchema,
    PicoChargingHistoryData: PicoChargingHistoryDataSchema,
    PicoLoadmanagementGroupDto: PicoLoadmanagementGroupDtoSchema,
    PicoSettingsDto: PicoSettingsDtoSchema,
    RegisterRealtimeApiData: RegisterRealtimeApiDataSchema,
    SmartMeDeviceConfigurationContainer: SmartMeDeviceConfigurationContainerSchema,
    SubUserData: SubUserDataSchema,
    SwitchConfigurationContainer: SwitchConfigurationContainerSchema,
    User: UserSchema,
    VMeterToActivate: VMeterToActivateSchema,
    VMeterToDeactivate: VMeterToDeactivateSchema,
    ValueData: ValueDataSchema,
    ValuesData: ValuesDataSchema,
    VirtualTariff: VirtualTariffSchema,
    VirtualTariffConsumptionData: VirtualTariffConsumptionDataSchema,
    VirtualTariffsOfFolder: VirtualTariffsOfFolderSchema,
  })
  .put('/api/AccessToken', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccessTokenToPut',
    response: { 200: ApiModel.AccessToken_PutResponse200 },
    detail: {
      tags: ['AccessToken'],
      summary: 'Creates a Access Token to write on a Card (e.g. NFC)',
      description: 'Creates a Access Token to write on a Card (e.g. NFC)',
      operationId: 'AccessToken_Put',
    },
  })
  .get('/api/Account/login', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Object' },
    detail: { tags: ['Account'], operationId: 'Account_Login' },
  })
  .post('/api/Account/login', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Object' },
    detail: { tags: ['Account'], operationId: 'postApiAccountLogin' },
  })
  .post('/api/Actions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActionToPost',
    response: { 204: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Set an action for the specified device.',
      description: 'Set an action for the specified device.',
      operationId: 'Actions_Post',
    },
  })
  .get('/api/Actions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Actions_GetParams,
    response: { 200: ApiModel.Actions_GetResponse200 },
    detail: {
      tags: ['Actions'],
      summary: 'Gets all available Actions of a Device',
      description: 'Gets all available Actions of a Device',
      operationId: 'Actions_Get',
    },
  })
  .get('/api/AdditionalDeviceInformation/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AdditionalDeviceInformation_GetParams,
    response: { 200: 'AdditionalDeviceInformation' },
    detail: {
      tags: ['AdditionalDeviceInformation'],
      summary: 'Gets the additional information (e.g. Firmware Version) about a device.',
      description: 'Gets the additional information (e.g. Firmware Version) about a device.',
      operationId: 'AdditionalDeviceInformation_Get',
    },
  })
  .get('/api/CustomDevice', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.CustomDevice_GetResponse200 },
    detail: {
      tags: ['CustomDevice'],
      summary: 'Gets all Custom Devices',
      description: 'Gets all Devices',
      operationId: 'CustomDevice_Get',
    },
  })
  .post('/api/CustomDevice', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomDeviceToPost',
    response: { 200: 'CustomDeviceToPost', 401: t.Void() },
    detail: {
      tags: ['CustomDevice'],
      summary: "Creates or updates a Custom Device or updates it's values.",
      description:
        "Creates or updates a Custom Device or updates it's values.\r\n            A Custom Device can be any device that like to add some measurement values to the smart-me Cloud.\r\n            Only use a custom device for all non meters.\r\n            For a new device leave the ID empty. To create a device you have to set the DeviceEnergyType.\r\n            To update values, add the ID of the device and the values you like to set.  (See the Data Type Model for more Information)",
      operationId: 'CustomDevice_Post',
    },
  })
  .get('/api/CustomDevice/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCustomDeviceByIdParams,
    response: { 200: 'CustomDeviceToPost' },
    detail: {
      tags: ['CustomDevice'],
      summary: "Gets a Custom Device by it's ID",
      description: "Gets a Device by it's ID",
      operationId: 'getApiCustomDeviceById',
    },
  })
  .get('/api/DeviceBySerial', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DeviceBySerial_GetQuery,
    response: { 200: 'Device' },
    detail: {
      tags: ['DeviceBySerial'],
      summary: 'Gets a Device by it\'s Serial Number. The Serial is the part before the "-".',
      description: 'Gets a Device by it\'s Serial Number. The Serial is the part before the "-".',
      operationId: 'DeviceBySerial_Get',
    },
  })
  .get('/api/Devices', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.Devices_GetResponse200 },
    detail: {
      tags: ['Devices'],
      summary: 'Gets all Devices',
      description: 'Gets all Devices',
      operationId: 'Devices_Get',
    },
  })
  .post('/api/Devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceToPost',
    response: { 200: 'DeviceToPost', 401: t.Void() },
    detail: {
      tags: ['Devices'],
      summary: "Creates or updates a Device or updates it's values.",
      description:
        "Creates or updates a Device or updates it's values. \r\n            For a new device leave the ID empty. To create a device you have to set the DeviceEnergyType.\r\n            To update values, add the ID of the device and the values you like to set.  (See the Data Type Model for more Information)",
      operationId: 'Devices_Post',
    },
  })
  .get('/api/Devices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDevicesByIdParams,
    response: { 200: 'Device' },
    detail: {
      tags: ['Devices'],
      summary: "Gets a Device by it's ID",
      description: "Gets a Device by it's ID",
      operationId: 'getApiDevicesById',
    },
  })
  .put('/api/Devices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Devices_PutParams,
    query: ApiModel.Devices_PutQuery,
    response: { 200: 'Object', 401: t.Void(), 405: t.Void() },
    detail: {
      tags: ['Devices'],
      summary:
        'Updates the On/Off Switch on a device. \r\n            For new implementations please use the "actions" command',
      description:
        'Updates the On/Off Switch on a device\r\n            For new implementations please use the "actions" command',
      operationId: 'Devices_Put',
    },
  })
  .get('/api/DevicesByEnergy', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DevicesByEnergy_GetQuery,
    response: { 200: ApiModel.DevicesByEnergy_GetResponse200 },
    detail: {
      tags: ['DevicesByEnergy'],
      summary: 'Gets all Devices for an Energy Type',
      description: 'Gets all Devices for an Energy Type',
      operationId: 'DevicesByEnergy_Get',
    },
  })
  .get('/api/DevicesBySubType', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DevicesBySubType_GetQuery,
    response: { 200: ApiModel.DevicesBySubType_GetResponse200 },
    detail: {
      tags: ['DevicesBySubType'],
      summary: "Gets all Devices by it's Sub Type (e.g. E-Charging Station)",
      description: "Gets all Devices by it's Sub Type (e.g. E-Charging Station)",
      operationId: 'DevicesBySubType_Get',
    },
  })
  .get('/api/FastSendDeviceValues/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.FastSendDeviceValues_GetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['FastSendDeviceValues'],
      summary:
        "Force a device to send the data every second (if supported). This for about 30s.\r\n            Don't use this call to force a device to send the data every second for a longer time.",
      operationId: 'FastSendDeviceValues_Get',
    },
  })
  .get('/api/Folder/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Folder_GetParams,
    response: { 200: 'FolderData' },
    detail: {
      tags: ['Folder'],
      summary: 'Gets the Values for a folder or a meter',
      description: 'Gets the Values for a folder or a meter',
      operationId: 'Folder_Get',
    },
  })
  .get('/api/FolderMenu', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.FolderMenu_GetQuery,
    response: { 200: 'FolderMenuConfiguration' },
    detail: {
      tags: ['FolderMenu'],
      summary: 'Gets the folder menu items (each item might contain child items)',
      operationId: 'FolderMenu_Get',
    },
  })
  .post('/api/FolderMenu', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FolderMenuConfiguration',
    response: { 204: t.Void() },
    detail: {
      tags: ['FolderMenu'],
      summary: 'Creates and updates the folder menu items',
      operationId: 'FolderMenu_Post',
    },
  })
  .get('/api/Health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Object' },
    detail: {
      tags: ['Health'],
      summary:
        'A method returning HTTP 200 OK when queried.\r\n            It is used by Kubernetes probes to determine whether the app is healthy.',
      operationId: 'Health_Get',
    },
  })
  .post('/api/MBus', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MBusData',
    response: { 200: 'Object', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['MBus'],
      summary:
        'M-BUS API: Adds data of a M-BUS Meter to the smart-me Cloud.\r\n            Just send us the M-BUS Telegram (RSP_UD) and we will do the Rest.',
      description:
        'M-BUS API: Adds data of a M-BUS Meter to the smart-me Cloud.\r\n            Just send us the M-BUS Telegram (RSP_UD) and we will do the Rest.',
      operationId: 'MBus_Post',
    },
  })
  .post('/api/MeterFolderInformation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MeterFolderInformationToPost',
    response: { 204: t.Void() },
    detail: {
      tags: ['MeterFolderInformation'],
      summary: 'Sets the Name of a Meter or a Folder',
      description: 'Sets the Name of a Meter or a Folder',
      operationId: 'MeterFolderInformation_Post',
    },
  })
  .get('/api/MeterFolderInformation/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MeterFolderInformation_GetParams,
    response: { 200: 'MeterFolderInformation' },
    detail: {
      tags: ['MeterFolderInformation'],
      summary: 'Beta: Gets the General Information for a Meter or a Folder',
      description: 'Beta: Gets the General Information for a Meter or a Folder',
      operationId: 'MeterFolderInformation_Get',
    },
  })
  .get('/api/MeterValues/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MeterValues_GetParams,
    query: ApiModel.MeterValues_GetQuery,
    response: { 200: 'DeviceInPast' },
    detail: {
      tags: ['MeterValues'],
      summary:
        'Gets the Values for a Meter at a given Date. \r\n            The first Value found before the given Date is returned.',
      description:
        'Gets the Values for a Meter at a given Date. The first Value found before the given Date is returned.',
      operationId: 'MeterValues_Get',
    },
  })
  .get('/api/RegisterForRealtimeApi', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.RegisterForRealtimeApi_GetResponse200 },
    detail: {
      tags: ['RegisterForRealtimeApi'],
      summary: 'Gets all registrations for the Realtime API.',
      description: 'Gets all registrations for the Realtime API.',
      operationId: 'RegisterForRealtimeApi_Get',
    },
  })
  .post('/api/RegisterForRealtimeApi', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegisterRealtimeApiData',
    response: { 204: t.Void() },
    detail: {
      tags: ['RegisterForRealtimeApi'],
      summary:
        'Creates a new registration for the realtime API. The Realtime API sends you the data of the registred devices as soon as we have them on the cloud.\r\n             More Information about the realtime API: https://www.smart-me.com/Description/api/realtimeapi.aspx',
      description:
        'Creates a new registration for the realtime API. The Realtime API sends you the data of the registred devices as soon as we have them on the cloud. More Information about the realtime API: https://www.smart-me.com/Description/api/realtimeapi.aspx',
      operationId: 'RegisterForRealtimeApi_Post',
    },
  })
  .delete('/api/RegisterForRealtimeApi/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RegisterForRealtimeApi_DeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['RegisterForRealtimeApi'],
      summary: 'Deletes a realtime API registration.',
      description: 'Deletes a realtime API registration.',
      operationId: 'RegisterForRealtimeApi_Delete',
    },
  })
  .post('/api/SmartMeDeviceConfiguration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SmartMeDeviceConfigurationContainer',
    response: { 204: t.Void() },
    detail: {
      tags: ['SmartMeDeviceConfiguration'],
      summary: 'Sets the configuration of a smart-me device. The device needs to be online.',
      operationId: 'SmartMeDeviceConfiguration_Post',
    },
  })
  .get('/api/SmartMeDeviceConfiguration/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SmartMeDeviceConfiguration_GetParams,
    response: { 200: 'SmartMeDeviceConfigurationContainer' },
    detail: {
      tags: ['SmartMeDeviceConfiguration'],
      summary: 'Gets the configuration of a smart-me device.',
      operationId: 'SmartMeDeviceConfiguration_Get',
    },
  })
  .post('/api/SubUser', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubUserData',
    response: { 204: t.Void() },
    detail: {
      tags: ['SubUser'],
      summary:
        'Creates or updates a subuser.\r\n            To create a new user set no ID (empty)',
      operationId: 'SubUser_Post',
    },
  })
  .get('/api/SubUser/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SubUser_GetParams,
    response: { 200: 'SubUserData' },
    detail: {
      tags: ['SubUser'],
      summary: 'Get a sub user. The user must be assigend to the user that makes this call.',
      operationId: 'SubUser_Get',
    },
  })
  .delete('/api/SubUser/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SubUser_DeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['SubUser'], summary: 'Delete a subuser', operationId: 'SubUser_Delete' },
  })
  .get('/api/User', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User' },
    detail: {
      tags: ['User'],
      summary: 'Gets the informations for the user.',
      description: 'Gets the informations for the user.',
      operationId: 'User_Get',
    },
  })
  .delete('/api/User', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Object' },
    detail: {
      tags: ['User'],
      summary: 'Triggers user account deletion.',
      operationId: 'User_Delete',
    },
  })
  .get('/api/Values/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Values_GetParams,
    response: { 200: 'ValuesData' },
    detail: {
      tags: ['Values'],
      summary: 'Gets all (last) values of a device',
      operationId: 'Values_Get',
    },
  })
  .get('/api/ValuesInPast/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ValuesInPast_GetParams,
    query: ApiModel.ValuesInPast_GetQuery,
    response: { 200: 'ValuesData' },
    detail: {
      tags: ['ValuesInPast'],
      summary:
        'Gets all (last) values of a device\r\n            The first Value found before the given Date is returned.',
      description:
        'Gets the Values for a device at a given Date. The first Value found before the given Date is returned.',
      operationId: 'ValuesInPast_Get',
    },
  })
  .get('/api/ValuesInPastMultiple/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ValuesInPastMultiple_GetParams,
    query: ApiModel.ValuesInPastMultiple_GetQuery,
    response: { 200: ApiModel.ValuesInPastMultiple_GetResponse200 },
    detail: {
      tags: ['ValuesInPastMultiple'],
      summary: 'Gets multiple values of a device. This call needs a smart-me professional licence.',
      operationId: 'ValuesInPastMultiple_Get',
    },
  })
  .get('/api/VirtualBillingMeterActive', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.VirtualBillingMeterActive_GetResponse200 },
    detail: {
      tags: ['VirtualBillingMeterActive'],
      summary: 'Beta: Gets all active virtual meters',
      description: 'Beta: Gets all active virtual meters.',
      operationId: 'VirtualBillingMeterActive_Get',
    },
  })
  .post('/api/VirtualBillingMeterActive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VMeterToActivate',
    response: { 200: 'Device', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['VirtualBillingMeterActive'],
      summary:
        'Beta: Virtual Meter API: Activates a Meter and add the Consumption to a Virtual Meter assosiated with the User.',
      description:
        'Beta: Virtual Meter API: Activates a Meter and add the Consumption to a Virtual Meter assosiated with the User.',
      operationId: 'VirtualBillingMeterActive_Post',
    },
  })
  .post('/api/VirtualBillingMeterDeactivate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VMeterToDeactivate',
    response: { 200: 'Object', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['VirtualBillingMeterDeactivate'],
      summary: 'Beta: Virtual Meter API: Deactivates a Virtual Meter.',
      description: 'Beta: Virtual Meter API: Deactivates a Virtual Meter.',
      operationId: 'VirtualBillingMeterDeactivate_Post',
    },
  })
  .get('/api/VirtualBillingMeters', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.VirtualBillingMeters_GetResponse200 },
    detail: {
      tags: ['VirtualBillingMeters'],
      summary: 'Beta: Gets all Meters available to activate as a Virtual Meter.',
      description: 'Beta: Gets all Meters available to activate as a Virtual Meter.',
      operationId: 'VirtualBillingMeters_Get',
    },
  })
  .get('/api/VirtualMeterCalculateFormula', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.VirtualMeterCalculateFormula_GetQuery,
    response: { 200: 'Device' },
    detail: {
      tags: ['VirtualMeterCalculateFormula'],
      summary:
        'Calculates a virtual meter from a formula. \r\n            A meter is coded as ID("METERID")',
      description:
        'Calculates a virtual meter from a formula.\r\n            \r\n            A meter is coded as ID("METERID")\r\n            Ariphmetical operators:\r\n             ()  parentheses;  \r\n             +   plus (a + b); \r\n             -  minus (a - b); \r\n             *  multiplycation symbol (a * b); \r\n             /  divide symbol (a / b); \r\n            Example: (ID("63ac09cb-4e5f-4f3e-bd27-ad8c30bdfc0c") + ID("0209555e-9dc4-4e84-a166-a864488b4b12")) * 2',
      operationId: 'VirtualMeterCalculateFormula_Get',
    },
  })
  .get('/api/VirtualTariff', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.VirtualTariff_GetResponse200 },
    detail: {
      tags: ['VirtualTariff'],
      summary: 'Gets all Virtual Tariffs of a user',
      description: 'Gets all Virtual Tariffs of a user',
      operationId: 'VirtualTariff_Get',
    },
  })
  .get('/api/VirtualTariff/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiVirtualTariffByIdParams,
    response: { 200: 'VirtualTariffsOfFolder' },
    detail: {
      tags: ['VirtualTariff'],
      summary: 'Gets all virtual tariffs of a folder',
      description: 'Gets all virtual tariffs of a folder',
      operationId: 'getApiVirtualTariffById',
    },
  })
  .get('/api/VirtualTariffConsumption', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.VirtualTariffConsumption_GetQuery,
    response: { 200: ApiModel.VirtualTariffConsumption_GetResponse200 },
    detail: {
      tags: ['VirtualTariffConsumption'],
      summary: 'Gets the consumption of a folder with a virtuall tariffs.',
      description: 'Gets the consumption of a folder with a virtuall tariffs.',
      operationId: 'VirtualTariffConsumption_Get',
    },
  })
  .get('/api/VirtualTariffsForProperty/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.VirtualTariffsForProperty_GetParams,
    response: { 200: ApiModel.VirtualTariffsForProperty_GetResponse200 },
    detail: {
      tags: ['VirtualTariffsForProperty'],
      summary: 'Gets all Virtual Tariffs for a property (folder)',
      description: 'Gets all Virtual Tariffs for a property (folder)',
      operationId: 'VirtualTariffsForProperty_Get',
    },
  })
  .get('/api/VirtualTariffsStatusForProperty/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.VirtualTariffsStatusForProperty_GetParams,
    response: { 200: ApiModel.VirtualTariffsStatusForProperty_GetResponse200 },
    detail: {
      tags: ['VirtualTariffsStatusForProperty'],
      summary: 'Gets the calculation status for a virtual tariff property',
      operationId: 'VirtualTariffsStatusForProperty_Get',
    },
  })
  .post('/api/folder/assign', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.FolderAssign_PostQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['FolderAssign'],
      summary:
        'Assign a folder (source) or meter to another folder (target). Can be used to create a folder structure.',
      operationId: 'FolderAssign_Post',
    },
  })
  .get('/api/folder/settings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.FolderSettings_GetParams,
    response: { 200: 'FolderSettings' },
    detail: {
      tags: ['FolderSettings'],
      summary: 'Gets the settings of a folder or meter',
      operationId: 'FolderSettings_Get',
    },
  })
  .post('/api/folder/settings/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.FolderSettings_PostParams,
    body: 'FolderSettings',
    response: { 200: 'FolderMenuItem' },
    detail: {
      tags: ['FolderSettings'],
      summary: 'Add or edit a folder or a meter. To add a new folder use and empty ID',
      operationId: 'FolderSettings_Post',
    },
  })
  .delete('/api/folder/settings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.FolderSettings_DeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['FolderSettings'],
      summary: 'Deletes a folder',
      operationId: 'FolderSettings_Delete',
    },
  })
  .post('/api/folder/user/assign', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UserToFolderAssign_PostQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['UserToFolderAssign'],
      summary: 'Assign a user to a folder',
      operationId: 'UserToFolderAssign_Post',
    },
  })
  .delete('/api/folder/user/assign', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UserToFolderAssign_DeleteQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['UserToFolderAssign'],
      summary: 'Deletes a user to folder assignement',
      operationId: 'UserToFolderAssign_Delete',
    },
  })
  .get('/api/oauth/authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.OAuth_AuthorizeQuery,
    response: { 200: 'Object' },
    detail: { tags: ['OAuth'], operationId: 'OAuth_Authorize' },
  })
  .post('/api/oauth/authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiOauthAuthorizeQuery,
    response: { 200: 'Object' },
    detail: { tags: ['OAuth'], operationId: 'postApiOauthAuthorize' },
  })
  .get('/api/pico', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.Pico_GetResponse200 },
    detail: {
      tags: ['Pico'],
      summary: 'Gets all pico charging stations for this user',
      operationId: 'Pico_Get',
    },
  })
  .get('/api/pico/charging/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PicoCharging_GetParams,
    response: { 200: 'PicoChargingData' },
    detail: {
      tags: ['PicoCharging'],
      summary: 'Gets the active charging data of a pico station',
      operationId: 'PicoCharging_Get',
    },
  })
  .get('/api/pico/history/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PicoChargingHistory_GetParams,
    response: { 200: ApiModel.PicoChargingHistory_GetResponse200 },
    detail: {
      tags: ['PicoChargingHistory'],
      summary: 'Gets the last charging history for a pico station',
      operationId: 'PicoChargingHistory_Get',
    },
  })
  .get('/api/pico/loadmanagementgroup', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiPicoLoadmanagementgroupResponse200 },
    detail: {
      tags: ['PicoLoadmanagementGroup'],
      summary:
        'GET: api/pico/loadmanagementgroup\r\n            \r\n            Returns all available load management groups',
      operationId: 'getApiPicoLoadmanagementgroup',
    },
  })
  .post('/api/pico/loadmanagementgroup/current/:serial', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PicoLoadmanagementSetDynamicCurrent_PostParams,
    query: ApiModel.PicoLoadmanagementSetDynamicCurrent_PostQuery,
    response: { 200: 'Object' },
    detail: {
      tags: ['PicoLoadmanagementSetDynamicCurrent'],
      summary: 'Sets the dynamic current of a load management group or a single station.',
      operationId: 'PicoLoadmanagementSetDynamicCurrent_Post',
    },
  })
  .get('/api/pico/loadmanagementgroup/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PicoLoadmanagementGroup_GetParams,
    response: { 200: 'PicoLoadmanagementGroupDto' },
    detail: {
      tags: ['PicoLoadmanagementGroup'],
      summary:
        "GET: api/pico/loadmanagementgroup\r\n            \r\n            Returns a pico load management group by it's id",
      operationId: 'PicoLoadmanagementGroup_Get',
    },
  })
  .get('/api/pico/settings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PicoSettings_GetParams,
    response: { 200: 'PicoSettingsDto' },
    detail: {
      tags: ['PicoSettings'],
      summary:
        'GET: api/pico/settings\r\n            \r\n            Returns the settings of a pico charging station.',
      operationId: 'PicoSettings_Get',
    },
  })
  .post('/api/pico/tryenablecablelock/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PicoEnableFixCableLock_PostParams,
    response: { 200: 'Object' },
    detail: {
      tags: ['PicoEnableFixCableLock'],
      summary:
        'Try to fix lock the cable of a pico. The pico must be online and a cable (without car) needs to be connected. Otherwise this will fail.',
      operationId: 'PicoEnableFixCableLock_Post',
    },
  })
