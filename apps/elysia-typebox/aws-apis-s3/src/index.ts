import { Elysia } from 'elysia'
import { root } from './modules/root'
import { writegetobjectresponseXAmzRequestRouteXAmzRequestToken } from './modules/writegetobjectresponseXAmzRequestRouteXAmzRequestToken'

export const app = new Elysia()
  .use(root)
  .use(writegetobjectresponseXAmzRequestRouteXAmzRequestToken)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
