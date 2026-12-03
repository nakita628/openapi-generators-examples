import { Elysia } from 'elysia'
import { snapshots } from './modules/snapshots'

export const app = new Elysia().use(snapshots)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
