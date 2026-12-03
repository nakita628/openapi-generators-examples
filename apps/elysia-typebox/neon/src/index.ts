import { Elysia } from 'elysia'
import { apiKeys } from './modules/apiKeys'
import { projects } from './modules/projects'
import { consumptionHistory } from './modules/consumptionHistory'
import { organizations } from './modules/organizations'
import { regions } from './modules/regions'
import { users } from './modules/users'

export const app = new Elysia()
  .use(apiKeys)
  .use(projects)
  .use(consumptionHistory)
  .use(organizations)
  .use(regions)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
