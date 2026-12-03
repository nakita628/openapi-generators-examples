import { Elysia } from 'elysia'
import { account } from './modules/account'
import { html } from './modules/html'
import { selected } from './modules/selected'
import { selectedMultiple } from './modules/selectedMultiple'

export const app = new Elysia().use(account).use(html).use(selected).use(selectedMultiple)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
