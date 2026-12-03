import { Elysia } from 'elysia'
import { auth } from './modules/auth'
import { backup } from './modules/backup'
import { customTemplates } from './modules/customTemplates'
import { docker } from './modules/docker'
import { edgeGroups } from './modules/edgeGroups'
import { edgeJobs } from './modules/edgeJobs'
import { edgeStacks } from './modules/edgeStacks'
import { endpointGroups } from './modules/endpointGroups'
import { endpoints } from './modules/endpoints'
import { gitops } from './modules/gitops'
import { kubernetes } from './modules/kubernetes'
import { ldap } from './modules/ldap'
import { motd } from './modules/motd'
import { registries } from './modules/registries'
import { resourceControls } from './modules/resourceControls'
import { restore } from './modules/restore'
import { roles } from './modules/roles'
import { settings } from './modules/settings'
import { ssl } from './modules/ssl'
import { stacks } from './modules/stacks'
import { status } from './modules/status'
import { system } from './modules/system'
import { tags } from './modules/tags'
import { teamMemberships } from './modules/teamMemberships'
import { teams } from './modules/teams'
import { templates } from './modules/templates'
import { upload } from './modules/upload'
import { users } from './modules/users'
import { webhooks } from './modules/webhooks'
import { websocket } from './modules/websocket'

export const app = new Elysia()
  .use(auth)
  .use(backup)
  .use(customTemplates)
  .use(docker)
  .use(edgeGroups)
  .use(edgeJobs)
  .use(edgeStacks)
  .use(endpointGroups)
  .use(endpoints)
  .use(gitops)
  .use(kubernetes)
  .use(ldap)
  .use(motd)
  .use(registries)
  .use(resourceControls)
  .use(restore)
  .use(roles)
  .use(settings)
  .use(ssl)
  .use(stacks)
  .use(status)
  .use(system)
  .use(tags)
  .use(teamMemberships)
  .use(teams)
  .use(templates)
  .use(upload)
  .use(users)
  .use(webhooks)
  .use(websocket)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
