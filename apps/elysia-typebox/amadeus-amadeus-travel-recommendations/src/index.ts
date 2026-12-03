import { Elysia } from 'elysia'
import { referenceData } from './modules/referenceData'

export const app = new Elysia().use(referenceData)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
