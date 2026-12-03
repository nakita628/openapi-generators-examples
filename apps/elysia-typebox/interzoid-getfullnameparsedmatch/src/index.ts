import { Elysia } from 'elysia'
import { getfullnameparsedmatch } from './modules/getfullnameparsedmatch'

export const app = new Elysia().use(getfullnameparsedmatch)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
