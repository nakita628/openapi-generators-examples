import { Elysia } from 'elysia'
import { alimw } from './modules/alimw'
import { alsbl } from './modules/alsbl'
import { alsfc } from './modules/alsfc'
import { apptu } from './modules/apptu'
import { clcer } from './modules/clcer'
import { noocl } from './modules/noocl'
import { srcer } from './modules/srcer'

export const app = new Elysia()
  .use(alimw)
  .use(alsbl)
  .use(alsfc)
  .use(apptu)
  .use(clcer)
  .use(noocl)
  .use(srcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
