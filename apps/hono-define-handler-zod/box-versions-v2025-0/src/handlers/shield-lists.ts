import { Hono } from 'hono'
import {
  getShieldListsHandler,
  postShieldListsHandler,
  getShieldListsShieldListIdHandler,
  putShieldListsShieldListIdHandler,
  deleteShieldListsShieldListIdHandler,
} from '../routes'

export const shieldListsHandler = new Hono()
  .get(
    '/shield_lists',
    getShieldListsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shield_lists',
    postShieldListsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shield_lists/:shield_list_id',
    getShieldListsShieldListIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/shield_lists/:shield_list_id',
    putShieldListsShieldListIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shield_lists/:shield_list_id',
    deleteShieldListsShieldListIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
