import { Hono } from 'hono'
import {
  getApiV1Handler,
  getApiV1GroundhogsHandler,
  getApiV1GroundhogsSlugHandler,
  getApiV1PredictionsHandler,
  getApiV1SpecHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1',
    getApiV1Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groundhogs',
    getApiV1GroundhogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groundhogs/:slug',
    getApiV1GroundhogsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/predictions',
    getApiV1PredictionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/spec',
    getApiV1SpecHandler(async (c) => { throw new Error('Not implemented') }),
  )
