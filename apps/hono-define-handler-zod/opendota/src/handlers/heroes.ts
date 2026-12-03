import { Hono } from 'hono'
import {
  getHeroesHandler,
  getHeroesHeroIdMatchesHandler,
  getHeroesHeroIdMatchupsHandler,
  getHeroesHeroIdDurationsHandler,
  getHeroesHeroIdPlayersHandler,
  getHeroesHeroIdItemPopularityHandler,
} from '../routes'

export const heroesHandler = new Hono()
  .get(
    '/heroes',
    getHeroesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/heroes/:hero_id/matches',
    getHeroesHeroIdMatchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/heroes/:hero_id/matchups',
    getHeroesHeroIdMatchupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/heroes/:hero_id/durations',
    getHeroesHeroIdDurationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/heroes/:hero_id/players',
    getHeroesHeroIdPlayersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/heroes/:hero_id/itemPopularity',
    getHeroesHeroIdItemPopularityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
