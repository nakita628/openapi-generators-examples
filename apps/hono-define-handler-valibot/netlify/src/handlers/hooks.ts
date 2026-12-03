import { Hono } from 'hono'
import {
  getHooksHandler,
  postHooksHandler,
  getHooksHookIdHandler,
  putHooksHookIdHandler,
  deleteHooksHookIdHandler,
  postHooksHookIdEnableHandler,
  getHooksTypesHandler,
} from '../routes'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    getHooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hooks',
    postHooksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hooks/:hook_id',
    getHooksHookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/hooks/:hook_id',
    putHooksHookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/hooks/:hook_id',
    deleteHooksHookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hooks/:hook_id/enable',
    postHooksHookIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hooks/types',
    getHooksTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
