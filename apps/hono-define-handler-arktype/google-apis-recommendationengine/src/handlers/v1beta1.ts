import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1NameOperationsHandler,
  postV1beta1NamePredictHandler,
  getV1beta1ParentCatalogItemsHandler,
  postV1beta1ParentCatalogItemsHandler,
  postV1beta1ParentCatalogItemsImportHandler,
  getV1beta1ParentCatalogsHandler,
  getV1beta1ParentPredictionApiKeyRegistrationsHandler,
  postV1beta1ParentPredictionApiKeyRegistrationsHandler,
  getV1beta1ParentUserEventsHandler,
  getV1beta1ParentUserEventsCollectHandler,
  postV1beta1ParentUserEventsImportHandler,
  postV1beta1ParentUserEventsPurgeHandler,
  postV1beta1ParentUserEventsRejoinHandler,
  postV1beta1ParentUserEventsWriteHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/operations',
    getV1beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:predict',
    postV1beta1NamePredictHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/catalogItems',
    getV1beta1ParentCatalogItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/catalogItems',
    postV1beta1ParentCatalogItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/catalogItems:import',
    postV1beta1ParentCatalogItemsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/catalogs',
    getV1beta1ParentCatalogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/predictionApiKeyRegistrations',
    getV1beta1ParentPredictionApiKeyRegistrationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/predictionApiKeyRegistrations',
    postV1beta1ParentPredictionApiKeyRegistrationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/userEvents',
    getV1beta1ParentUserEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/userEvents:collect',
    getV1beta1ParentUserEventsCollectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/userEvents:import',
    postV1beta1ParentUserEventsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/userEvents:purge',
    postV1beta1ParentUserEventsPurgeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/userEvents:rejoin',
    postV1beta1ParentUserEventsRejoinHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/userEvents:write',
    postV1beta1ParentUserEventsWriteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
