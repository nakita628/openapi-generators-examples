import { Elysia } from 'elysia'
import { cookies } from './modules/cookies'
import { cookiesFormnonexploded } from './modules/cookiesFormnonexploded'
import { cookiesFormexploded } from './modules/cookiesFormexploded'
import { anything } from './modules/anything'

export const app = new Elysia()
  .use(cookies)
  .use(cookiesFormnonexploded)
  .use(cookiesFormexploded)
  .use(anything)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
