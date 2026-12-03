import { Hono } from 'hono'
import {
  getPatientsHandler,
  getPatientsIdHandler,
  deletePatientsIdHandler,
  postPatientsIdAnonymizeHandler,
  getPatientsIdArchiveHandler,
  postPatientsIdArchiveHandler,
  getPatientsIdAttachmentsHandler,
  getPatientsIdAttachmentsNameHandler,
  putPatientsIdAttachmentsNameHandler,
  deletePatientsIdAttachmentsNameHandler,
  postPatientsIdAttachmentsNameCompressHandler,
  getPatientsIdAttachmentsNameCompressedDataHandler,
  getPatientsIdAttachmentsNameCompressedMd5Handler,
  getPatientsIdAttachmentsNameCompressedSizeHandler,
  getPatientsIdAttachmentsNameDataHandler,
  getPatientsIdAttachmentsNameInfoHandler,
  getPatientsIdAttachmentsNameIsCompressedHandler,
  getPatientsIdAttachmentsNameMd5Handler,
  getPatientsIdAttachmentsNameSizeHandler,
  postPatientsIdAttachmentsNameUncompressHandler,
  postPatientsIdAttachmentsNameVerifyMd5Handler,
  getPatientsIdInstancesHandler,
  getPatientsIdInstancesTagsHandler,
  getPatientsIdMediaHandler,
  postPatientsIdMediaHandler,
  getPatientsIdMetadataHandler,
  getPatientsIdMetadataNameHandler,
  putPatientsIdMetadataNameHandler,
  deletePatientsIdMetadataNameHandler,
  postPatientsIdModifyHandler,
  getPatientsIdModuleHandler,
  getPatientsIdProtectedHandler,
  putPatientsIdProtectedHandler,
  postPatientsIdReconstructHandler,
  getPatientsIdSeriesHandler,
  getPatientsIdSharedTagsHandler,
  getPatientsIdStatisticsHandler,
  getPatientsIdStudiesHandler,
} from '../routes'

export const patientsHandler = new Hono()
  .get(
    '/patients',
    getPatientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id',
    getPatientsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/patients/:id',
    deletePatientsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/patients/:id/anonymize',
    postPatientsIdAnonymizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/archive',
    getPatientsIdArchiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/patients/:id/archive',
    postPatientsIdArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/attachments',
    getPatientsIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/attachments/:name',
    getPatientsIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/patients/:id/attachments/:name',
    putPatientsIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/patients/:id/attachments/:name',
    deletePatientsIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/patients/:id/attachments/:name/compress',
    postPatientsIdAttachmentsNameCompressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/attachments/:name/compressed-data',
    getPatientsIdAttachmentsNameCompressedDataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/attachments/:name/compressed-md5',
    getPatientsIdAttachmentsNameCompressedMd5Handler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/attachments/:name/compressed-size',
    getPatientsIdAttachmentsNameCompressedSizeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/attachments/:name/data',
    getPatientsIdAttachmentsNameDataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/attachments/:name/info',
    getPatientsIdAttachmentsNameInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/attachments/:name/is-compressed',
    getPatientsIdAttachmentsNameIsCompressedHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/attachments/:name/md5',
    getPatientsIdAttachmentsNameMd5Handler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/attachments/:name/size',
    getPatientsIdAttachmentsNameSizeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/patients/:id/attachments/:name/uncompress',
    postPatientsIdAttachmentsNameUncompressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/patients/:id/attachments/:name/verify-md5',
    postPatientsIdAttachmentsNameVerifyMd5Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/instances',
    getPatientsIdInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/instances-tags',
    getPatientsIdInstancesTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/media',
    getPatientsIdMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/patients/:id/media',
    postPatientsIdMediaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/metadata',
    getPatientsIdMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/metadata/:name',
    getPatientsIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/patients/:id/metadata/:name',
    putPatientsIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/patients/:id/metadata/:name',
    deletePatientsIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/patients/:id/modify',
    postPatientsIdModifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/module',
    getPatientsIdModuleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/protected',
    getPatientsIdProtectedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/patients/:id/protected',
    putPatientsIdProtectedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/patients/:id/reconstruct',
    postPatientsIdReconstructHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/series',
    getPatientsIdSeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/shared-tags',
    getPatientsIdSharedTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/statistics',
    getPatientsIdStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/patients/:id/studies',
    getPatientsIdStudiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
