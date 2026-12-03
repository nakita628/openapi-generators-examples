import { Elysia } from 'elysia'
import { anime } from './modules/anime'
import { characters } from './modules/characters'
import { clubs } from './modules/clubs'
import { genres } from './modules/genres'
import { magazines } from './modules/magazines'
import { manga } from './modules/manga'
import { people } from './modules/people'
import { producers } from './modules/producers'
import { random } from './modules/random'
import { recommendations } from './modules/recommendations'
import { reviews } from './modules/reviews'
import { schedules } from './modules/schedules'
import { users } from './modules/users'
import { seasons } from './modules/seasons'
import { top } from './modules/top'
import { watch } from './modules/watch'

export const app = new Elysia()
  .use(anime)
  .use(characters)
  .use(clubs)
  .use(genres)
  .use(magazines)
  .use(manga)
  .use(people)
  .use(producers)
  .use(random)
  .use(recommendations)
  .use(reviews)
  .use(schedules)
  .use(users)
  .use(seasons)
  .use(top)
  .use(watch)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
