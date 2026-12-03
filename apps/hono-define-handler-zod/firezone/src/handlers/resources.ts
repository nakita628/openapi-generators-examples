import { Hono } from 'hono'
import {
  getResourcesHandler,
  postResourcesHandler,
  getResourcesIdHandler,
  putResourcesIdHandler,
  deleteResourcesIdHandler,
  patchResourcesIdHandler,
  getResourcesResourceIdPoolMembersHandler,
  putResourcesResourceIdPoolMembersHandler,
  patchResourcesResourceIdPoolMembersHandler,
} from '../routes'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    getResourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/resources',
    postResourcesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/:id',
    getResourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/resources/:id',
    putResourcesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/resources/:id',
    deleteResourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/resources/:id',
    patchResourcesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/:resource_id/pool_members',
    getResourcesResourceIdPoolMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/resources/:resource_id/pool_members',
    putResourcesResourceIdPoolMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/resources/:resource_id/pool_members',
    patchResourcesResourceIdPoolMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
