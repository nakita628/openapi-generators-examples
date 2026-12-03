import { Elysia } from 'elysia'
import { ocr } from './modules/ocr'

export const app = new Elysia().use(ocr)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
