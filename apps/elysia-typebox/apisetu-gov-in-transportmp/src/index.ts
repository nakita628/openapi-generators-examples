import { Elysia } from 'elysia'
import { drvlc } from './modules/drvlc'
import { rvcer } from './modules/rvcer'

export const app = new Elysia().use(drvlc).use(rvcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
