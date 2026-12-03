import { Elysia } from 'elysia'
import { dynamicoffers } from './modules/dynamicoffers'
import { grantaccounts } from './modules/grantaccounts'
import { grantoffers } from './modules/grantoffers'
import { grants } from './modules/grants'

export const app = new Elysia().use(dynamicoffers).use(grantaccounts).use(grantoffers).use(grants)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
