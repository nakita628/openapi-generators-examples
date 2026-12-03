import { Elysia } from 'elysia'
import { podoc } from './modules/podoc'

export const app = new Elysia().use(podoc)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
