import { initTRPC } from '@trpc/server'
import { connectRouter } from './connect'
import { likesRouter } from './likes'
import { meRouter } from './me'
import { oauth2Router } from './oauth2'
import { playlistsRouter } from './playlists'
import { repostsRouter } from './reposts'
import { resolveRouter } from './resolve'
import { tracksRouter } from './tracks'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  connect: connectRouter,
  likes: likesRouter,
  me: meRouter,
  oauth2: oauth2Router,
  playlists: playlistsRouter,
  reposts: repostsRouter,
  resolve: resolveRouter,
  tracks: tracksRouter,
  users: usersRouter,
})
