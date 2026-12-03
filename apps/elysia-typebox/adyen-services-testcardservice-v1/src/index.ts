import { Elysia } from 'elysia'
import { createtestcardranges } from './modules/createtestcardranges'

export const app = new Elysia().use(createtestcardranges)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
