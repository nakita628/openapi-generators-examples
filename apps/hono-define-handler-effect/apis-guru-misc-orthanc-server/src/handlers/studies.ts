import { Hono } from 'hono'
import {
  getStudiesHandler,
  getStudiesIdHandler,
  deleteStudiesIdHandler,
  postStudiesIdAnonymizeHandler,
  getStudiesIdArchiveHandler,
  postStudiesIdArchiveHandler,
  getStudiesIdAttachmentsHandler,
  getStudiesIdAttachmentsNameHandler,
  putStudiesIdAttachmentsNameHandler,
  deleteStudiesIdAttachmentsNameHandler,
  postStudiesIdAttachmentsNameCompressHandler,
  getStudiesIdAttachmentsNameCompressedDataHandler,
  getStudiesIdAttachmentsNameCompressedMd5Handler,
  getStudiesIdAttachmentsNameCompressedSizeHandler,
  getStudiesIdAttachmentsNameDataHandler,
  getStudiesIdAttachmentsNameInfoHandler,
  getStudiesIdAttachmentsNameIsCompressedHandler,
  getStudiesIdAttachmentsNameMd5Handler,
  getStudiesIdAttachmentsNameSizeHandler,
  postStudiesIdAttachmentsNameUncompressHandler,
  postStudiesIdAttachmentsNameVerifyMd5Handler,
  getStudiesIdInstancesHandler,
  getStudiesIdInstancesTagsHandler,
  getStudiesIdMediaHandler,
  postStudiesIdMediaHandler,
  postStudiesIdMergeHandler,
  getStudiesIdMetadataHandler,
  getStudiesIdMetadataNameHandler,
  putStudiesIdMetadataNameHandler,
  deleteStudiesIdMetadataNameHandler,
  postStudiesIdModifyHandler,
  getStudiesIdModuleHandler,
  getStudiesIdModulePatientHandler,
  getStudiesIdPatientHandler,
  postStudiesIdReconstructHandler,
  getStudiesIdSeriesHandler,
  getStudiesIdSharedTagsHandler,
  postStudiesIdSplitHandler,
  getStudiesIdStatisticsHandler,
} from '../routes'

export const studiesHandler = new Hono()
  .get(
    '/studies',
    getStudiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id',
    getStudiesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/studies/:id',
    deleteStudiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/studies/:id/anonymize',
    postStudiesIdAnonymizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/archive',
    getStudiesIdArchiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/studies/:id/archive',
    postStudiesIdArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/attachments',
    getStudiesIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/attachments/:name',
    getStudiesIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/studies/:id/attachments/:name',
    putStudiesIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/studies/:id/attachments/:name',
    deleteStudiesIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/studies/:id/attachments/:name/compress',
    postStudiesIdAttachmentsNameCompressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/attachments/:name/compressed-data',
    getStudiesIdAttachmentsNameCompressedDataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/attachments/:name/compressed-md5',
    getStudiesIdAttachmentsNameCompressedMd5Handler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/attachments/:name/compressed-size',
    getStudiesIdAttachmentsNameCompressedSizeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/attachments/:name/data',
    getStudiesIdAttachmentsNameDataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/attachments/:name/info',
    getStudiesIdAttachmentsNameInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/attachments/:name/is-compressed',
    getStudiesIdAttachmentsNameIsCompressedHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/attachments/:name/md5',
    getStudiesIdAttachmentsNameMd5Handler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/attachments/:name/size',
    getStudiesIdAttachmentsNameSizeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/studies/:id/attachments/:name/uncompress',
    postStudiesIdAttachmentsNameUncompressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/studies/:id/attachments/:name/verify-md5',
    postStudiesIdAttachmentsNameVerifyMd5Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/instances',
    getStudiesIdInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/instances-tags',
    getStudiesIdInstancesTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/media',
    getStudiesIdMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/studies/:id/media',
    postStudiesIdMediaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/studies/:id/merge',
    postStudiesIdMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/metadata',
    getStudiesIdMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/metadata/:name',
    getStudiesIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/studies/:id/metadata/:name',
    putStudiesIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/studies/:id/metadata/:name',
    deleteStudiesIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/studies/:id/modify',
    postStudiesIdModifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/module',
    getStudiesIdModuleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/module-patient',
    getStudiesIdModulePatientHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/patient',
    getStudiesIdPatientHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/studies/:id/reconstruct',
    postStudiesIdReconstructHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/series',
    getStudiesIdSeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/shared-tags',
    getStudiesIdSharedTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/studies/:id/split',
    postStudiesIdSplitHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/studies/:id/statistics',
    getStudiesIdStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
