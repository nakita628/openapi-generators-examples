import { Elysia } from 'elysia'
import { address } from './modules/address'
import { contact } from './modules/contact'
import { email } from './modules/email'
import { identity } from './modules/identity'
import { phone } from './modules/phone'

export const app = new Elysia().use(address).use(contact).use(email).use(identity).use(phone)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
