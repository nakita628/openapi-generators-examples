import { Hono } from 'hono'
import {
  postCollectionsAddHandler,
  postCollectionsEditCollectionIdHandler,
  deleteCollectionsDeleteCollectionIdHandler,
  getCollectionsViewCollectionIdHandler,
  postCollectionsIndexFilterHandler,
} from '../routes'

export const collectionsHandler = new Hono()
  .post(
    '/collections/add',
    postCollectionsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/edit/:collectionId',
    postCollectionsEditCollectionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/delete/:collectionId',
    deleteCollectionsDeleteCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/view/:collectionId',
    getCollectionsViewCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/index/:filter',
    postCollectionsIndexFilterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
