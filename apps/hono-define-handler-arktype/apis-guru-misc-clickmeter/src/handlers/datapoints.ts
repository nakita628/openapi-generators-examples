import { Hono } from 'hono'
import {
  getDatapointsHandler,
  postDatapointsHandler,
  getDatapointsAggregatedHandler,
  getDatapointsAggregatedListHandler,
  putDatapointsBatchHandler,
  postDatapointsBatchHandler,
  deleteDatapointsBatchHandler,
  getDatapointsCountHandler,
  getDatapointsIdHandler,
  postDatapointsIdHandler,
  deleteDatapointsIdHandler,
  getDatapointsIdAggregatedHandler,
  getDatapointsIdAggregatedListHandler,
  putDatapointsIdFavouriteHandler,
  getDatapointsIdHitsHandler,
  putDatapointsIdNotesHandler,
} from '../routes'

export const datapointsHandler = new Hono()
  .get(
    '/datapoints',
    getDatapointsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datapoints',
    postDatapointsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datapoints/aggregated',
    getDatapointsAggregatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datapoints/aggregated/list',
    getDatapointsAggregatedListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/datapoints/batch',
    putDatapointsBatchHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datapoints/batch',
    postDatapointsBatchHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/datapoints/batch',
    deleteDatapointsBatchHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datapoints/count',
    getDatapointsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datapoints/:id',
    getDatapointsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datapoints/:id',
    postDatapointsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/datapoints/:id',
    deleteDatapointsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datapoints/:id/aggregated',
    getDatapointsIdAggregatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datapoints/:id/aggregated/list',
    getDatapointsIdAggregatedListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/datapoints/:id/favourite',
    putDatapointsIdFavouriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datapoints/:id/hits',
    getDatapointsIdHitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/datapoints/:id/notes',
    putDatapointsIdNotesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
