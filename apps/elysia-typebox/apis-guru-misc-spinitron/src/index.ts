import { Elysia } from 'elysia'
import { personas } from './modules/personas'
import { playlists } from './modules/playlists'
import { shows } from './modules/shows'
import { spins } from './modules/spins'

export const app = new Elysia().use(personas).use(playlists).use(shows).use(spins)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
