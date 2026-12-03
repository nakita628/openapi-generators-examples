import { Hono } from 'hono'
import {
  getCharactersIdFullHandler,
  getCharactersIdHandler,
  getCharactersIdAnimeHandler,
  getCharactersIdMangaHandler,
  getCharactersIdVoicesHandler,
  getCharactersIdPicturesHandler,
  getCharactersHandler,
} from '../routes'

export const charactersHandler = new Hono()
  .get(
    '/characters/:id/full',
    getCharactersIdFullHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/characters/:id',
    getCharactersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/characters/:id/anime',
    getCharactersIdAnimeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/characters/:id/manga',
    getCharactersIdMangaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/characters/:id/voices',
    getCharactersIdVoicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/characters/:id/pictures',
    getCharactersIdPicturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/characters',
    getCharactersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
