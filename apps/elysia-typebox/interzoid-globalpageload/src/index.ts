import { Elysia } from 'elysia'
import { globalpageload } from './modules/globalpageload'

export const app = new Elysia().use(globalpageload)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
