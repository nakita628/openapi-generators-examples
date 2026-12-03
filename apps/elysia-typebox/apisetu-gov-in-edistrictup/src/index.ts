import { Elysia } from 'elysia'
import { btcer } from './modules/btcer'
import { ctcer } from './modules/ctcer'
import { dmcer } from './modules/dmcer'
import { dpicr } from './modules/dpicr'
import { dtcer } from './modules/dtcer'
import { incer } from './modules/incer'

export const app = new Elysia().use(btcer).use(ctcer).use(dmcer).use(dpicr).use(dtcer).use(incer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
