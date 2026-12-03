import { initTRPC } from '@trpc/server'
import { projectRouter } from './project'
import { organizationRouter } from './organization'
import { accountRouter } from './account'
import { billingGroupRouter } from './billing-group'
import { invoicesRouter } from './invoices'
import { cloudsRouter } from './clouds'
import { tenantsRouter } from './tenants'
import { userinfoRouter } from './userinfo'
import { organizationsRouter } from './organizations'
import { cardRouter } from './card'
import { mysqlRouter } from './mysql'
import { pgRouter } from './pg'
import { serviceTypesRouter } from './service-types'
import { serviceVersionsRouter } from './service-versions'
import { accessTokenRouter } from './access-token'
import { meRouter } from './me'
import { userRouter } from './user'
import { userauthRouter } from './userauth'

const t = initTRPC.create()

export const appRouter = t.router({
  project: projectRouter,
  organization: organizationRouter,
  account: accountRouter,
  billingGroup: billingGroupRouter,
  invoices: invoicesRouter,
  clouds: cloudsRouter,
  tenants: tenantsRouter,
  userinfo: userinfoRouter,
  organizations: organizationsRouter,
  card: cardRouter,
  mysql: mysqlRouter,
  pg: pgRouter,
  serviceTypes: serviceTypesRouter,
  serviceVersions: serviceVersionsRouter,
  accessToken: accessTokenRouter,
  me: meRouter,
  user: userRouter,
  userauth: userauthRouter,
})
