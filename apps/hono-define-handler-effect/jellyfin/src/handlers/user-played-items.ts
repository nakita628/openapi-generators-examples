import { Hono } from 'hono'
import { postUserPlayedItemsItemIdHandler, deleteUserPlayedItemsItemIdHandler } from '../routes'

export const userPlayedItemsHandler = new Hono()
  .post(
    '/UserPlayedItems/:itemId',
    postUserPlayedItemsItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/UserPlayedItems/:itemId',
    deleteUserPlayedItemsItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
