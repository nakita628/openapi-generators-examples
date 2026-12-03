import { Elysia } from 'elysia'
import { check } from './modules/check'
import { control } from './modules/control'
import { networkUnblock } from './modules/networkUnblock'
import { psd2 } from './modules/psd2'
import { search } from './modules/search'
import { root } from './modules/root'

export const app = new Elysia()
  .use(check)
  .use(control)
  .use(networkUnblock)
  .use(psd2)
  .use(search)
  .use(root)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
