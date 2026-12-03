import { Elysia } from 'elysia'
import { administrator } from './modules/administrator'
import { master } from './modules/master'
import { standards } from './modules/standards'
import { securitycontrols } from './modules/securitycontrols'
import { associations } from './modules/associations'
import { findings } from './modules/findings'
import { actiontargets } from './modules/actiontargets'
import { findingaggregator } from './modules/findingaggregator'
import { insights } from './modules/insights'
import { members } from './modules/members'
import { invitations } from './modules/invitations'
import { accounts } from './modules/accounts'
import { organization } from './modules/organization'
import { products } from './modules/products'
import { productsubscriptions } from './modules/productsubscriptions'
import { associationsSecuritycontrolid } from './modules/associationsSecuritycontrolid'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(administrator)
  .use(master)
  .use(standards)
  .use(securitycontrols)
  .use(associations)
  .use(findings)
  .use(actiontargets)
  .use(findingaggregator)
  .use(insights)
  .use(members)
  .use(invitations)
  .use(accounts)
  .use(organization)
  .use(products)
  .use(productsubscriptions)
  .use(associationsSecuritycontrolid)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
