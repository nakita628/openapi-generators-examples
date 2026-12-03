import { Hono } from 'hono'
import {
  getUserItemsItemIdUserDataHandler,
  postUserItemsItemIdUserDataHandler,
  getUserItemsResumeHandler,
  postUserItemsItemIdRatingHandler,
  deleteUserItemsItemIdRatingHandler,
} from '../routes'

export const userItemsHandler = new Hono()
  .get(
    '/UserItems/:itemId/UserData',
    getUserItemsItemIdUserDataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/UserItems/:itemId/UserData',
    postUserItemsItemIdUserDataHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/UserItems/Resume',
    getUserItemsResumeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/UserItems/:itemId/Rating',
    postUserItemsItemIdRatingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/UserItems/:itemId/Rating',
    deleteUserItemsItemIdRatingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
