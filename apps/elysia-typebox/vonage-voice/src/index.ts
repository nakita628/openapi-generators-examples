import { Elysia } from 'elysia'
import { root } from './modules/root'
import { dtmf } from './modules/dtmf'
import { stream } from './modules/stream'
import { talk } from './modules/talk'

export const app = new Elysia().use(root).use(dtmf).use(stream).use(talk)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
