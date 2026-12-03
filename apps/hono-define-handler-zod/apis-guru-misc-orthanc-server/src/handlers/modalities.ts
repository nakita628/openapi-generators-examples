import { Hono } from 'hono'
import {
  getModalitiesHandler,
  getModalitiesIdHandler,
  putModalitiesIdHandler,
  deleteModalitiesIdHandler,
  getModalitiesIdConfigurationHandler,
  postModalitiesIdEchoHandler,
  postModalitiesIdFindHandler,
  postModalitiesIdFindInstanceHandler,
  postModalitiesIdFindPatientHandler,
  postModalitiesIdFindSeriesHandler,
  postModalitiesIdFindStudyHandler,
  postModalitiesIdFindWorklistHandler,
  postModalitiesIdMoveHandler,
  postModalitiesIdQueryHandler,
  postModalitiesIdStorageCommitmentHandler,
  postModalitiesIdStoreHandler,
  postModalitiesIdStoreStraightHandler,
} from '../routes'

export const modalitiesHandler = new Hono()
  .get(
    '/modalities',
    getModalitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/modalities/:id',
    getModalitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/modalities/:id',
    putModalitiesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/modalities/:id',
    deleteModalitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/modalities/:id/configuration',
    getModalitiesIdConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/echo',
    postModalitiesIdEchoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/find',
    postModalitiesIdFindHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/find-instance',
    postModalitiesIdFindInstanceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/find-patient',
    postModalitiesIdFindPatientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/find-series',
    postModalitiesIdFindSeriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/find-study',
    postModalitiesIdFindStudyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/find-worklist',
    postModalitiesIdFindWorklistHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/move',
    postModalitiesIdMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/query',
    postModalitiesIdQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/storage-commitment',
    postModalitiesIdStorageCommitmentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/store',
    postModalitiesIdStoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/modalities/:id/store-straight',
    postModalitiesIdStoreStraightHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
