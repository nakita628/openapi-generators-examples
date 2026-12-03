import { Hono } from 'hono'
import {
  putApiAccessTokenHandler,
  getApiAccountLoginHandler,
  postApiAccountLoginHandler,
  postApiActionsHandler,
  getApiActionsIdHandler,
  getApiAdditionalDeviceInformationIdHandler,
  getApiCustomDeviceHandler,
  postApiCustomDeviceHandler,
  getApiCustomDeviceIdHandler,
  getApiDeviceBySerialHandler,
  getApiDevicesHandler,
  postApiDevicesHandler,
  getApiDevicesIdHandler,
  putApiDevicesIdHandler,
  getApiDevicesByEnergyHandler,
  getApiDevicesBySubTypeHandler,
  getApiFastSendDeviceValuesIdHandler,
  getApiFolderIdHandler,
  getApiFolderMenuHandler,
  postApiFolderMenuHandler,
  getApiHealthHandler,
  postApiMBusHandler,
  postApiMeterFolderInformationHandler,
  getApiMeterFolderInformationIdHandler,
  getApiMeterValuesIdHandler,
  getApiRegisterForRealtimeApiHandler,
  postApiRegisterForRealtimeApiHandler,
  deleteApiRegisterForRealtimeApiIdHandler,
  postApiSmartMeDeviceConfigurationHandler,
  getApiSmartMeDeviceConfigurationIdHandler,
  postApiSubUserHandler,
  getApiSubUserIdHandler,
  deleteApiSubUserIdHandler,
  getApiUserHandler,
  deleteApiUserHandler,
  getApiValuesIdHandler,
  getApiValuesInPastIdHandler,
  getApiValuesInPastMultipleIdHandler,
  getApiVirtualBillingMeterActiveHandler,
  postApiVirtualBillingMeterActiveHandler,
  postApiVirtualBillingMeterDeactivateHandler,
  getApiVirtualBillingMetersHandler,
  getApiVirtualMeterCalculateFormulaHandler,
  getApiVirtualTariffHandler,
  getApiVirtualTariffIdHandler,
  getApiVirtualTariffConsumptionHandler,
  getApiVirtualTariffsForPropertyIdHandler,
  getApiVirtualTariffsStatusForPropertyIdHandler,
  postApiFolderAssignHandler,
  getApiFolderSettingsIdHandler,
  postApiFolderSettingsIdHandler,
  deleteApiFolderSettingsIdHandler,
  postApiFolderUserAssignHandler,
  deleteApiFolderUserAssignHandler,
  getApiOauthAuthorizeHandler,
  postApiOauthAuthorizeHandler,
  getApiPicoHandler,
  getApiPicoChargingIdHandler,
  getApiPicoHistoryIdHandler,
  getApiPicoLoadmanagementgroupHandler,
  postApiPicoLoadmanagementgroupCurrentSerialHandler,
  getApiPicoLoadmanagementgroupIdHandler,
  getApiPicoSettingsIdHandler,
  postApiPicoTryenablecablelockIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .put(
    '/api/AccessToken',
    putApiAccessTokenHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Account/login',
    getApiAccountLoginHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/login',
    postApiAccountLoginHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Actions',
    postApiActionsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Actions/:id',
    getApiActionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/AdditionalDeviceInformation/:id',
    getApiAdditionalDeviceInformationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/CustomDevice',
    getApiCustomDeviceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/CustomDevice',
    postApiCustomDeviceHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/CustomDevice/:id',
    getApiCustomDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/DeviceBySerial',
    getApiDeviceBySerialHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Devices',
    getApiDevicesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Devices',
    postApiDevicesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Devices/:id',
    getApiDevicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/Devices/:id',
    putApiDevicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/DevicesByEnergy',
    getApiDevicesByEnergyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/DevicesBySubType',
    getApiDevicesBySubTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/FastSendDeviceValues/:id',
    getApiFastSendDeviceValuesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Folder/:id',
    getApiFolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/FolderMenu',
    getApiFolderMenuHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/FolderMenu',
    postApiFolderMenuHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Health',
    getApiHealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/MBus',
    postApiMBusHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/MeterFolderInformation',
    postApiMeterFolderInformationHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/MeterFolderInformation/:id',
    getApiMeterFolderInformationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/MeterValues/:id',
    getApiMeterValuesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/RegisterForRealtimeApi',
    getApiRegisterForRealtimeApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/RegisterForRealtimeApi',
    postApiRegisterForRealtimeApiHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/RegisterForRealtimeApi/:id',
    deleteApiRegisterForRealtimeApiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/SmartMeDeviceConfiguration',
    postApiSmartMeDeviceConfigurationHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/SmartMeDeviceConfiguration/:id',
    getApiSmartMeDeviceConfigurationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/SubUser',
    postApiSubUserHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/SubUser/:id',
    getApiSubUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/SubUser/:id',
    deleteApiSubUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/User',
    getApiUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/User',
    deleteApiUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Values/:id',
    getApiValuesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ValuesInPast/:id',
    getApiValuesInPastIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ValuesInPastMultiple/:id',
    getApiValuesInPastMultipleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/VirtualBillingMeterActive',
    getApiVirtualBillingMeterActiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/VirtualBillingMeterActive',
    postApiVirtualBillingMeterActiveHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/VirtualBillingMeterDeactivate',
    postApiVirtualBillingMeterDeactivateHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/VirtualBillingMeters',
    getApiVirtualBillingMetersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/VirtualMeterCalculateFormula',
    getApiVirtualMeterCalculateFormulaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/VirtualTariff',
    getApiVirtualTariffHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/VirtualTariff/:id',
    getApiVirtualTariffIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/VirtualTariffConsumption',
    getApiVirtualTariffConsumptionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/VirtualTariffsForProperty/:id',
    getApiVirtualTariffsForPropertyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/VirtualTariffsStatusForProperty/:id',
    getApiVirtualTariffsStatusForPropertyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/assign',
    postApiFolderAssignHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/folder/settings/:id',
    getApiFolderSettingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/settings/:id',
    postApiFolderSettingsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/folder/settings/:id',
    deleteApiFolderSettingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/folder/user/assign',
    postApiFolderUserAssignHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/folder/user/assign',
    deleteApiFolderUserAssignHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/oauth/authorize',
    getApiOauthAuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/oauth/authorize',
    postApiOauthAuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pico',
    getApiPicoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pico/charging/:id',
    getApiPicoChargingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pico/history/:id',
    getApiPicoHistoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pico/loadmanagementgroup',
    getApiPicoLoadmanagementgroupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pico/loadmanagementgroup/current/:serial',
    postApiPicoLoadmanagementgroupCurrentSerialHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pico/loadmanagementgroup/:id',
    getApiPicoLoadmanagementgroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pico/settings/:id',
    getApiPicoSettingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pico/tryenablecablelock/:id',
    postApiPicoTryenablecablelockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
