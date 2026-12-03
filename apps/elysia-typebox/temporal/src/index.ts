import { Elysia } from 'elysia'
import { api } from './modules/api'
import { cluster } from './modules/cluster'
import { namespaces } from './modules/namespaces'
import { systemInfo } from './modules/systemInfo'

export const app = new Elysia().use(api).use(cluster).use(namespaces).use(systemInfo)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
