import { Elysia } from 'elysia'
import { permissionGroup } from './modules/permissionGroup'
import { datasets } from './modules/datasets'
import { datasetsv2 } from './modules/datasetsv2'
import { user } from './modules/user'
import { credentials } from './modules/credentials'
import { workinglocationv1 } from './modules/workinglocationv1'
import { permissionGroupMaxresults } from './modules/permissionGroupMaxresults'
import { userMaxresults } from './modules/userMaxresults'

export const app = new Elysia()
  .use(permissionGroup)
  .use(datasets)
  .use(datasetsv2)
  .use(user)
  .use(credentials)
  .use(workinglocationv1)
  .use(permissionGroupMaxresults)
  .use(userMaxresults)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
