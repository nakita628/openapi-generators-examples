import { Elysia } from 'elysia'
import { yourPullDocRequestApiPath } from './modules/yourPullDocRequestApiPath'
import { yourPullUriRequestApiPath } from './modules/yourPullUriRequestApiPath'

export const app = new Elysia().use(yourPullDocRequestApiPath).use(yourPullUriRequestApiPath)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
