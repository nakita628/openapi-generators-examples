import { Hono } from 'hono'
import {
  getEntitiesHandler,
  postEntitiesHandler,
  getEntitiesEntityIdHandler,
  postEntitiesEntityIdSupplementalDocumentsHandler,
} from '../routes'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    getEntitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/entities',
    postEntitiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/:entity_id',
    getEntitiesEntityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/entities/:entity_id/supplemental_documents',
    postEntitiesEntityIdSupplementalDocumentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
