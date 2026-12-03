import { Hono } from 'hono'
import {
  getGroupsHandler,
  postGroupsHandler,
  getGroupsAggregatedHandler,
  getGroupsAggregatedListHandler,
  getGroupsCountHandler,
  getGroupsIdHandler,
  postGroupsIdHandler,
  deleteGroupsIdHandler,
  getGroupsIdAggregatedHandler,
  getGroupsIdAggregatedListHandler,
  getGroupsIdAggregatedSummaryHandler,
  getGroupsIdDatapointsHandler,
  postGroupsIdDatapointsHandler,
  getGroupsIdDatapointsCountHandler,
  putGroupsIdFavouriteHandler,
  getGroupsIdHitsHandler,
  putGroupsIdNotesHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    getGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups',
    postGroupsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/aggregated',
    getGroupsAggregatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/aggregated/list',
    getGroupsAggregatedListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/count',
    getGroupsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:id',
    getGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:id',
    postGroupsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:id',
    deleteGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:id/aggregated',
    getGroupsIdAggregatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:id/aggregated/list',
    getGroupsIdAggregatedListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:id/aggregated/summary',
    getGroupsIdAggregatedSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:id/datapoints',
    getGroupsIdDatapointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:id/datapoints',
    postGroupsIdDatapointsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:id/datapoints/count',
    getGroupsIdDatapointsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:id/favourite',
    putGroupsIdFavouriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:id/hits',
    getGroupsIdHitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:id/notes',
    putGroupsIdNotesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
