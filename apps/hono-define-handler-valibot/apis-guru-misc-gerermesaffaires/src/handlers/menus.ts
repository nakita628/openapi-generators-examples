import { Hono } from 'hono'
import { getMenusHandler, postMenusMenuIdDocumentsHandler } from '../routes'

export const menusHandler = new Hono()
  .get(
    '/menus',
    getMenusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/menus/:menuId/documents',
    postMenusMenuIdDocumentsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
