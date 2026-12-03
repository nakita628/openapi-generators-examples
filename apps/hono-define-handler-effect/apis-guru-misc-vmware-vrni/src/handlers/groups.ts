import { Hono } from 'hono'
import {
  getGroupsApplicationsHandler,
  postGroupsApplicationsHandler,
  getGroupsApplicationsIdHandler,
  deleteGroupsApplicationsIdHandler,
  getGroupsApplicationsIdTiersHandler,
  postGroupsApplicationsIdTiersHandler,
  getGroupsApplicationsIdTiersTierIdHandler,
  deleteGroupsApplicationsIdTiersTierIdHandler,
  getGroupsTiersTierIdHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups/applications',
    getGroupsApplicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/applications',
    postGroupsApplicationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/applications/:id',
    getGroupsApplicationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/applications/:id',
    deleteGroupsApplicationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/applications/:id/tiers',
    getGroupsApplicationsIdTiersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/applications/:id/tiers',
    postGroupsApplicationsIdTiersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/applications/:id/tiers/:tier-id',
    getGroupsApplicationsIdTiersTierIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/applications/:id/tiers/:tier-id',
    deleteGroupsApplicationsIdTiersTierIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/tiers/:tier-id',
    getGroupsTiersTierIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
