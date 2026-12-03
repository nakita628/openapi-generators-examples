import { Elysia } from 'elysia'
import { assets } from './modules/assets'
import { assettypes } from './modules/assettypes'
import { settings } from './modules/settings'

export const app = new Elysia().use(assets).use(assettypes).use(settings)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
