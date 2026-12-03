import { Hono } from 'hono'
import {
  getServicesHandler,
  getServicesCountHandler,
  getServicesLabelsHandler,
  getServicesSearchHandler,
  getServicesIdHandler,
  deleteServicesIdHandler,
  putServicesIdMetadataHandler,
  putServicesIdOperationHandler,
} from '../routes'

export const servicesHandler = new Hono()
  .get(
    '/services',
    getServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/count',
    getServicesCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/labels',
    getServicesLabelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/search',
    getServicesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/services/:id',
    getServicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/services/:id',
    deleteServicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:id/metadata',
    putServicesIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/services/:id/operation',
    putServicesIdOperationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
