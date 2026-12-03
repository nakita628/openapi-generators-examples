import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { auth } from './modules/auth'
import { connections } from './modules/connections'
import { contacts } from './modules/contacts'
import { devices } from './modules/devices'
import { facilities } from './modules/facilities'
import { health } from './modules/health'
import { implementation } from './modules/implementation'
import { ips } from './modules/ips'
import { macs } from './modules/macs'
import { memberJoiningRules } from './modules/memberJoiningRules'
import { metroAreaNetworks } from './modules/metroAreaNetworks'
import { metroAreas } from './modules/metroAreas'
import { networkFeatureConfigs } from './modules/networkFeatureConfigs'
import { networkFeatures } from './modules/networkFeatures'
import { networkServiceConfigs } from './modules/networkServiceConfigs'
import { networkServices } from './modules/networkServices'
import { pops } from './modules/pops'
import { ports } from './modules/ports'
import { productOfferings } from './modules/productOfferings'
import { roleAssignments } from './modules/roleAssignments'
import { roles } from './modules/roles'

export const app = new Elysia()
  .use(accounts)
  .use(auth)
  .use(connections)
  .use(contacts)
  .use(devices)
  .use(facilities)
  .use(health)
  .use(implementation)
  .use(ips)
  .use(macs)
  .use(memberJoiningRules)
  .use(metroAreaNetworks)
  .use(metroAreas)
  .use(networkFeatureConfigs)
  .use(networkFeatures)
  .use(networkServiceConfigs)
  .use(networkServices)
  .use(pops)
  .use(ports)
  .use(productOfferings)
  .use(roleAssignments)
  .use(roles)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
