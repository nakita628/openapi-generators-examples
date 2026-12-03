import { Elysia } from 'elysia'
import { allocation } from './modules/allocation'
import { assets } from './modules/assets'
import { cloudcost } from './modules/cloudcost'
import { inferencecost } from './modules/inferencecost'

export const app = new Elysia().use(allocation).use(assets).use(cloudcost).use(inferencecost)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
