import { Hono } from 'hono'
import {
  getV1betaNameHandler,
  deleteV1betaNameHandler,
  patchV1betaNameHandler,
  getV1betaNameOperationsHandler,
  getV1betaParentDocumentsHandler,
  postV1betaParentDocumentsHandler,
  postV1betaParentDocumentsImportHandler,
  getV1betaParentUserEventsCollectHandler,
  postV1betaParentUserEventsImportHandler,
  postV1betaParentUserEventsWriteHandler,
  postV1betaServingConfigRecommendHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta/:name',
    deleteV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta/:name',
    patchV1betaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:name/operations',
    getV1betaNameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/documents',
    getV1betaParentDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/documents',
    postV1betaParentDocumentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/documents:import',
    postV1betaParentDocumentsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/userEvents:collect',
    getV1betaParentUserEventsCollectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/userEvents:import',
    postV1betaParentUserEventsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/userEvents:write',
    postV1betaParentUserEventsWriteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:servingConfig:recommend',
    postV1betaServingConfigRecommendHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
