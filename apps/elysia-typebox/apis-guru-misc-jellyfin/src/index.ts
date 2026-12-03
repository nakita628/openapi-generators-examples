import { Elysia } from 'elysia'
import { albums } from './modules/albums'
import { artists } from './modules/artists'
import { audio } from './modules/audio'
import { auth } from './modules/auth'
import { branding } from './modules/branding'
import { channels } from './modules/channels'
import { collections } from './modules/collections'
import { devices } from './modules/devices'
import { displaypreferences } from './modules/displaypreferences'
import { dlna } from './modules/dlna'
import { environment } from './modules/environment'
import { fallbackfont } from './modules/fallbackfont'
import { genres } from './modules/genres'
import { getutctime } from './modules/getutctime'
import { images } from './modules/images'
import { items } from './modules/items'
import { libraries } from './modules/libraries'
import { library } from './modules/library'
import { livestreams } from './modules/livestreams'
import { livetv } from './modules/livetv'
import { localization } from './modules/localization'
import { movies } from './modules/movies'
import { musicgenres } from './modules/musicgenres'
import { notifications } from './modules/notifications'
import { packages } from './modules/packages'
import { persons } from './modules/persons'
import { playback } from './modules/playback'
import { playlists } from './modules/playlists'
import { plugins } from './modules/plugins'
import { providers } from './modules/providers'
import { quickconnect } from './modules/quickconnect'
import { repositories } from './modules/repositories'
import { scheduledtasks } from './modules/scheduledtasks'
import { search } from './modules/search'
import { sessions } from './modules/sessions'
import { shows } from './modules/shows'
import { songs } from './modules/songs'
import { startup } from './modules/startup'
import { studios } from './modules/studios'
import { syncplay } from './modules/syncplay'
import { system } from './modules/system'
import { trailers } from './modules/trailers'
import { users } from './modules/users'
import { videos } from './modules/videos'
import { years } from './modules/years'
import { web } from './modules/web'

export const app = new Elysia()
  .use(albums)
  .use(artists)
  .use(audio)
  .use(auth)
  .use(branding)
  .use(channels)
  .use(collections)
  .use(devices)
  .use(displaypreferences)
  .use(dlna)
  .use(environment)
  .use(fallbackfont)
  .use(genres)
  .use(getutctime)
  .use(images)
  .use(items)
  .use(libraries)
  .use(library)
  .use(livestreams)
  .use(livetv)
  .use(localization)
  .use(movies)
  .use(musicgenres)
  .use(notifications)
  .use(packages)
  .use(persons)
  .use(playback)
  .use(playlists)
  .use(plugins)
  .use(providers)
  .use(quickconnect)
  .use(repositories)
  .use(scheduledtasks)
  .use(search)
  .use(sessions)
  .use(shows)
  .use(songs)
  .use(startup)
  .use(studios)
  .use(syncplay)
  .use(system)
  .use(trailers)
  .use(users)
  .use(videos)
  .use(years)
  .use(web)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
