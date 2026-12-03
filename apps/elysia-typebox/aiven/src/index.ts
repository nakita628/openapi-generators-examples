import { Elysia } from 'elysia'
import { project } from './modules/project'
import { organization } from './modules/organization'
import { account } from './modules/account'
import { billingGroup } from './modules/billingGroup'
import { invoices } from './modules/invoices'
import { clouds } from './modules/clouds'
import { tenants } from './modules/tenants'
import { userinfo } from './modules/userinfo'
import { organizations } from './modules/organizations'
import { card } from './modules/card'
import { mysql } from './modules/mysql'
import { pg } from './modules/pg'
import { serviceTypes } from './modules/serviceTypes'
import { serviceVersions } from './modules/serviceVersions'
import { accessToken } from './modules/accessToken'
import { me } from './modules/me'
import { user } from './modules/user'
import { userauth } from './modules/userauth'

export const app = new Elysia()
  .use(project)
  .use(organization)
  .use(account)
  .use(billingGroup)
  .use(invoices)
  .use(clouds)
  .use(tenants)
  .use(userinfo)
  .use(organizations)
  .use(card)
  .use(mysql)
  .use(pg)
  .use(serviceTypes)
  .use(serviceVersions)
  .use(accessToken)
  .use(me)
  .use(user)
  .use(userauth)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
