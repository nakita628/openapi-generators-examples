import { Elysia } from 'elysia'
import { account } from './modules/account'
import { jobs } from './modules/jobs'

export const app = new Elysia().use(account).use(jobs)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
