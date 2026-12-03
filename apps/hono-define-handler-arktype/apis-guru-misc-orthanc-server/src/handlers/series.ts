import { Hono } from 'hono'
import {
  getSeriesHandler,
  getSeriesIdHandler,
  deleteSeriesIdHandler,
  postSeriesIdAnonymizeHandler,
  getSeriesIdArchiveHandler,
  postSeriesIdArchiveHandler,
  getSeriesIdAttachmentsHandler,
  getSeriesIdAttachmentsNameHandler,
  putSeriesIdAttachmentsNameHandler,
  deleteSeriesIdAttachmentsNameHandler,
  postSeriesIdAttachmentsNameCompressHandler,
  getSeriesIdAttachmentsNameCompressedDataHandler,
  getSeriesIdAttachmentsNameCompressedMd5Handler,
  getSeriesIdAttachmentsNameCompressedSizeHandler,
  getSeriesIdAttachmentsNameDataHandler,
  getSeriesIdAttachmentsNameInfoHandler,
  getSeriesIdAttachmentsNameIsCompressedHandler,
  getSeriesIdAttachmentsNameMd5Handler,
  getSeriesIdAttachmentsNameSizeHandler,
  postSeriesIdAttachmentsNameUncompressHandler,
  postSeriesIdAttachmentsNameVerifyMd5Handler,
  getSeriesIdInstancesHandler,
  getSeriesIdInstancesTagsHandler,
  getSeriesIdMediaHandler,
  postSeriesIdMediaHandler,
  getSeriesIdMetadataHandler,
  getSeriesIdMetadataNameHandler,
  putSeriesIdMetadataNameHandler,
  deleteSeriesIdMetadataNameHandler,
  postSeriesIdModifyHandler,
  getSeriesIdModuleHandler,
  getSeriesIdNumpyHandler,
  getSeriesIdOrderedSlicesHandler,
  getSeriesIdPatientHandler,
  postSeriesIdReconstructHandler,
  getSeriesIdSharedTagsHandler,
  getSeriesIdStatisticsHandler,
  getSeriesIdStudyHandler,
} from '../routes'

export const seriesHandler = new Hono()
  .get(
    '/series',
    getSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id',
    getSeriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/series/:id',
    deleteSeriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/series/:id/anonymize',
    postSeriesIdAnonymizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/archive',
    getSeriesIdArchiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/series/:id/archive',
    postSeriesIdArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/attachments',
    getSeriesIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/attachments/:name',
    getSeriesIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/series/:id/attachments/:name',
    putSeriesIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/series/:id/attachments/:name',
    deleteSeriesIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/series/:id/attachments/:name/compress',
    postSeriesIdAttachmentsNameCompressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/attachments/:name/compressed-data',
    getSeriesIdAttachmentsNameCompressedDataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/attachments/:name/compressed-md5',
    getSeriesIdAttachmentsNameCompressedMd5Handler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/attachments/:name/compressed-size',
    getSeriesIdAttachmentsNameCompressedSizeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/attachments/:name/data',
    getSeriesIdAttachmentsNameDataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/attachments/:name/info',
    getSeriesIdAttachmentsNameInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/attachments/:name/is-compressed',
    getSeriesIdAttachmentsNameIsCompressedHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/attachments/:name/md5',
    getSeriesIdAttachmentsNameMd5Handler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/attachments/:name/size',
    getSeriesIdAttachmentsNameSizeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/series/:id/attachments/:name/uncompress',
    postSeriesIdAttachmentsNameUncompressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/series/:id/attachments/:name/verify-md5',
    postSeriesIdAttachmentsNameVerifyMd5Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/instances',
    getSeriesIdInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/instances-tags',
    getSeriesIdInstancesTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/media',
    getSeriesIdMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/series/:id/media',
    postSeriesIdMediaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/metadata',
    getSeriesIdMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/metadata/:name',
    getSeriesIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/series/:id/metadata/:name',
    putSeriesIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/series/:id/metadata/:name',
    deleteSeriesIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/series/:id/modify',
    postSeriesIdModifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/module',
    getSeriesIdModuleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/numpy',
    getSeriesIdNumpyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/ordered-slices',
    getSeriesIdOrderedSlicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/patient',
    getSeriesIdPatientHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/series/:id/reconstruct',
    postSeriesIdReconstructHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/shared-tags',
    getSeriesIdSharedTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/statistics',
    getSeriesIdStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:id/study',
    getSeriesIdStudyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
