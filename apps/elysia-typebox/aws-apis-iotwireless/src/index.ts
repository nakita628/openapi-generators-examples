import { Elysia } from 'elysia'
import { partnerAccounts } from './modules/partnerAccounts'
import { fuotaTasks } from './modules/fuotaTasks'
import { multicastGroups } from './modules/multicastGroups'
import { wirelessDevices } from './modules/wirelessDevices'
import { wirelessGateways } from './modules/wirelessGateways'
import { destinations } from './modules/destinations'
import { deviceProfiles } from './modules/deviceProfiles'
import { networkAnalyzerConfigurations } from './modules/networkAnalyzerConfigurations'
import { serviceProfiles } from './modules/serviceProfiles'
import { wirelessGatewayTaskDefinitions } from './modules/wirelessGatewayTaskDefinitions'
import { wirelessDeviceImportTask } from './modules/wirelessDeviceImportTask'
import { eventConfigurationsResourceTypes } from './modules/eventConfigurationsResourceTypes'
import { logLevels } from './modules/logLevels'
import { positionEstimate } from './modules/positionEstimate'
import { serviceEndpoint } from './modules/serviceEndpoint'
import { wirelessDeviceImportTaskId } from './modules/wirelessDeviceImportTaskId'
import { eventConfigurationsResourcetype } from './modules/eventConfigurationsResourcetype'
import { positionConfigurations } from './modules/positionConfigurations'
import { tagsResourcearn } from './modules/tagsResourcearn'
import { wirelessDeviceImportTasks } from './modules/wirelessDeviceImportTasks'
import { wirelessSingleDeviceImportTask } from './modules/wirelessSingleDeviceImportTask'
import { tagsResourcearnTagkeys } from './modules/tagsResourcearnTagkeys'

export const app = new Elysia()
  .use(partnerAccounts)
  .use(fuotaTasks)
  .use(multicastGroups)
  .use(wirelessDevices)
  .use(wirelessGateways)
  .use(destinations)
  .use(deviceProfiles)
  .use(networkAnalyzerConfigurations)
  .use(serviceProfiles)
  .use(wirelessGatewayTaskDefinitions)
  .use(wirelessDeviceImportTask)
  .use(eventConfigurationsResourceTypes)
  .use(logLevels)
  .use(positionEstimate)
  .use(serviceEndpoint)
  .use(wirelessDeviceImportTaskId)
  .use(eventConfigurationsResourcetype)
  .use(positionConfigurations)
  .use(tagsResourcearn)
  .use(wirelessDeviceImportTasks)
  .use(wirelessSingleDeviceImportTask)
  .use(tagsResourcearnTagkeys)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
