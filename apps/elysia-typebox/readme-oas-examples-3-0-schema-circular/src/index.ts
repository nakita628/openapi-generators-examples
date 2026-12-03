import { Elysia } from 'elysia'
import { nestedtest } from './modules/nestedtest'
import { circular } from './modules/circular'
import { notQuiteCircular } from './modules/notQuiteCircular'

export const app = new Elysia().use(nestedtest).use(circular).use(notQuiteCircular)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
