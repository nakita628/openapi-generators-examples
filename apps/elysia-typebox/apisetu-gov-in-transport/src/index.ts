import { Elysia } from 'elysia'
import { drvlc } from './modules/drvlc'
import { fitcer } from './modules/fitcer'
import { rvcer } from './modules/rvcer'
import { vhinsc } from './modules/vhinsc'
import { vhtax } from './modules/vhtax'

export const app = new Elysia().use(drvlc).use(fitcer).use(rvcer).use(vhinsc).use(vhtax)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
