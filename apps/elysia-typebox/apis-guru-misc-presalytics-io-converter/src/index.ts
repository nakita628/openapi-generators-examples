import { Elysia } from 'elysia'
import { svgconvert } from './modules/svgconvert'

export const app = new Elysia().use(svgconvert)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
