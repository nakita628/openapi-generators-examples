import { Hono } from 'hono'
import {
  getGroupUniqueIdHandler,
  putGroupUniqueIdHandler,
  patchGroupUniqueIdHandler,
} from '../routes'

export const groupUniqueIdHandler = new Hono()
  .get(
    '/:groupUniqueId',
    getGroupUniqueIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:groupUniqueId',
    putGroupUniqueIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:groupUniqueId',
    patchGroupUniqueIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
