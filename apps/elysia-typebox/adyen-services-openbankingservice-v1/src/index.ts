import { Elysia } from 'elysia'
import { accountverification } from './modules/accountverification'

export const app = new Elysia().use(accountverification)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
