import { Elysia } from 'elysia'
import { appkey } from './modules/appkey'
import { authentication } from './modules/authentication'
import { authkey } from './modules/authkey'
import { kkid } from './modules/kkid'

export const app = new Elysia().use(appkey).use(authentication).use(authkey).use(kkid)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
