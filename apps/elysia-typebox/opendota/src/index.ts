import { Elysia } from 'elysia'
import { matches } from './modules/matches'
import { players } from './modules/players'
import { topplayers } from './modules/topplayers'
import { proplayers } from './modules/proplayers'
import { promatches } from './modules/promatches'
import { publicmatches } from './modules/publicmatches'
import { parsedmatches } from './modules/parsedmatches'
import { explorer } from './modules/explorer'
import { metadata } from './modules/metadata'
import { distributions } from './modules/distributions'
import { search } from './modules/search'
import { rankings } from './modules/rankings'
import { benchmarks } from './modules/benchmarks'
import { health } from './modules/health'
import { request } from './modules/request'
import { findmatches } from './modules/findmatches'
import { heroes } from './modules/heroes'
import { herostats } from './modules/herostats'
import { leagues } from './modules/leagues'
import { teams } from './modules/teams'
import { records } from './modules/records'
import { live } from './modules/live'
import { scenarios } from './modules/scenarios'
import { schema } from './modules/schema'
import { constants } from './modules/constants'

export const app = new Elysia()
  .use(matches)
  .use(players)
  .use(topplayers)
  .use(proplayers)
  .use(promatches)
  .use(publicmatches)
  .use(parsedmatches)
  .use(explorer)
  .use(metadata)
  .use(distributions)
  .use(search)
  .use(rankings)
  .use(benchmarks)
  .use(health)
  .use(request)
  .use(findmatches)
  .use(heroes)
  .use(herostats)
  .use(leagues)
  .use(teams)
  .use(records)
  .use(live)
  .use(scenarios)
  .use(schema)
  .use(constants)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
