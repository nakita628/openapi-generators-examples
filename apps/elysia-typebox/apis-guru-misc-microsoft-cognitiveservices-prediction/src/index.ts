import { Elysia } from 'elysia'
import { classify } from './modules/classify'
import { detect } from './modules/detect'

export const app = new Elysia().use(classify).use(detect)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
