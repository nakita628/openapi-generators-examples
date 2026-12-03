import { Elysia } from 'elysia'
import { system } from './modules/system'
import { auth } from './modules/auth'
import { artists } from './modules/artists'
import { audio } from './modules/audio'
import { backup } from './modules/backup'
import { branding } from './modules/branding'
import { channels } from './modules/channels'
import { clientlog } from './modules/clientlog'
import { collections } from './modules/collections'
import { web } from './modules/web'
import { devices } from './modules/devices'
import { displaypreferences } from './modules/displaypreferences'
import { environment } from './modules/environment'
import { items } from './modules/items'
import { genres } from './modules/genres'
import { musicgenres } from './modules/musicgenres'
import { persons } from './modules/persons'
import { studios } from './modules/studios'
import { userimage } from './modules/userimage'
import { albums } from './modules/albums'
import { playlists } from './modules/playlists'
import { songs } from './modules/songs'
import { useritems } from './modules/useritems'
import { libraries } from './modules/libraries'
import { library } from './modules/library'
import { movies } from './modules/movies'
import { shows } from './modules/shows'
import { trailers } from './modules/trailers'
import { livetv } from './modules/livetv'
import { localization } from './modules/localization'
import { providers } from './modules/providers'
import { livestreams } from './modules/livestreams'
import { playback } from './modules/playback'
import { mediasegments } from './modules/mediasegments'
import { packages } from './modules/packages'
import { repositories } from './modules/repositories'
import { sessions } from './modules/sessions'
import { userplayeditems } from './modules/userplayeditems'
import { plugins } from './modules/plugins'
import { quickconnect } from './modules/quickconnect'
import { scheduledtasks } from './modules/scheduledtasks'
import { search } from './modules/search'
import { startup } from './modules/startup'
import { fallbackfont } from './modules/fallbackfont'
import { videos } from './modules/videos'
import { syncplay } from './modules/syncplay'
import { getutctime } from './modules/getutctime'
import { users } from './modules/users'
import { userfavoriteitems } from './modules/userfavoriteitems'
import { userviews } from './modules/userviews'
import { years } from './modules/years'

export const app = new Elysia()
  .use(system)
  .use(auth)
  .use(artists)
  .use(audio)
  .use(backup)
  .use(branding)
  .use(channels)
  .use(clientlog)
  .use(collections)
  .use(web)
  .use(devices)
  .use(displaypreferences)
  .use(environment)
  .use(items)
  .use(genres)
  .use(musicgenres)
  .use(persons)
  .use(studios)
  .use(userimage)
  .use(albums)
  .use(playlists)
  .use(songs)
  .use(useritems)
  .use(libraries)
  .use(library)
  .use(movies)
  .use(shows)
  .use(trailers)
  .use(livetv)
  .use(localization)
  .use(providers)
  .use(livestreams)
  .use(playback)
  .use(mediasegments)
  .use(packages)
  .use(repositories)
  .use(sessions)
  .use(userplayeditems)
  .use(plugins)
  .use(quickconnect)
  .use(scheduledtasks)
  .use(search)
  .use(startup)
  .use(fallbackfont)
  .use(videos)
  .use(syncplay)
  .use(getutctime)
  .use(users)
  .use(userfavoriteitems)
  .use(userviews)
  .use(years)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
