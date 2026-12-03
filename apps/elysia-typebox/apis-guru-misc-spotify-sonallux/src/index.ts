import { Elysia } from 'elysia'
import { albums } from './modules/albums'
import { artists } from './modules/artists'
import { audioAnalysis } from './modules/audioAnalysis'
import { audioFeatures } from './modules/audioFeatures'
import { audiobooks } from './modules/audiobooks'
import { browse } from './modules/browse'
import { chapters } from './modules/chapters'
import { episodes } from './modules/episodes'
import { markets } from './modules/markets'
import { me } from './modules/me'
import { playlists } from './modules/playlists'
import { recommendations } from './modules/recommendations'
import { search } from './modules/search'
import { shows } from './modules/shows'
import { tracks } from './modules/tracks'
import { users } from './modules/users'

export const app = new Elysia()
  .use(albums)
  .use(artists)
  .use(audioAnalysis)
  .use(audioFeatures)
  .use(audiobooks)
  .use(browse)
  .use(chapters)
  .use(episodes)
  .use(markets)
  .use(me)
  .use(playlists)
  .use(recommendations)
  .use(search)
  .use(shows)
  .use(tracks)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
