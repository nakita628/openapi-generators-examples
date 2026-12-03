import { Hono } from 'hono'
import {
  getInstancesHandler,
  postInstancesHandler,
  getInstancesIdHandler,
  deleteInstancesIdHandler,
  postInstancesIdAnonymizeHandler,
  getInstancesIdAttachmentsHandler,
  getInstancesIdAttachmentsNameHandler,
  putInstancesIdAttachmentsNameHandler,
  deleteInstancesIdAttachmentsNameHandler,
  postInstancesIdAttachmentsNameCompressHandler,
  getInstancesIdAttachmentsNameCompressedDataHandler,
  getInstancesIdAttachmentsNameCompressedMd5Handler,
  getInstancesIdAttachmentsNameCompressedSizeHandler,
  getInstancesIdAttachmentsNameDataHandler,
  getInstancesIdAttachmentsNameInfoHandler,
  getInstancesIdAttachmentsNameIsCompressedHandler,
  getInstancesIdAttachmentsNameMd5Handler,
  getInstancesIdAttachmentsNameSizeHandler,
  postInstancesIdAttachmentsNameUncompressHandler,
  postInstancesIdAttachmentsNameVerifyMd5Handler,
  getInstancesIdContentHandler,
  postInstancesIdExportHandler,
  getInstancesIdFileHandler,
  getInstancesIdFramesHandler,
  getInstancesIdFramesFrameHandler,
  getInstancesIdFramesFrameImageInt16Handler,
  getInstancesIdFramesFrameImageUint16Handler,
  getInstancesIdFramesFrameImageUint8Handler,
  getInstancesIdFramesFrameMatlabHandler,
  getInstancesIdFramesFrameNumpyHandler,
  getInstancesIdFramesFramePreviewHandler,
  getInstancesIdFramesFrameRawHandler,
  getInstancesIdFramesFrameRawGzHandler,
  getInstancesIdFramesFrameRenderedHandler,
  getInstancesIdHeaderHandler,
  getInstancesIdImageInt16Handler,
  getInstancesIdImageUint16Handler,
  getInstancesIdImageUint8Handler,
  getInstancesIdMatlabHandler,
  getInstancesIdMetadataHandler,
  getInstancesIdMetadataNameHandler,
  putInstancesIdMetadataNameHandler,
  deleteInstancesIdMetadataNameHandler,
  postInstancesIdModifyHandler,
  getInstancesIdModuleHandler,
  getInstancesIdNumpyHandler,
  getInstancesIdPatientHandler,
  getInstancesIdPdfHandler,
  getInstancesIdPreviewHandler,
  postInstancesIdReconstructHandler,
  getInstancesIdRenderedHandler,
  getInstancesIdSeriesHandler,
  getInstancesIdSimplifiedTagsHandler,
  getInstancesIdStatisticsHandler,
  getInstancesIdStudyHandler,
  getInstancesIdTagsHandler,
} from '../routes'

export const instancesHandler = new Hono()
  .get(
    '/instances',
    getInstancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances',
    postInstancesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id',
    getInstancesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instances/:id',
    deleteInstancesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances/:id/anonymize',
    postInstancesIdAnonymizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/attachments',
    getInstancesIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/attachments/:name',
    getInstancesIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instances/:id/attachments/:name',
    putInstancesIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instances/:id/attachments/:name',
    deleteInstancesIdAttachmentsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances/:id/attachments/:name/compress',
    postInstancesIdAttachmentsNameCompressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/attachments/:name/compressed-data',
    getInstancesIdAttachmentsNameCompressedDataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/attachments/:name/compressed-md5',
    getInstancesIdAttachmentsNameCompressedMd5Handler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/attachments/:name/compressed-size',
    getInstancesIdAttachmentsNameCompressedSizeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/attachments/:name/data',
    getInstancesIdAttachmentsNameDataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/attachments/:name/info',
    getInstancesIdAttachmentsNameInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/attachments/:name/is-compressed',
    getInstancesIdAttachmentsNameIsCompressedHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/attachments/:name/md5',
    getInstancesIdAttachmentsNameMd5Handler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/attachments/:name/size',
    getInstancesIdAttachmentsNameSizeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances/:id/attachments/:name/uncompress',
    postInstancesIdAttachmentsNameUncompressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances/:id/attachments/:name/verify-md5',
    postInstancesIdAttachmentsNameVerifyMd5Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/content',
    getInstancesIdContentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances/:id/export',
    postInstancesIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/file',
    getInstancesIdFileHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/frames',
    getInstancesIdFramesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/frames/:frame',
    getInstancesIdFramesFrameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/frames/:frame/image-int16',
    getInstancesIdFramesFrameImageInt16Handler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/frames/:frame/image-uint16',
    getInstancesIdFramesFrameImageUint16Handler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/frames/:frame/image-uint8',
    getInstancesIdFramesFrameImageUint8Handler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/frames/:frame/matlab',
    getInstancesIdFramesFrameMatlabHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/frames/:frame/numpy',
    getInstancesIdFramesFrameNumpyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/frames/:frame/preview',
    getInstancesIdFramesFramePreviewHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/frames/:frame/raw',
    getInstancesIdFramesFrameRawHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/frames/:frame/raw.gz',
    getInstancesIdFramesFrameRawGzHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/frames/:frame/rendered',
    getInstancesIdFramesFrameRenderedHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/header',
    getInstancesIdHeaderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/image-int16',
    getInstancesIdImageInt16Handler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/image-uint16',
    getInstancesIdImageUint16Handler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/image-uint8',
    getInstancesIdImageUint8Handler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/matlab',
    getInstancesIdMatlabHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/metadata',
    getInstancesIdMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/metadata/:name',
    getInstancesIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/instances/:id/metadata/:name',
    putInstancesIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instances/:id/metadata/:name',
    deleteInstancesIdMetadataNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances/:id/modify',
    postInstancesIdModifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/module',
    getInstancesIdModuleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/numpy',
    getInstancesIdNumpyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/patient',
    getInstancesIdPatientHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/pdf',
    getInstancesIdPdfHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/preview',
    getInstancesIdPreviewHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances/:id/reconstruct',
    postInstancesIdReconstructHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/rendered',
    getInstancesIdRenderedHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/series',
    getInstancesIdSeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/simplified-tags',
    getInstancesIdSimplifiedTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/statistics',
    getInstancesIdStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/study',
    getInstancesIdStudyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:id/tags',
    getInstancesIdTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
