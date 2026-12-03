import { Elysia } from 'elysia'
import { calendars } from './modules/calendars'
import { certifications } from './modules/certifications'
import { checkin } from './modules/checkin'
import { comments } from './modules/comments'
import { countries } from './modules/countries'
import { genres } from './modules/genres'
import { languages } from './modules/languages'
import { lists } from './modules/lists'
import { movies } from './modules/movies'
import { networks } from './modules/networks'
import { oauth } from './modules/oauth'
import { people } from './modules/people'
import { recommendations } from './modules/recommendations'
import { scrobble } from './modules/scrobble'
import { search } from './modules/search'
import { shows } from './modules/shows'
import { sync } from './modules/sync'
import { users } from './modules/users'

export const app = new Elysia()
  .use(calendars)
  .use(certifications)
  .use(checkin)
  .use(comments)
  .use(countries)
  .use(genres)
  .use(languages)
  .use(lists)
  .use(movies)
  .use(networks)
  .use(oauth)
  .use(people)
  .use(recommendations)
  .use(scrobble)
  .use(search)
  .use(shows)
  .use(sync)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
