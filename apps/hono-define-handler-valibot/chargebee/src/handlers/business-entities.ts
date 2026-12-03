import { Hono } from 'hono'
import {
  getBusinessEntitiesBusinessEntityIdHandler,
  postBusinessEntitiesBusinessEntityIdHandler,
  getBusinessEntitiesHandler,
  postBusinessEntitiesHandler,
  getBusinessEntitiesTransfersHandler,
  postBusinessEntitiesTransfersHandler,
} from '../routes'

export const businessEntitiesHandler = new Hono()
  .get(
    '/business_entities/:business-entity-id',
    getBusinessEntitiesBusinessEntityIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_entities/:business-entity-id',
    postBusinessEntitiesBusinessEntityIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_entities',
    getBusinessEntitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_entities',
    postBusinessEntitiesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_entities/transfers',
    getBusinessEntitiesTransfersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_entities/transfers',
    postBusinessEntitiesTransfersHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
