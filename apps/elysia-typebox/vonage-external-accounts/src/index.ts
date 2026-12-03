import { Elysia } from 'elysia'
import { root } from './modules/root'
import { messenger } from './modules/messenger'
import { viberServiceMsg } from './modules/viberServiceMsg'
import { whatsapp } from './modules/whatsapp'
import { applications } from './modules/applications'

export const app = new Elysia()
  .use(root)
  .use(messenger)
  .use(viberServiceMsg)
  .use(whatsapp)
  .use(applications)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
