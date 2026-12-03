import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { authRouter } from './auth'
import { connectionsRouter } from './connections'
import { contactsRouter } from './contacts'
import { devicesRouter } from './devices'
import { facilitiesRouter } from './facilities'
import { healthRouter } from './health'
import { implementationRouter } from './implementation'
import { ipsRouter } from './ips'
import { macsRouter } from './macs'
import { memberJoiningRulesRouter } from './member-joining-rules'
import { metroAreaNetworksRouter } from './metro-area-networks'
import { metroAreasRouter } from './metro-areas'
import { networkFeatureConfigsRouter } from './network-feature-configs'
import { networkFeaturesRouter } from './network-features'
import { networkServiceConfigsRouter } from './network-service-configs'
import { networkServicesRouter } from './network-services'
import { popsRouter } from './pops'
import { portsRouter } from './ports'
import { productOfferingsRouter } from './product-offerings'
import { roleAssignmentsRouter } from './role-assignments'
import { rolesRouter } from './roles'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  auth: authRouter,
  connections: connectionsRouter,
  contacts: contactsRouter,
  devices: devicesRouter,
  facilities: facilitiesRouter,
  health: healthRouter,
  implementation: implementationRouter,
  ips: ipsRouter,
  macs: macsRouter,
  memberJoiningRules: memberJoiningRulesRouter,
  metroAreaNetworks: metroAreaNetworksRouter,
  metroAreas: metroAreasRouter,
  networkFeatureConfigs: networkFeatureConfigsRouter,
  networkFeatures: networkFeaturesRouter,
  networkServiceConfigs: networkServiceConfigsRouter,
  networkServices: networkServicesRouter,
  pops: popsRouter,
  ports: portsRouter,
  productOfferings: productOfferingsRouter,
  roleAssignments: roleAssignmentsRouter,
  roles: rolesRouter,
})
