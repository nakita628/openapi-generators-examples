import { Elysia, t } from 'elysia'
import { SeriesModel } from './model'

export const series = new Elysia()
  .get('/series', ({ query }) => { throw new Error('Not implemented') }, {
    query: SeriesModel.getSeriesQuery,
    response: { 200: SeriesModel.getSeriesResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'List the available series',
      description: 'List the Orthanc identifiers of all the available DICOM series',
      operationId: 'getSeries',
    },
  })
  .get('/series/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdParams,
    query: SeriesModel.getSeriesByIdQuery,
    response: { 200: SeriesModel.getSeriesByIdResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Get information about some series',
      description:
        'Get detailed information about the DICOM series whose Orthanc identifier is provided in the URL',
      operationId: 'getSeriesById',
    },
  })
  .delete('/series/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.deleteSeriesByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Delete some series',
      description: 'Delete the DICOM series whose Orthanc identifier is provided in the URL',
      operationId: 'deleteSeriesById',
    },
  })
  .post('/series/:id/anonymize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.postSeriesByIdAnonymizeParams,
    body: SeriesModel.postSeriesByIdAnonymizeBody,
    response: { 200: SeriesModel.postSeriesByIdAnonymizeResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Anonymize series',
      description:
        'Start a job that will anonymize all the DICOM instances within the series whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new series, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#anonymization-of-patients-studies-or-series',
      operationId: 'postSeriesByIdAnonymize',
    },
  })
  .get('/series/:id/archive', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdArchiveParams,
    query: SeriesModel.getSeriesByIdArchiveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Create ZIP archive',
      description:
        'Synchronously create a ZIP archive containing the DICOM series whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
      operationId: 'getSeriesByIdArchive',
    },
  })
  .post('/series/:id/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.postSeriesByIdArchiveParams,
    body: SeriesModel.postSeriesByIdArchiveBody,
    response: { 200: SeriesModel.postSeriesByIdArchiveResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Create ZIP archive',
      description:
        'Create a ZIP archive containing the DICOM series whose Orthanc identifier is provided in the URL',
      operationId: 'postSeriesByIdArchive',
    },
  })
  .get('/series/:id/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdAttachmentsParams,
    query: SeriesModel.getSeriesByIdAttachmentsQuery,
    response: { 200: SeriesModel.getSeriesByIdAttachmentsResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'List attachments',
      description: 'Get the list of attachments that are associated with the given series',
      operationId: 'getSeriesByIdAttachments',
    },
  })
  .get('/series/:id/attachments/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdAttachmentsByNameParams,
    headers: SeriesModel.getSeriesByIdAttachmentsByNameHeaders,
    response: { 200: SeriesModel.getSeriesByIdAttachmentsByNameResponse200 },
    detail: {
      tags: ['Other'],
      summary: 'List operations on attachments',
      description:
        'Get the list of the operations that are available for attachments associated with the given series',
      operationId: 'getSeriesByIdAttachmentsByName',
    },
  })
  .put('/series/:id/attachments/:name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.putSeriesByIdAttachmentsByNameParams,
    headers: SeriesModel.putSeriesByIdAttachmentsByNameHeaders,
    body: SeriesModel.putSeriesByIdAttachmentsByNameBody,
    response: { 200: SeriesModel.putSeriesByIdAttachmentsByNameResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Set attachment',
      description:
        'Attach a file to the given DICOM series. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
      operationId: 'putSeriesByIdAttachmentsByName',
    },
  })
  .delete('/series/:id/attachments/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.deleteSeriesByIdAttachmentsByNameParams,
    headers: SeriesModel.deleteSeriesByIdAttachmentsByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Delete attachment',
      description:
        'Delete an attachment associated with the given DICOM series. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
      operationId: 'deleteSeriesByIdAttachmentsByName',
    },
  })
  .post('/series/:id/attachments/:name/compress', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.postSeriesByIdAttachmentsByNameCompressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Compress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
      operationId: 'postSeriesByIdAttachmentsByNameCompress',
    },
  })
  .get('/series/:id/attachments/:name/compressed-data', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdAttachmentsByNameCompressedDataParams,
    headers: SeriesModel.getSeriesByIdAttachmentsByNameCompressedDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Get attachment (no decompression)',
      description:
        'Get the (binary) content of one attachment associated with the given series. The attachment will not be decompressed if `StorageCompression` is `true`.',
      operationId: 'getSeriesByIdAttachmentsByNameCompressedData',
    },
  })
  .get('/series/:id/attachments/:name/compressed-md5', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdAttachmentsByNameCompressedMd5Params,
    headers: SeriesModel.getSeriesByIdAttachmentsByNameCompressedMd5Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Get MD5 of attachment on disk',
      description:
        'Get the MD5 hash of one attachment associated with the given series, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
      operationId: 'getSeriesByIdAttachmentsByNameCompressedMd5',
    },
  })
  .get('/series/:id/attachments/:name/compressed-size', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdAttachmentsByNameCompressedSizeParams,
    headers: SeriesModel.getSeriesByIdAttachmentsByNameCompressedSizeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Get size of attachment on disk',
      description:
        'Get the size of one attachment associated with the given series, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
      operationId: 'getSeriesByIdAttachmentsByNameCompressedSize',
    },
  })
  .get('/series/:id/attachments/:name/data', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdAttachmentsByNameDataParams,
    headers: SeriesModel.getSeriesByIdAttachmentsByNameDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Get attachment',
      description: 'Get the (binary) content of one attachment associated with the given series',
      operationId: 'getSeriesByIdAttachmentsByNameData',
    },
  })
  .get('/series/:id/attachments/:name/info', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdAttachmentsByNameInfoParams,
    headers: SeriesModel.getSeriesByIdAttachmentsByNameInfoHeaders,
    response: { 200: SeriesModel.getSeriesByIdAttachmentsByNameInfoResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Get info about the attachment',
      description: 'Get all the information about the attachment associated with the given series',
      operationId: 'getSeriesByIdAttachmentsByNameInfo',
    },
  })
  .get('/series/:id/attachments/:name/is-compressed', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdAttachmentsByNameIsCompressedParams,
    headers: SeriesModel.getSeriesByIdAttachmentsByNameIsCompressedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Is attachment compressed?',
      description: 'Test whether the attachment has been stored as a compressed file on the disk.',
      operationId: 'getSeriesByIdAttachmentsByNameIsCompressed',
    },
  })
  .get('/series/:id/attachments/:name/md5', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdAttachmentsByNameMd5Params,
    headers: SeriesModel.getSeriesByIdAttachmentsByNameMd5Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Get MD5 of attachment',
      description: 'Get the MD5 hash of one attachment associated with the given series',
      operationId: 'getSeriesByIdAttachmentsByNameMd5',
    },
  })
  .get('/series/:id/attachments/:name/size', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdAttachmentsByNameSizeParams,
    headers: SeriesModel.getSeriesByIdAttachmentsByNameSizeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Get size of attachment',
      description: 'Get the size of one attachment associated with the given series',
      operationId: 'getSeriesByIdAttachmentsByNameSize',
    },
  })
  .post('/series/:id/attachments/:name/uncompress', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.postSeriesByIdAttachmentsByNameUncompressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Uncompress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
      operationId: 'postSeriesByIdAttachmentsByNameUncompress',
    },
  })
  .post('/series/:id/attachments/:name/verify-md5', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.postSeriesByIdAttachmentsByNameVerifyMd5Params,
    response: { 200: SeriesModel.postSeriesByIdAttachmentsByNameVerifyMd5Response200 },
    detail: {
      tags: ['Series'],
      summary: 'Verify attachment',
      description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
      operationId: 'postSeriesByIdAttachmentsByNameVerifyMd5',
    },
  })
  .get('/series/:id/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdInstancesParams,
    query: SeriesModel.getSeriesByIdInstancesQuery,
    response: { 200: SeriesModel.getSeriesByIdInstancesResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Get child instances',
      description:
        'Get detailed information about the child instances of the DICOM series whose Orthanc identifier is provided in the URL',
      operationId: 'getSeriesByIdInstances',
    },
  })
  .get('/series/:id/instances-tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdInstancesTagsParams,
    query: SeriesModel.getSeriesByIdInstancesTagsQuery,
    response: { 200: SeriesModel.getSeriesByIdInstancesTagsResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Get tags of instances',
      description:
        'Get the tags of all the child instances of the DICOM series whose Orthanc identifier is provided in the URL',
      operationId: 'getSeriesByIdInstancesTags',
    },
  })
  .get('/series/:id/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdMediaParams,
    query: SeriesModel.getSeriesByIdMediaQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Create DICOMDIR media',
      description:
        'Synchronously create a DICOMDIR media containing the DICOM series whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
      operationId: 'getSeriesByIdMedia',
    },
  })
  .post('/series/:id/media', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.postSeriesByIdMediaParams,
    body: SeriesModel.postSeriesByIdMediaBody,
    response: { 200: SeriesModel.postSeriesByIdMediaResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Create DICOMDIR media',
      description:
        'Create a DICOMDIR media containing the DICOM series whose Orthanc identifier is provided in the URL',
      operationId: 'postSeriesByIdMedia',
    },
  })
  .get('/series/:id/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdMetadataParams,
    query: SeriesModel.getSeriesByIdMetadataQuery,
    response: { 200: SeriesModel.getSeriesByIdMetadataResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'List metadata',
      description: 'Get the list of metadata that are associated with the given series',
      operationId: 'getSeriesByIdMetadata',
    },
  })
  .get('/series/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdMetadataByNameParams,
    headers: SeriesModel.getSeriesByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Get metadata',
      description: 'Get the value of a metadata that is associated with the given series',
      operationId: 'getSeriesByIdMetadataByName',
    },
  })
  .put('/series/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.putSeriesByIdMetadataByNameParams,
    headers: SeriesModel.putSeriesByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Set metadata',
      description:
        'Set the value of some metadata in the given DICOM series. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
      operationId: 'putSeriesByIdMetadataByName',
    },
  })
  .delete('/series/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.deleteSeriesByIdMetadataByNameParams,
    headers: SeriesModel.deleteSeriesByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Delete metadata',
      description:
        'Delete some metadata associated with the given DICOM series. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
      operationId: 'deleteSeriesByIdMetadataByName',
    },
  })
  .post('/series/:id/modify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.postSeriesByIdModifyParams,
    body: SeriesModel.postSeriesByIdModifyBody,
    response: { 200: SeriesModel.postSeriesByIdModifyResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Modify series',
      description:
        'Start a job that will modify all the DICOM instances within the series whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new series, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#modification-of-studies-or-series',
      operationId: 'postSeriesByIdModify',
    },
  })
  .get('/series/:id/module', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdModuleParams,
    query: SeriesModel.getSeriesByIdModuleQuery,
    response: { 200: SeriesModel.getSeriesByIdModuleResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Get series module',
      description:
        'Get the series module of the DICOM series whose Orthanc identifier is provided in the URL',
      operationId: 'getSeriesByIdModule',
    },
  })
  .get('/series/:id/numpy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdNumpyParams,
    query: SeriesModel.getSeriesByIdNumpyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Decode series for numpy',
      description:
        'Decode the given DICOM series, for use with numpy in Python. The numpy array has 4 dimensions: (frame, height, width, color channel).',
      operationId: 'getSeriesByIdNumpy',
    },
  })
  .get('/series/:id/ordered-slices', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdOrderedSlicesParams,
    response: { 200: SeriesModel.getSeriesByIdOrderedSlicesResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Order the slices',
      description:
        'Sort the instances and frames (slices) of the DICOM series whose Orthanc identifier is provided in the URL. This URI is essentially used by the Orthanc Web viewer and by the Osimis Web viewer.',
      operationId: 'getSeriesByIdOrderedSlices',
    },
  })
  .get('/series/:id/patient', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdPatientParams,
    query: SeriesModel.getSeriesByIdPatientQuery,
    response: { 200: SeriesModel.getSeriesByIdPatientResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Get parent patient',
      description:
        'Get detailed information about the parent patient of the DICOM series whose Orthanc identifier is provided in the URL',
      operationId: 'getSeriesByIdPatient',
    },
  })
  .post('/series/:id/reconstruct', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.postSeriesByIdReconstructParams,
    body: SeriesModel.postSeriesByIdReconstructBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Series'],
      summary: 'Reconstruct tags & optionally files of series',
      description:
        'Reconstruct the main DICOM tags in DB of the series whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
      operationId: 'postSeriesByIdReconstruct',
    },
  })
  .get('/series/:id/shared-tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdSharedTagsParams,
    query: SeriesModel.getSeriesByIdSharedTagsQuery,
    response: { 200: SeriesModel.getSeriesByIdSharedTagsResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Get shared tags',
      description:
        'Extract the DICOM tags whose value is constant across all the child instances of the DICOM series whose Orthanc identifier is provided in the URL',
      operationId: 'getSeriesByIdSharedTags',
    },
  })
  .get('/series/:id/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdStatisticsParams,
    response: { 200: SeriesModel.getSeriesByIdStatisticsResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Get series statistics',
      description: 'Get statistics about the given series',
      operationId: 'getSeriesByIdStatistics',
    },
  })
  .get('/series/:id/study', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeriesModel.getSeriesByIdStudyParams,
    query: SeriesModel.getSeriesByIdStudyQuery,
    response: { 200: SeriesModel.getSeriesByIdStudyResponse200 },
    detail: {
      tags: ['Series'],
      summary: 'Get parent study',
      description:
        'Get detailed information about the parent study of the DICOM series whose Orthanc identifier is provided in the URL',
      operationId: 'getSeriesByIdStudy',
    },
  })
