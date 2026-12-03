import { Hono } from 'hono'
import {
  getPeopleIdFullHandler,
  getPeopleIdHandler,
  getPeopleIdAnimeHandler,
  getPeopleIdVoicesHandler,
  getPeopleIdMangaHandler,
  getPeopleIdPicturesHandler,
  getPeopleHandler,
} from '../routes'

export const peopleHandler = new Hono()
  .get(
    '/people/:id/full',
    getPeopleIdFullHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id',
    getPeopleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id/anime',
    getPeopleIdAnimeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id/voices',
    getPeopleIdVoicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id/manga',
    getPeopleIdMangaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id/pictures',
    getPeopleIdPicturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people',
    getPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
