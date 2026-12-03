import { initTRPC } from '@trpc/server'
import { authRouter } from './auth'
import { backupRouter } from './backup'
import { customTemplatesRouter } from './custom-templates'
import { dockerRouter } from './docker'
import { edgeGroupsRouter } from './edge-groups'
import { edgeJobsRouter } from './edge-jobs'
import { edgeStacksRouter } from './edge-stacks'
import { endpointGroupsRouter } from './endpoint-groups'
import { endpointsRouter } from './endpoints'
import { gitopsRouter } from './gitops'
import { kubernetesRouter } from './kubernetes'
import { ldapRouter } from './ldap'
import { motdRouter } from './motd'
import { registriesRouter } from './registries'
import { resourceControlsRouter } from './resource-controls'
import { restoreRouter } from './restore'
import { rolesRouter } from './roles'
import { settingsRouter } from './settings'
import { sslRouter } from './ssl'
import { stacksRouter } from './stacks'
import { statusRouter } from './status'
import { systemRouter } from './system'
import { tagsRouter } from './tags'
import { teamMembershipsRouter } from './team-memberships'
import { teamsRouter } from './teams'
import { templatesRouter } from './templates'
import { uploadRouter } from './upload'
import { usersRouter } from './users'
import { webhooksRouter } from './webhooks'
import { websocketRouter } from './websocket'

const t = initTRPC.create()

export const appRouter = t.router({
  auth: authRouter,
  backup: backupRouter,
  customTemplates: customTemplatesRouter,
  docker: dockerRouter,
  edgeGroups: edgeGroupsRouter,
  edgeJobs: edgeJobsRouter,
  edgeStacks: edgeStacksRouter,
  endpointGroups: endpointGroupsRouter,
  endpoints: endpointsRouter,
  gitops: gitopsRouter,
  kubernetes: kubernetesRouter,
  ldap: ldapRouter,
  motd: motdRouter,
  registries: registriesRouter,
  resourceControls: resourceControlsRouter,
  restore: restoreRouter,
  roles: rolesRouter,
  settings: settingsRouter,
  ssl: sslRouter,
  stacks: stacksRouter,
  status: statusRouter,
  system: systemRouter,
  tags: tagsRouter,
  teamMemberships: teamMembershipsRouter,
  teams: teamsRouter,
  templates: templatesRouter,
  upload: uploadRouter,
  users: usersRouter,
  webhooks: webhooksRouter,
  websocket: websocketRouter,
})
