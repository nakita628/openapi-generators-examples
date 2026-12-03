import { Elysia } from 'elysia'
import { s3outposts } from './modules/s3outposts'

export const app = new Elysia().use(s3outposts)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
