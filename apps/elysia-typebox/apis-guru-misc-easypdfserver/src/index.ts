import { Elysia } from 'elysia'
import { makePdf } from './modules/makePdf'

export const app = new Elysia().use(makePdf)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
