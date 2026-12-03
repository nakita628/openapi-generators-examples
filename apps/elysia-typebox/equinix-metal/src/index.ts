import { Elysia } from 'elysia'
import { apiKeys } from './modules/apiKeys'
import { batches } from './modules/batches'
import { bgp } from './modules/bgp'
import { bgpDynamicNeighbors } from './modules/bgpDynamicNeighbors'
import { capacity } from './modules/capacity'
import { connections } from './modules/connections'
import { devices } from './modules/devices'
import { emails } from './modules/emails'
import { events } from './modules/events'
import { facilities } from './modules/facilities'
import { hardwareReservations } from './modules/hardwareReservations'
import { incidents } from './modules/incidents'
import { invitations } from './modules/invitations'
import { invoices } from './modules/invoices'
import { ips } from './modules/ips'
import { licenses } from './modules/licenses'
import { locations } from './modules/locations'
import { market } from './modules/market'
import { memberships } from './modules/memberships'
import { metalGateways } from './modules/metalGateways'
import { operatingSystemVersions } from './modules/operatingSystemVersions'
import { operatingSystems } from './modules/operatingSystems'
import { organizations } from './modules/organizations'
import { paymentMethods } from './modules/paymentMethods'
import { plans } from './modules/plans'
import { ports } from './modules/ports'
import { projects } from './modules/projects'
import { resetPassword } from './modules/resetPassword'
import { routes } from './modules/routes'
import { spotMarketRequests } from './modules/spotMarketRequests'
import { sshKeys } from './modules/sshKeys'
import { supportRequests } from './modules/supportRequests'
import { transfers } from './modules/transfers'
import { user } from './modules/user'
import { userdata } from './modules/userdata'
import { users } from './modules/users'
import { verifyEmail } from './modules/verifyEmail'
import { virtualCircuits } from './modules/virtualCircuits'
import { virtualNetworks } from './modules/virtualNetworks'
import { vrfs } from './modules/vrfs'

export const app = new Elysia()
  .use(apiKeys)
  .use(batches)
  .use(bgp)
  .use(bgpDynamicNeighbors)
  .use(capacity)
  .use(connections)
  .use(devices)
  .use(emails)
  .use(events)
  .use(facilities)
  .use(hardwareReservations)
  .use(incidents)
  .use(invitations)
  .use(invoices)
  .use(ips)
  .use(licenses)
  .use(locations)
  .use(market)
  .use(memberships)
  .use(metalGateways)
  .use(operatingSystemVersions)
  .use(operatingSystems)
  .use(organizations)
  .use(paymentMethods)
  .use(plans)
  .use(ports)
  .use(projects)
  .use(resetPassword)
  .use(routes)
  .use(spotMarketRequests)
  .use(sshKeys)
  .use(supportRequests)
  .use(transfers)
  .use(user)
  .use(userdata)
  .use(users)
  .use(verifyEmail)
  .use(virtualCircuits)
  .use(virtualNetworks)
  .use(vrfs)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
