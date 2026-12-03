import { Hono } from 'hono'
import {
  getSynonymSetsHandler,
  getSynonymSetsSynonymSetNameHandler,
  putSynonymSetsSynonymSetNameHandler,
  deleteSynonymSetsSynonymSetNameHandler,
  getSynonymSetsSynonymSetNameItemsHandler,
  getSynonymSetsSynonymSetNameItemsItemIdHandler,
  putSynonymSetsSynonymSetNameItemsItemIdHandler,
  deleteSynonymSetsSynonymSetNameItemsItemIdHandler,
} from '../routes'

export const synonymSetsHandler = new Hono()
  .get(
    '/synonym_sets',
    getSynonymSetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/synonym_sets/:synonymSetName',
    getSynonymSetsSynonymSetNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/synonym_sets/:synonymSetName',
    putSynonymSetsSynonymSetNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/synonym_sets/:synonymSetName',
    deleteSynonymSetsSynonymSetNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/synonym_sets/:synonymSetName/items',
    getSynonymSetsSynonymSetNameItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/synonym_sets/:synonymSetName/items/:itemId',
    getSynonymSetsSynonymSetNameItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/synonym_sets/:synonymSetName/items/:itemId',
    putSynonymSetsSynonymSetNameItemsItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/synonym_sets/:synonymSetName/items/:itemId',
    deleteSynonymSetsSynonymSetNameItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
