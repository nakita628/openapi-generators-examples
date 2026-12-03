import { initTRPC } from '@trpc/server'
import { aclRouter } from './acl'
import { allocationRouter } from './allocation'
import { allocationsRouter } from './allocations'
import { deploymentRouter } from './deployment'
import { deploymentsRouter } from './deployments'
import { evaluationRouter } from './evaluation'
import { evaluationsRouter } from './evaluations'
import { jobRouter } from './job'
import { jobsRouter } from './jobs'
import { metricsRouter } from './metrics'
import { namespaceRouter } from './namespace'
import { namespacesRouter } from './namespaces'
import { nodeRouter } from './node'
import { nodesRouter } from './nodes'
import { operatorRouter } from './operator'
import { pluginRouter } from './plugin'
import { pluginsRouter } from './plugins'
import { quotaRouter } from './quota'
import { quotasRouter } from './quotas'
import { regionsRouter } from './regions'
import { scalingRouter } from './scaling'
import { searchRouter } from './search'
import { statusRouter } from './status'
import { systemRouter } from './system'
import { validateRouter } from './validate'
import { varRouter } from './var'
import { varsRouter } from './vars'
import { volumeRouter } from './volume'
import { volumesRouter } from './volumes'

const t = initTRPC.create()

export const appRouter = t.router({
  acl: aclRouter,
  allocation: allocationRouter,
  allocations: allocationsRouter,
  deployment: deploymentRouter,
  deployments: deploymentsRouter,
  evaluation: evaluationRouter,
  evaluations: evaluationsRouter,
  job: jobRouter,
  jobs: jobsRouter,
  metrics: metricsRouter,
  namespace: namespaceRouter,
  namespaces: namespacesRouter,
  node: nodeRouter,
  nodes: nodesRouter,
  operator: operatorRouter,
  plugin: pluginRouter,
  plugins: pluginsRouter,
  quota: quotaRouter,
  quotas: quotasRouter,
  regions: regionsRouter,
  scaling: scalingRouter,
  search: searchRouter,
  status: statusRouter,
  system: systemRouter,
  validate: validateRouter,
  var: varRouter,
  vars: varsRouter,
  volume: volumeRouter,
  volumes: volumesRouter,
})
