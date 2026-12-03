import { Hono } from 'hono'
import {
  getV1AttributesHandler,
  getV1CategoriesHandler,
  getV1CategoriesBatchGetHandler,
  getV1ChainsSearchHandler,
  postV1GoogleLocationsSearchHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameAssociateHandler,
  postV1NameClearLocationAssociationHandler,
  getV1NameGetGoogleUpdatedHandler,
  getV1ParentLocationsHandler,
  postV1ParentLocationsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/attributes',
    getV1AttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/categories',
    getV1CategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/categories:batchGet',
    getV1CategoriesBatchGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/chains:search',
    getV1ChainsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/googleLocations:search',
    postV1GoogleLocationsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:associate',
    postV1NameAssociateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:clearLocationAssociation',
    postV1NameClearLocationAssociationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name:getGoogleUpdated',
    getV1NameGetGoogleUpdatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/locations',
    getV1ParentLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/locations',
    postV1ParentLocationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
