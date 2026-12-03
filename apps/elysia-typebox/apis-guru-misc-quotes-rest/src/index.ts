import { Elysia } from 'elysia'
import { qod } from './modules/qod'
import { qshow } from './modules/qshow'
import { quote } from './modules/quote'

export const app = new Elysia().use(qod).use(qshow).use(quote)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
