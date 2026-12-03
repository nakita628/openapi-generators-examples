import { Elysia } from 'elysia'
import { notificator } from './modules/notificator'
import { offerManager } from './modules/offerManager'
import { sellerRegister } from './modules/sellerRegister'

export const app = new Elysia().use(notificator).use(offerManager).use(sellerRegister)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
