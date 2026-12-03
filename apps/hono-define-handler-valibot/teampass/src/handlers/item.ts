import { Hono } from 'hono'
import {
  getItemGetHandler,
  getItemInFoldersHandler,
  getItemFindByUrlHandler,
  getItemGetOtpHandler,
  getItemChangesHandler,
  getItemAllTagsHandler,
  postItemCreateHandler,
  putItemUpdateHandler,
  deleteItemDeleteHandler,
} from '../routes'

export const itemHandler = new Hono()
  .get(
    '/item/get',
    getItemGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item/inFolders',
    getItemInFoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item/findByUrl',
    getItemFindByUrlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item/getOtp',
    getItemGetOtpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item/changes',
    getItemChangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item/allTags',
    getItemAllTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/item/create',
    postItemCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/item/update',
    putItemUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/item/delete',
    deleteItemDeleteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
