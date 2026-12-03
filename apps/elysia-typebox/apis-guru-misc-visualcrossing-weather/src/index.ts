import { Elysia } from 'elysia'
import { visualcrossingwebservices } from './modules/visualcrossingwebservices'

export const app = new Elysia().use(visualcrossingwebservices)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
