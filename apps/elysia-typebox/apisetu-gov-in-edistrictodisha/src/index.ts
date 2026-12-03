import { Elysia } from 'elysia'
import { ctcer } from './modules/ctcer'
import { ewcer } from './modules/ewcer'
import { lhcer } from './modules/lhcer'
import { obcer } from './modules/obcer'
import { ror1b } from './modules/ror1b'
import { slcer } from './modules/slcer'

export const app = new Elysia().use(ctcer).use(ewcer).use(lhcer).use(obcer).use(ror1b).use(slcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
