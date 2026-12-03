import { Hono } from 'hono'
import {
  getGamesHandler,
  getGamesGamePkAdditionsHandler,
  getGamesGamePkDevelopmentTeamHandler,
  getGamesGamePkGameSeriesHandler,
  getGamesGamePkParentGamesHandler,
  getGamesGamePkScreenshotsHandler,
  getGamesGamePkStoresHandler,
  getGamesIdHandler,
  getGamesIdAchievementsHandler,
  getGamesIdMoviesHandler,
  getGamesIdRedditHandler,
  getGamesIdSuggestedHandler,
  getGamesIdTwitchHandler,
  getGamesIdYoutubeHandler,
} from '../routes'

export const gamesHandler = new Hono()
  .get(
    '/games',
    getGamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:game_pk/additions',
    getGamesGamePkAdditionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:game_pk/development-team',
    getGamesGamePkDevelopmentTeamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:game_pk/game-series',
    getGamesGamePkGameSeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:game_pk/parent-games',
    getGamesGamePkParentGamesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:game_pk/screenshots',
    getGamesGamePkScreenshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:game_pk/stores',
    getGamesGamePkStoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:id',
    getGamesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:id/achievements',
    getGamesIdAchievementsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:id/movies',
    getGamesIdMoviesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:id/reddit',
    getGamesIdRedditHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:id/suggested',
    getGamesIdSuggestedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:id/twitch',
    getGamesIdTwitchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/games/:id/youtube',
    getGamesIdYoutubeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
