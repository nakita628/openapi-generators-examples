import { Hono } from 'hono'
import {
  destinationsHandler,
  deviceProfilesHandler,
  eventConfigurationsHandler,
  eventConfigurationsResourceTypeHandler,
  eventConfigurationsResourceTypesHandler,
  fuotaTasksHandler,
  logLevelsHandler,
  multicastGroupsHandler,
  networkAnalyzerConfigurationsHandler,
  partnerAccountsHandler,
  positionConfigurationsHandler,
  positionEstimateHandler,
  positionsHandler,
  resourcePositionsHandler,
  serviceEndpointHandler,
  serviceProfilesHandler,
  tagsResourceArnHandler,
  tagsResourceArnTagKeysHandler,
  wirelessDeviceImportTaskHandler,
  wirelessDeviceImportTaskIdHandler,
  wirelessDeviceImportTasksHandler,
  wirelessDevicesHandler,
  wirelessGatewayTaskDefinitionsHandler,
  wirelessGatewaysHandler,
  wirelessSingleDeviceImportTaskHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', destinationsHandler)
  .route('/', deviceProfilesHandler)
  .route('/', eventConfigurationsHandler)
  .route('/', eventConfigurationsResourceTypeHandler)
  .route('/', eventConfigurationsResourceTypesHandler)
  .route('/', fuotaTasksHandler)
  .route('/', logLevelsHandler)
  .route('/', multicastGroupsHandler)
  .route('/', networkAnalyzerConfigurationsHandler)
  .route('/', partnerAccountsHandler)
  .route('/', positionConfigurationsHandler)
  .route('/', positionEstimateHandler)
  .route('/', positionsHandler)
  .route('/', resourcePositionsHandler)
  .route('/', serviceEndpointHandler)
  .route('/', serviceProfilesHandler)
  .route('/', tagsResourceArnHandler)
  .route('/', tagsResourceArnTagKeysHandler)
  .route('/', wirelessDeviceImportTaskHandler)
  .route('/', wirelessDeviceImportTaskIdHandler)
  .route('/', wirelessDeviceImportTasksHandler)
  .route('/', wirelessDevicesHandler)
  .route('/', wirelessGatewayTaskDefinitionsHandler)
  .route('/', wirelessGatewaysHandler)
  .route('/', wirelessSingleDeviceImportTaskHandler)

export default app
