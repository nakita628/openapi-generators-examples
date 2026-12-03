import { Hono } from 'hono'
import {
  getCurationSetsHandler,
  getCurationSetsCurationSetNameHandler,
  putCurationSetsCurationSetNameHandler,
  deleteCurationSetsCurationSetNameHandler,
  getCurationSetsCurationSetNameItemsHandler,
  getCurationSetsCurationSetNameItemsItemIdHandler,
  putCurationSetsCurationSetNameItemsItemIdHandler,
  deleteCurationSetsCurationSetNameItemsItemIdHandler,
} from '../routes'

export const curationSetsHandler = new Hono()
  .get(
    '/curation_sets',
    getCurationSetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/curation_sets/:curationSetName',
    getCurationSetsCurationSetNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/curation_sets/:curationSetName',
    putCurationSetsCurationSetNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/curation_sets/:curationSetName',
    deleteCurationSetsCurationSetNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/curation_sets/:curationSetName/items',
    getCurationSetsCurationSetNameItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/curation_sets/:curationSetName/items/:itemId',
    getCurationSetsCurationSetNameItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/curation_sets/:curationSetName/items/:itemId',
    putCurationSetsCurationSetNameItemsItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/curation_sets/:curationSetName/items/:itemId',
    deleteCurationSetsCurationSetNameItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
