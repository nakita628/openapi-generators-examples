import { Hono } from 'hono'
import {
  benchmarksHandler,
  constantsHandler,
  distributionsHandler,
  explorerHandler,
  findMatchesHandler,
  healthHandler,
  heroStatsHandler,
  heroesHandler,
  leaguesHandler,
  liveHandler,
  matchesHandler,
  metadataHandler,
  parsedMatchesHandler,
  playersHandler,
  proMatchesHandler,
  proPlayersHandler,
  publicMatchesHandler,
  rankingsHandler,
  recordsHandler,
  requestHandler,
  scenariosHandler,
  schemaHandler,
  searchHandler,
  teamsHandler,
  topPlayersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', benchmarksHandler)
  .route('/', constantsHandler)
  .route('/', distributionsHandler)
  .route('/', explorerHandler)
  .route('/', findMatchesHandler)
  .route('/', healthHandler)
  .route('/', heroStatsHandler)
  .route('/', heroesHandler)
  .route('/', leaguesHandler)
  .route('/', liveHandler)
  .route('/', matchesHandler)
  .route('/', metadataHandler)
  .route('/', parsedMatchesHandler)
  .route('/', playersHandler)
  .route('/', proMatchesHandler)
  .route('/', proPlayersHandler)
  .route('/', publicMatchesHandler)
  .route('/', rankingsHandler)
  .route('/', recordsHandler)
  .route('/', requestHandler)
  .route('/', scenariosHandler)
  .route('/', schemaHandler)
  .route('/', searchHandler)
  .route('/', teamsHandler)
  .route('/', topPlayersHandler)

export default app
