import { Elysia } from 'elysia'
import { root } from './modules/root'
import { conformance } from './modules/conformance'
import { collections } from './modules/collections'

export const app = new Elysia().use(root).use(conformance).use(collections)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
