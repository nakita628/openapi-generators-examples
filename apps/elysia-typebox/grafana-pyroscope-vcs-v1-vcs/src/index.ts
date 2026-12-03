import { Elysia } from 'elysia'
import { vcsV1Vcsservice } from './modules/vcsV1Vcsservice'

export const app = new Elysia().use(vcsV1Vcsservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
