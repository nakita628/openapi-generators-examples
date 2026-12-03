import { Elysia } from 'elysia'
import { assets } from './modules/assets'
import { render } from './modules/render'

export const app = new Elysia().use(assets).use(render)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
