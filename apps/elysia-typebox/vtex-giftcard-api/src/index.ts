import { Elysia } from 'elysia'
import { giftcards } from './modules/giftcards'

export const app = new Elysia().use(giftcards)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
