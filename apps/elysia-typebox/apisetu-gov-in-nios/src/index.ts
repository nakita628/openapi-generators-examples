import { Elysia } from 'elysia'
import { hscer } from './modules/hscer'
import { hsmgr } from './modules/hsmgr'
import { hvcer } from './modules/hvcer'
import { sscer } from './modules/sscer'
import { ssmgr } from './modules/ssmgr'
import { svcer } from './modules/svcer'

export const app = new Elysia().use(hscer).use(hsmgr).use(hvcer).use(sscer).use(ssmgr).use(svcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
