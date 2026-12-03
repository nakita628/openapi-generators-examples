import { Elysia } from 'elysia'
import { chcer } from './modules/chcer'
import { dmcer } from './modules/dmcer'
import { dpcer } from './modules/dpcer'
import { incer } from './modules/incer'
import { rscer } from './modules/rscer'
import { shcer } from './modules/shcer'

export const app = new Elysia().use(chcer).use(dmcer).use(dpcer).use(incer).use(rscer).use(shcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
