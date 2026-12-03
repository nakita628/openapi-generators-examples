import { Hono } from 'hono'
import {
  getSetsItemlistsHandler,
  postSetsItemlistsHandler,
  getSetsItemlistsIdHandler,
  putSetsItemlistsIdHandler,
  deleteSetsItemlistsIdHandler,
  getSetsItemlistsIdIdsHandler,
  postSetsItemlistsIdIdsHandler,
  deleteSetsItemlistsIdIdsItemIdHandler,
  getSetsSpotlistsHandler,
  postSetsSpotlistsHandler,
  getSetsSpotlistsIdHandler,
  putSetsSpotlistsIdHandler,
  deleteSetsSpotlistsIdHandler,
  getSetsSpotlistsIdIdsHandler,
  postSetsSpotlistsIdIdsHandler,
  deleteSetsSpotlistsIdIdsItemIdHandler,
} from '../routes'

export const setsHandler = new Hono()
  .get(
    '/sets/itemlists',
    getSetsItemlistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sets/itemlists',
    postSetsItemlistsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sets/itemlists/:id',
    getSetsItemlistsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sets/itemlists/:id',
    putSetsItemlistsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sets/itemlists/:id',
    deleteSetsItemlistsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sets/itemlists/:id/ids',
    getSetsItemlistsIdIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sets/itemlists/:id/ids',
    postSetsItemlistsIdIdsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sets/itemlists/:id/ids/:itemId',
    deleteSetsItemlistsIdIdsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sets/spotlists',
    getSetsSpotlistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sets/spotlists',
    postSetsSpotlistsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sets/spotlists/:id',
    getSetsSpotlistsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sets/spotlists/:id',
    putSetsSpotlistsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sets/spotlists/:id',
    deleteSetsSpotlistsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sets/spotlists/:id/ids',
    getSetsSpotlistsIdIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sets/spotlists/:id/ids',
    postSetsSpotlistsIdIdsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sets/spotlists/:id/ids/:itemId',
    deleteSetsSpotlistsIdIdsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
