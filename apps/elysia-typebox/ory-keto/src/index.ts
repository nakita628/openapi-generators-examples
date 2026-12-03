import { Elysia } from 'elysia'
import { admin } from './modules/admin'
import { health } from './modules/health'
import { namespaces } from './modules/namespaces'
import { opl } from './modules/opl'
import { relationTuples } from './modules/relationTuples'
import { version } from './modules/version'

export const app = new Elysia()
  .use(admin)
  .use(health)
  .use(namespaces)
  .use(opl)
  .use(relationTuples)
  .use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
