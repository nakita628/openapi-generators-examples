import { Elysia } from 'elysia'
import { connect } from './modules/connect'
import { likes } from './modules/likes'
import { me } from './modules/me'
import { oauth2 } from './modules/oauth2'
import { playlists } from './modules/playlists'
import { reposts } from './modules/reposts'
import { resolve } from './modules/resolve'
import { tracks } from './modules/tracks'
import { users } from './modules/users'

export const app = new Elysia()
  .use(connect)
  .use(likes)
  .use(me)
  .use(oauth2)
  .use(playlists)
  .use(reposts)
  .use(resolve)
  .use(tracks)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
