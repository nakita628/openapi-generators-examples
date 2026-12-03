import { Hono } from 'hono'
import {
  putInstancePoolIdScaleHandler,
  getInstancePoolHandler,
  postInstancePoolHandler,
  getInstancePoolIdHandler,
  putInstancePoolIdHandler,
  deleteInstancePoolIdHandler,
  deleteInstancePoolIdFieldHandler,
  putInstancePoolIdEvictHandler,
} from '../routes'

export const instancePoolHandler = new Hono()
  .put(
    '/instance-pool/:id:scale',
    putInstancePoolIdScaleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance-pool',
    getInstancePoolHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instance-pool',
    postInstancePoolHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instance-pool/:id',
    getInstancePoolIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance-pool/:id',
    putInstancePoolIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instance-pool/:id',
    deleteInstancePoolIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instance-pool/:id/:field',
    deleteInstancePoolIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instance-pool/:id:evict',
    putInstancePoolIdEvictHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
