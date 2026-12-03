import { Elysia } from 'elysia'
import { charityOrg } from './modules/charityOrg'

export const app = new Elysia().use(charityOrg)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
