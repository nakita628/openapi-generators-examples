import { Elysia } from 'elysia'
import { createConnectorProfile } from './modules/createConnectorProfile'
import { createFlow } from './modules/createFlow'
import { deleteConnectorProfile } from './modules/deleteConnectorProfile'
import { deleteFlow } from './modules/deleteFlow'
import { describeConnector } from './modules/describeConnector'
import { describeConnectorEntity } from './modules/describeConnectorEntity'
import { describeConnectorProfiles } from './modules/describeConnectorProfiles'
import { describeConnectors } from './modules/describeConnectors'
import { describeFlow } from './modules/describeFlow'
import { describeFlowExecutionRecords } from './modules/describeFlowExecutionRecords'
import { listConnectorEntities } from './modules/listConnectorEntities'
import { listConnectors } from './modules/listConnectors'
import { listFlows } from './modules/listFlows'
import { tags } from './modules/tags'
import { registerConnector } from './modules/registerConnector'
import { startFlow } from './modules/startFlow'
import { stopFlow } from './modules/stopFlow'
import { unregisterConnector } from './modules/unregisterConnector'
import { updateConnectorProfile } from './modules/updateConnectorProfile'
import { updateConnectorRegistration } from './modules/updateConnectorRegistration'
import { updateFlow } from './modules/updateFlow'

export const app = new Elysia()
  .use(createConnectorProfile)
  .use(createFlow)
  .use(deleteConnectorProfile)
  .use(deleteFlow)
  .use(describeConnector)
  .use(describeConnectorEntity)
  .use(describeConnectorProfiles)
  .use(describeConnectors)
  .use(describeFlow)
  .use(describeFlowExecutionRecords)
  .use(listConnectorEntities)
  .use(listConnectors)
  .use(listFlows)
  .use(tags)
  .use(registerConnector)
  .use(startFlow)
  .use(stopFlow)
  .use(unregisterConnector)
  .use(updateConnectorProfile)
  .use(updateConnectorRegistration)
  .use(updateFlow)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
