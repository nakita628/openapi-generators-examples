import { initTRPC } from '@trpc/server'
import { personasRouter } from './personas'
import { playlistsRouter } from './playlists'
import { showsRouter } from './shows'
import { spinsRouter } from './spins'

const t = initTRPC.create()

export const appRouter = t.router({
  personas: personasRouter,
  playlists: playlistsRouter,
  shows: showsRouter,
  spins: spinsRouter,
})
