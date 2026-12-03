import { Elysia } from 'elysia'
import { urlMappings } from './modules/urlMappings'

export const app = new Elysia().use(urlMappings)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
