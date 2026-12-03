import { Hono } from 'hono'
import {
  getVideogamesHandler,
  getVideogamesVideogameIdOrSlugHandler,
  getVideogamesVideogameIdOrSlugLeaguesHandler,
  getVideogamesVideogameIdOrSlugSeriesHandler,
  getVideogamesVideogameIdOrSlugTournamentsHandler,
  getVideogamesVideogameIdOrSlugVersionsHandler,
} from '../routes'

export const videogamesHandler = new Hono()
  .get(
    '/videogames',
    getVideogamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videogames/:videogame_id_or_slug',
    getVideogamesVideogameIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videogames/:videogame_id_or_slug/leagues',
    getVideogamesVideogameIdOrSlugLeaguesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videogames/:videogame_id_or_slug/series',
    getVideogamesVideogameIdOrSlugSeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videogames/:videogame_id_or_slug/tournaments',
    getVideogamesVideogameIdOrSlugTournamentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videogames/:videogame_id_or_slug/versions',
    getVideogamesVideogameIdOrSlugVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
