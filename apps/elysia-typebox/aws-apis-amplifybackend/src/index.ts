import { Elysia } from 'elysia'
import { backend } from './modules/backend'
import { s3buckets } from './modules/s3buckets'

export const app = new Elysia().use(backend).use(s3buckets)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
