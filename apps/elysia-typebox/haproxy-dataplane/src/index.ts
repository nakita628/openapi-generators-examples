import { Elysia } from 'elysia'
import { root } from './modules/root'
import { health } from './modules/health'
import { info } from './modules/info'
import { serviceDiscovery } from './modules/serviceDiscovery'
import { services } from './modules/services'
import { specification } from './modules/specification'
import { specificationOpenapiv3 } from './modules/specificationOpenapiv3'

export const app = new Elysia()
  .use(root)
  .use(health)
  .use(info)
  .use(serviceDiscovery)
  .use(services)
  .use(specification)
  .use(specificationOpenapiv3)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
