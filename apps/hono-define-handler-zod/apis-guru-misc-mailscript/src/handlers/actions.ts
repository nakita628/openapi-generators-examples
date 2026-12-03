import { Hono } from 'hono'
import {
  getActionsHandler,
  postActionsHandler,
  putActionsActionHandler,
  deleteActionsActionHandler,
} from '../routes'

export const actionsHandler = new Hono()
  .get(
    '/actions',
    getActionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/actions',
    postActionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/actions/:action',
    putActionsActionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/actions/:action',
    deleteActionsActionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
