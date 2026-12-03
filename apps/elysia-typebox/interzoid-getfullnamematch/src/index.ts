import { Elysia } from 'elysia'
import { getfullnamematch } from './modules/getfullnamematch'

export const app = new Elysia().use(getfullnamematch)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
