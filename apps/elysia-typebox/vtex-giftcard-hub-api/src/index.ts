import { Elysia } from 'elysia'
import { giftcardproviders } from './modules/giftcardproviders'

export const app = new Elysia().use(giftcardproviders)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
