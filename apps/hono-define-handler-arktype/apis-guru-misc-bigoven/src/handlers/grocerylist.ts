import { Hono } from 'hono'
import {
  getGrocerylistHandler,
  deleteGrocerylistHandler,
  postGrocerylistClearcheckedlinesHandler,
  postGrocerylistDepartmentHandler,
  postGrocerylistItemHandler,
  putGrocerylistItemGuidHandler,
  deleteGrocerylistItemGuidHandler,
  postGrocerylistLineHandler,
  postGrocerylistRecipeHandler,
  postGrocerylistSyncHandler,
} from '../routes'

export const grocerylistHandler = new Hono()
  .get(
    '/grocerylist',
    getGrocerylistHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/grocerylist',
    deleteGrocerylistHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/grocerylist/clearcheckedlines',
    postGrocerylistClearcheckedlinesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/grocerylist/department',
    postGrocerylistDepartmentHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/grocerylist/item',
    postGrocerylistItemHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/grocerylist/item/:guid',
    putGrocerylistItemGuidHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/grocerylist/item/:guid',
    deleteGrocerylistItemGuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/grocerylist/line',
    postGrocerylistLineHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/grocerylist/recipe',
    postGrocerylistRecipeHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/grocerylist/sync',
    postGrocerylistSyncHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
