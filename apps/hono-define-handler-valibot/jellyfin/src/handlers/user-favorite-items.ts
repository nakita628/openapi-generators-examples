import { Hono } from 'hono'
import { postUserFavoriteItemsItemIdHandler, deleteUserFavoriteItemsItemIdHandler } from '../routes'

export const userFavoriteItemsHandler = new Hono()
  .post(
    '/UserFavoriteItems/:itemId',
    postUserFavoriteItemsItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/UserFavoriteItems/:itemId',
    deleteUserFavoriteItemsItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
