import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { archivesRouter } from './archives'
import { brandingRouter } from './branding'
import { changeRequestsRouter } from './change-requests'
import { complianceRouter } from './compliance'
import { cveRouter } from './cve'
import { datasourcesRouter } from './datasources'
import { directivesRouter } from './directives'
import { groupsRouter } from './groups'
import { infoRouter } from './info'
import { inventoriesRouter } from './inventories'
import { methodsRouter } from './methods'
import { nodesRouter } from './nodes'
import { parametersRouter } from './parameters'
import { rulesRouter } from './rules'
import { scaleoutrelayRouter } from './scaleoutrelay'
import { secretRouter } from './secret'
import { settingsRouter } from './settings'
import { statusRouter } from './status'
import { systemRouter } from './system'
import { techniquesRouter } from './techniques'
import { usermanagementRouter } from './usermanagement'
import { usersRouter } from './users'
import { validatedUsersRouter } from './validated-users'

const t = initTRPC.create()

export const appRouter = t.router({
  api: apiRouter,
  archives: archivesRouter,
  branding: brandingRouter,
  changeRequests: changeRequestsRouter,
  compliance: complianceRouter,
  cve: cveRouter,
  datasources: datasourcesRouter,
  directives: directivesRouter,
  groups: groupsRouter,
  info: infoRouter,
  inventories: inventoriesRouter,
  methods: methodsRouter,
  nodes: nodesRouter,
  parameters: parametersRouter,
  rules: rulesRouter,
  scaleoutrelay: scaleoutrelayRouter,
  secret: secretRouter,
  settings: settingsRouter,
  status: statusRouter,
  system: systemRouter,
  techniques: techniquesRouter,
  usermanagement: usermanagementRouter,
  users: usersRouter,
  validatedUsers: validatedUsersRouter,
})
