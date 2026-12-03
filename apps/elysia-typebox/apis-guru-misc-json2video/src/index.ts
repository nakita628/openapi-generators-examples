import { Elysia } from 'elysia'
import { movies } from './modules/movies'

export const app = new Elysia().use(movies)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
