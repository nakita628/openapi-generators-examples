import { Hono } from 'hono'
import {
  getPeopleUpdatesIdStartDateHandler,
  getPeopleUpdatesStartDateHandler,
  getPeopleIdHandler,
  getPeopleIdListsTypeSortHandler,
  getPeopleIdMoviesHandler,
  getPeopleIdShowsHandler,
} from '../routes'

export const peopleHandler = new Hono()
  .get(
    '/people/updates/id/:start_date',
    getPeopleUpdatesIdStartDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/updates/:start_date',
    getPeopleUpdatesStartDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id',
    getPeopleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id/lists/:type/:sort',
    getPeopleIdListsTypeSortHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id/movies',
    getPeopleIdMoviesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id/shows',
    getPeopleIdShowsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
