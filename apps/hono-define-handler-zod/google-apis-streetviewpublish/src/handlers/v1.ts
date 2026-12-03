import { Hono } from 'hono'
import {
  postV1PhotoHandler,
  putV1PhotoIdHandler,
  getV1PhotoPhotoIdHandler,
  deleteV1PhotoPhotoIdHandler,
  postV1PhotoStartUploadHandler,
  postV1PhotoSequenceHandler,
  getV1PhotoSequenceSequenceIdHandler,
  deleteV1PhotoSequenceSequenceIdHandler,
  postV1PhotoSequenceStartUploadHandler,
  getV1PhotoSequencesHandler,
  getV1PhotosHandler,
  postV1PhotosBatchDeleteHandler,
  getV1PhotosBatchGetHandler,
  postV1PhotosBatchUpdateHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/photo',
    postV1PhotoHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/photo/:id',
    putV1PhotoIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/photo/:photoId',
    getV1PhotoPhotoIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/photo/:photoId',
    deleteV1PhotoPhotoIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/photo:startUpload',
    postV1PhotoStartUploadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/photoSequence',
    postV1PhotoSequenceHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/photoSequence/:sequenceId',
    getV1PhotoSequenceSequenceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/photoSequence/:sequenceId',
    deleteV1PhotoSequenceSequenceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/photoSequence:startUpload',
    postV1PhotoSequenceStartUploadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/photoSequences',
    getV1PhotoSequencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/photos',
    getV1PhotosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/photos:batchDelete',
    postV1PhotosBatchDeleteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/photos:batchGet',
    getV1PhotosBatchGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/photos:batchUpdate',
    postV1PhotosBatchUpdateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
