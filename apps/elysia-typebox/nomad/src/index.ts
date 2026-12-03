import { Elysia } from 'elysia'
import { acl } from './modules/acl'
import { allocation } from './modules/allocation'
import { allocations } from './modules/allocations'
import { deployment } from './modules/deployment'
import { deployments } from './modules/deployments'
import { evaluation } from './modules/evaluation'
import { evaluations } from './modules/evaluations'
import { job } from './modules/job'
import { jobs } from './modules/jobs'
import { metrics } from './modules/metrics'
import { namespace } from './modules/namespace'
import { namespaces } from './modules/namespaces'
import { node } from './modules/node'
import { nodes } from './modules/nodes'
import { operator } from './modules/operator'
import { plugin } from './modules/plugin'
import { plugins } from './modules/plugins'
import { quota } from './modules/quota'
import { quotas } from './modules/quotas'
import { regions } from './modules/regions'
import { scaling } from './modules/scaling'
import { search } from './modules/search'
import { status } from './modules/status'
import { system } from './modules/system'
import { validate } from './modules/validate'
import { varModule } from './modules/var'
import { vars } from './modules/vars'
import { volume } from './modules/volume'
import { volumes } from './modules/volumes'

export const app = new Elysia()
  .use(acl)
  .use(allocation)
  .use(allocations)
  .use(deployment)
  .use(deployments)
  .use(evaluation)
  .use(evaluations)
  .use(job)
  .use(jobs)
  .use(metrics)
  .use(namespace)
  .use(namespaces)
  .use(node)
  .use(nodes)
  .use(operator)
  .use(plugin)
  .use(plugins)
  .use(quota)
  .use(quotas)
  .use(regions)
  .use(scaling)
  .use(search)
  .use(status)
  .use(system)
  .use(validate)
  .use(varModule)
  .use(vars)
  .use(volume)
  .use(volumes)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
