import { Hono } from 'hono'
import {
  putPackagingGroupsIdConfigureLogsHandler,
  getPackagingGroupsHandler,
  postPackagingGroupsHandler,
  getPackagingGroupsIdHandler,
  putPackagingGroupsIdHandler,
  deletePackagingGroupsIdHandler,
} from '../routes'

export const packagingGroupsHandler = new Hono()
  .put(
    '/packaging_groups/:id/configure_logs',
    putPackagingGroupsIdConfigureLogsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/packaging_groups',
    getPackagingGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/packaging_groups',
    postPackagingGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/packaging_groups/:id',
    getPackagingGroupsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/packaging_groups/:id',
    putPackagingGroupsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/packaging_groups/:id',
    deletePackagingGroupsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
