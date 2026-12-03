import { Hono } from 'hono'
import {
  getConversionsHandler,
  postConversionsHandler,
  getConversionsAggregatedListHandler,
  getConversionsCountHandler,
  getConversionsConversionIdHandler,
  postConversionsConversionIdHandler,
  deleteConversionsConversionIdHandler,
  getConversionsConversionIdAggregatedHandler,
  getConversionsConversionIdAggregatedListHandler,
  getConversionsConversionIdDatapointsHandler,
  putConversionsConversionIdDatapointsBatchPatchHandler,
  getConversionsConversionIdDatapointsCountHandler,
  putConversionsConversionIdDatapointsPatchHandler,
  getConversionsConversionIdHitsHandler,
  putConversionsConversionIdNotesHandler,
} from '../routes'

export const conversionsHandler = new Hono()
  .get(
    '/conversions',
    getConversionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversions',
    postConversionsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversions/aggregated/list',
    getConversionsAggregatedListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversions/count',
    getConversionsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversions/:conversionId',
    getConversionsConversionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversions/:conversionId',
    postConversionsConversionIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversions/:conversionId',
    deleteConversionsConversionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversions/:conversionId/aggregated',
    getConversionsConversionIdAggregatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversions/:conversionId/aggregated/list',
    getConversionsConversionIdAggregatedListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversions/:conversionId/datapoints',
    getConversionsConversionIdDatapointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversions/:conversionId/datapoints/batch/patch',
    putConversionsConversionIdDatapointsBatchPatchHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversions/:conversionId/datapoints/count',
    getConversionsConversionIdDatapointsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversions/:conversionId/datapoints/patch',
    putConversionsConversionIdDatapointsPatchHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversions/:conversionId/hits',
    getConversionsConversionIdHitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversions/:conversionId/notes',
    putConversionsConversionIdNotesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
