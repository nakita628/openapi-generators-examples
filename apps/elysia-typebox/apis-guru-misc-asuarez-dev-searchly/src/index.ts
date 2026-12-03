import { Elysia } from 'elysia'
import { similarity } from './modules/similarity'
import { song } from './modules/song'

export const app = new Elysia().use(similarity).use(song)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
