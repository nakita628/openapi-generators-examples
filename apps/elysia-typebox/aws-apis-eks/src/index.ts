import { Elysia } from 'elysia'
import { clusters } from './modules/clusters'
import { clusterRegistrations } from './modules/clusterRegistrations'
import { addons } from './modules/addons'
import { tags } from './modules/tags'

export const app = new Elysia().use(clusters).use(clusterRegistrations).use(addons).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
