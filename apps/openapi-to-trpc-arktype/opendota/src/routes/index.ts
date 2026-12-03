import { initTRPC } from '@trpc/server'
import { matchesRouter } from './matches'
import { playersRouter } from './players'
import { topPlayersRouter } from './top-players'
import { proPlayersRouter } from './pro-players'
import { proMatchesRouter } from './pro-matches'
import { publicMatchesRouter } from './public-matches'
import { parsedMatchesRouter } from './parsed-matches'
import { explorerRouter } from './explorer'
import { metadataRouter } from './metadata'
import { distributionsRouter } from './distributions'
import { searchRouter } from './search'
import { rankingsRouter } from './rankings'
import { benchmarksRouter } from './benchmarks'
import { healthRouter } from './health'
import { requestRouter } from './request'
import { findMatchesRouter } from './find-matches'
import { heroesRouter } from './heroes'
import { heroStatsRouter } from './hero-stats'
import { leaguesRouter } from './leagues'
import { teamsRouter } from './teams'
import { recordsRouter } from './records'
import { liveRouter } from './live'
import { scenariosRouter } from './scenarios'
import { schemaRouter } from './schema'
import { constantsRouter } from './constants'

const t = initTRPC.create()

export const appRouter = t.router({
  matches: matchesRouter,
  players: playersRouter,
  topPlayers: topPlayersRouter,
  proPlayers: proPlayersRouter,
  proMatches: proMatchesRouter,
  publicMatches: publicMatchesRouter,
  parsedMatches: parsedMatchesRouter,
  explorer: explorerRouter,
  metadata: metadataRouter,
  distributions: distributionsRouter,
  search: searchRouter,
  rankings: rankingsRouter,
  benchmarks: benchmarksRouter,
  health: healthRouter,
  request: requestRouter,
  findMatches: findMatchesRouter,
  heroes: heroesRouter,
  heroStats: heroStatsRouter,
  leagues: leaguesRouter,
  teams: teamsRouter,
  records: recordsRouter,
  live: liveRouter,
  scenarios: scenariosRouter,
  schema: schemaRouter,
  constants: constantsRouter,
})
