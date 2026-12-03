import { Elysia } from 'elysia'
import { status } from './modules/status'
import { settings } from './modules/settings'
import { auth } from './modules/auth'
import { user } from './modules/user'
import { search } from './modules/search'
import { discover } from './modules/discover'
import { request } from './modules/request'
import { movie } from './modules/movie'
import { tv } from './modules/tv'
import { person } from './modules/person'
import { media } from './modules/media'
import { collection } from './modules/collection'
import { service } from './modules/service'
import { regions } from './modules/regions'
import { languages } from './modules/languages'
import { studio } from './modules/studio'
import { network } from './modules/network'
import { genres } from './modules/genres'
import { backdrops } from './modules/backdrops'
import { issue } from './modules/issue'
import { issuecomment } from './modules/issuecomment'
import { keyword } from './modules/keyword'
import { watchproviders } from './modules/watchproviders'

export const app = new Elysia()
  .use(status)
  .use(settings)
  .use(auth)
  .use(user)
  .use(search)
  .use(discover)
  .use(request)
  .use(movie)
  .use(tv)
  .use(person)
  .use(media)
  .use(collection)
  .use(service)
  .use(regions)
  .use(languages)
  .use(studio)
  .use(network)
  .use(genres)
  .use(backdrops)
  .use(issue)
  .use(issuecomment)
  .use(keyword)
  .use(watchproviders)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
