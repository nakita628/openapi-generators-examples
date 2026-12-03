import { Elysia } from 'elysia'
import { calendar } from './modules/calendar'
import { coaches } from './modules/coaches'
import { conferences } from './modules/conferences'
import { draft } from './modules/draft'
import { drives } from './modules/drives'
import { game } from './modules/game'
import { games } from './modules/games'
import { lines } from './modules/lines'
import { live } from './modules/live'
import { metrics } from './modules/metrics'
import { play } from './modules/play'
import { player } from './modules/player'
import { plays } from './modules/plays'
import { ppa } from './modules/ppa'
import { rankings } from './modules/rankings'
import { ratings } from './modules/ratings'
import { records } from './modules/records'
import { recruiting } from './modules/recruiting'
import { roster } from './modules/roster'
import { scoreboard } from './modules/scoreboard'
import { stats } from './modules/stats'
import { talent } from './modules/talent'
import { teams } from './modules/teams'
import { venues } from './modules/venues'

export const app = new Elysia()
  .use(calendar)
  .use(coaches)
  .use(conferences)
  .use(draft)
  .use(drives)
  .use(game)
  .use(games)
  .use(lines)
  .use(live)
  .use(metrics)
  .use(play)
  .use(player)
  .use(plays)
  .use(ppa)
  .use(rankings)
  .use(ratings)
  .use(records)
  .use(recruiting)
  .use(roster)
  .use(scoreboard)
  .use(stats)
  .use(talent)
  .use(teams)
  .use(venues)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
