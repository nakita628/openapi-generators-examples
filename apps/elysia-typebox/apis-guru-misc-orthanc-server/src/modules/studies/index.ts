import { Elysia, t } from 'elysia'
import { StudiesModel } from './model'

export const studies = new Elysia()
  .get('/studies', ({ query }) => { throw new Error('Not implemented') }, {
    query: StudiesModel.getStudiesQuery,
    response: { 200: StudiesModel.getStudiesResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'List the available studies',
      description: 'List the Orthanc identifiers of all the available DICOM studies',
      operationId: 'getStudies',
    },
  })
  .get('/studies/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdParams,
    query: StudiesModel.getStudiesByIdQuery,
    response: { 200: StudiesModel.getStudiesByIdResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Get information about some study',
      description:
        'Get detailed information about the DICOM study whose Orthanc identifier is provided in the URL',
      operationId: 'getStudiesById',
    },
  })
  .delete('/studies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.deleteStudiesByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Delete some study',
      description: 'Delete the DICOM study whose Orthanc identifier is provided in the URL',
      operationId: 'deleteStudiesById',
    },
  })
  .post('/studies/:id/anonymize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.postStudiesByIdAnonymizeParams,
    body: StudiesModel.postStudiesByIdAnonymizeBody,
    response: { 200: StudiesModel.postStudiesByIdAnonymizeResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Anonymize study',
      description:
        'Start a job that will anonymize all the DICOM instances within the study whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new study, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#anonymization-of-patients-studies-or-series',
      operationId: 'postStudiesByIdAnonymize',
    },
  })
  .get('/studies/:id/archive', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdArchiveParams,
    query: StudiesModel.getStudiesByIdArchiveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Create ZIP archive',
      description:
        'Synchronously create a ZIP archive containing the DICOM study whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
      operationId: 'getStudiesByIdArchive',
    },
  })
  .post('/studies/:id/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.postStudiesByIdArchiveParams,
    body: StudiesModel.postStudiesByIdArchiveBody,
    response: { 200: StudiesModel.postStudiesByIdArchiveResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Create ZIP archive',
      description:
        'Create a ZIP archive containing the DICOM study whose Orthanc identifier is provided in the URL',
      operationId: 'postStudiesByIdArchive',
    },
  })
  .get('/studies/:id/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdAttachmentsParams,
    query: StudiesModel.getStudiesByIdAttachmentsQuery,
    response: { 200: StudiesModel.getStudiesByIdAttachmentsResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'List attachments',
      description: 'Get the list of attachments that are associated with the given study',
      operationId: 'getStudiesByIdAttachments',
    },
  })
  .get('/studies/:id/attachments/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdAttachmentsByNameParams,
    headers: StudiesModel.getStudiesByIdAttachmentsByNameHeaders,
    response: { 200: StudiesModel.getStudiesByIdAttachmentsByNameResponse200 },
    detail: {
      tags: ['Other'],
      summary: 'List operations on attachments',
      description:
        'Get the list of the operations that are available for attachments associated with the given study',
      operationId: 'getStudiesByIdAttachmentsByName',
    },
  })
  .put('/studies/:id/attachments/:name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.putStudiesByIdAttachmentsByNameParams,
    headers: StudiesModel.putStudiesByIdAttachmentsByNameHeaders,
    body: StudiesModel.putStudiesByIdAttachmentsByNameBody,
    response: { 200: StudiesModel.putStudiesByIdAttachmentsByNameResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Set attachment',
      description:
        'Attach a file to the given DICOM study. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
      operationId: 'putStudiesByIdAttachmentsByName',
    },
  })
  .delete('/studies/:id/attachments/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.deleteStudiesByIdAttachmentsByNameParams,
    headers: StudiesModel.deleteStudiesByIdAttachmentsByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Delete attachment',
      description:
        'Delete an attachment associated with the given DICOM study. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
      operationId: 'deleteStudiesByIdAttachmentsByName',
    },
  })
  .post('/studies/:id/attachments/:name/compress', ({ params }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.postStudiesByIdAttachmentsByNameCompressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Compress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
      operationId: 'postStudiesByIdAttachmentsByNameCompress',
    },
  })
  .get('/studies/:id/attachments/:name/compressed-data', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdAttachmentsByNameCompressedDataParams,
    headers: StudiesModel.getStudiesByIdAttachmentsByNameCompressedDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Get attachment (no decompression)',
      description:
        'Get the (binary) content of one attachment associated with the given study. The attachment will not be decompressed if `StorageCompression` is `true`.',
      operationId: 'getStudiesByIdAttachmentsByNameCompressedData',
    },
  })
  .get('/studies/:id/attachments/:name/compressed-md5', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdAttachmentsByNameCompressedMd5Params,
    headers: StudiesModel.getStudiesByIdAttachmentsByNameCompressedMd5Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Get MD5 of attachment on disk',
      description:
        'Get the MD5 hash of one attachment associated with the given study, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
      operationId: 'getStudiesByIdAttachmentsByNameCompressedMd5',
    },
  })
  .get('/studies/:id/attachments/:name/compressed-size', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdAttachmentsByNameCompressedSizeParams,
    headers: StudiesModel.getStudiesByIdAttachmentsByNameCompressedSizeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Get size of attachment on disk',
      description:
        'Get the size of one attachment associated with the given study, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
      operationId: 'getStudiesByIdAttachmentsByNameCompressedSize',
    },
  })
  .get('/studies/:id/attachments/:name/data', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdAttachmentsByNameDataParams,
    headers: StudiesModel.getStudiesByIdAttachmentsByNameDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Get attachment',
      description: 'Get the (binary) content of one attachment associated with the given study',
      operationId: 'getStudiesByIdAttachmentsByNameData',
    },
  })
  .get('/studies/:id/attachments/:name/info', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdAttachmentsByNameInfoParams,
    headers: StudiesModel.getStudiesByIdAttachmentsByNameInfoHeaders,
    response: { 200: StudiesModel.getStudiesByIdAttachmentsByNameInfoResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Get info about the attachment',
      description: 'Get all the information about the attachment associated with the given study',
      operationId: 'getStudiesByIdAttachmentsByNameInfo',
    },
  })
  .get('/studies/:id/attachments/:name/is-compressed', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdAttachmentsByNameIsCompressedParams,
    headers: StudiesModel.getStudiesByIdAttachmentsByNameIsCompressedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Is attachment compressed?',
      description: 'Test whether the attachment has been stored as a compressed file on the disk.',
      operationId: 'getStudiesByIdAttachmentsByNameIsCompressed',
    },
  })
  .get('/studies/:id/attachments/:name/md5', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdAttachmentsByNameMd5Params,
    headers: StudiesModel.getStudiesByIdAttachmentsByNameMd5Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Get MD5 of attachment',
      description: 'Get the MD5 hash of one attachment associated with the given study',
      operationId: 'getStudiesByIdAttachmentsByNameMd5',
    },
  })
  .get('/studies/:id/attachments/:name/size', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdAttachmentsByNameSizeParams,
    headers: StudiesModel.getStudiesByIdAttachmentsByNameSizeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Get size of attachment',
      description: 'Get the size of one attachment associated with the given study',
      operationId: 'getStudiesByIdAttachmentsByNameSize',
    },
  })
  .post('/studies/:id/attachments/:name/uncompress', ({ params }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.postStudiesByIdAttachmentsByNameUncompressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Uncompress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
      operationId: 'postStudiesByIdAttachmentsByNameUncompress',
    },
  })
  .post('/studies/:id/attachments/:name/verify-md5', ({ params }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.postStudiesByIdAttachmentsByNameVerifyMd5Params,
    response: { 200: StudiesModel.postStudiesByIdAttachmentsByNameVerifyMd5Response200 },
    detail: {
      tags: ['Studies'],
      summary: 'Verify attachment',
      description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
      operationId: 'postStudiesByIdAttachmentsByNameVerifyMd5',
    },
  })
  .get('/studies/:id/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdInstancesParams,
    query: StudiesModel.getStudiesByIdInstancesQuery,
    response: { 200: StudiesModel.getStudiesByIdInstancesResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Get child instances',
      description:
        'Get detailed information about the child instances of the DICOM study whose Orthanc identifier is provided in the URL',
      operationId: 'getStudiesByIdInstances',
    },
  })
  .get('/studies/:id/instances-tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdInstancesTagsParams,
    query: StudiesModel.getStudiesByIdInstancesTagsQuery,
    response: { 200: StudiesModel.getStudiesByIdInstancesTagsResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Get tags of instances',
      description:
        'Get the tags of all the child instances of the DICOM study whose Orthanc identifier is provided in the URL',
      operationId: 'getStudiesByIdInstancesTags',
    },
  })
  .get('/studies/:id/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdMediaParams,
    query: StudiesModel.getStudiesByIdMediaQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Create DICOMDIR media',
      description:
        'Synchronously create a DICOMDIR media containing the DICOM study whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
      operationId: 'getStudiesByIdMedia',
    },
  })
  .post('/studies/:id/media', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.postStudiesByIdMediaParams,
    body: StudiesModel.postStudiesByIdMediaBody,
    response: { 200: StudiesModel.postStudiesByIdMediaResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Create DICOMDIR media',
      description:
        'Create a DICOMDIR media containing the DICOM study whose Orthanc identifier is provided in the URL',
      operationId: 'postStudiesByIdMedia',
    },
  })
  .post('/studies/:id/merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.postStudiesByIdMergeParams,
    body: StudiesModel.postStudiesByIdMergeBody,
    response: { 200: StudiesModel.postStudiesByIdMergeResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Merge study',
      description:
        'Start a new job so as to move some DICOM resources into the DICOM study whose Orthanc identifier is provided in the URL: https://book.orthanc-server.com/users/anonymization.html#merging',
      operationId: 'postStudiesByIdMerge',
    },
  })
  .get('/studies/:id/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdMetadataParams,
    query: StudiesModel.getStudiesByIdMetadataQuery,
    response: { 200: StudiesModel.getStudiesByIdMetadataResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'List metadata',
      description: 'Get the list of metadata that are associated with the given study',
      operationId: 'getStudiesByIdMetadata',
    },
  })
  .get('/studies/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdMetadataByNameParams,
    headers: StudiesModel.getStudiesByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Get metadata',
      description: 'Get the value of a metadata that is associated with the given study',
      operationId: 'getStudiesByIdMetadataByName',
    },
  })
  .put('/studies/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.putStudiesByIdMetadataByNameParams,
    headers: StudiesModel.putStudiesByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Set metadata',
      description:
        'Set the value of some metadata in the given DICOM study. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
      operationId: 'putStudiesByIdMetadataByName',
    },
  })
  .delete('/studies/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.deleteStudiesByIdMetadataByNameParams,
    headers: StudiesModel.deleteStudiesByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Delete metadata',
      description:
        'Delete some metadata associated with the given DICOM study. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
      operationId: 'deleteStudiesByIdMetadataByName',
    },
  })
  .post('/studies/:id/modify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.postStudiesByIdModifyParams,
    body: StudiesModel.postStudiesByIdModifyBody,
    response: { 200: StudiesModel.postStudiesByIdModifyResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Modify study',
      description:
        'Start a job that will modify all the DICOM instances within the study whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new study, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#modification-of-studies-or-series',
      operationId: 'postStudiesByIdModify',
    },
  })
  .get('/studies/:id/module', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdModuleParams,
    query: StudiesModel.getStudiesByIdModuleQuery,
    response: { 200: StudiesModel.getStudiesByIdModuleResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Get study module',
      description:
        'Get the study module of the DICOM study whose Orthanc identifier is provided in the URL',
      operationId: 'getStudiesByIdModule',
    },
  })
  .get('/studies/:id/module-patient', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdModulePatientParams,
    query: StudiesModel.getStudiesByIdModulePatientQuery,
    response: { 200: StudiesModel.getStudiesByIdModulePatientResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Get patient module of study',
      description:
        'Get the patient module of the DICOM study whose Orthanc identifier is provided in the URL',
      operationId: 'getStudiesByIdModulePatient',
    },
  })
  .get('/studies/:id/patient', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdPatientParams,
    query: StudiesModel.getStudiesByIdPatientQuery,
    response: { 200: StudiesModel.getStudiesByIdPatientResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Get parent patient',
      description:
        'Get detailed information about the parent patient of the DICOM study whose Orthanc identifier is provided in the URL',
      operationId: 'getStudiesByIdPatient',
    },
  })
  .post('/studies/:id/reconstruct', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.postStudiesByIdReconstructParams,
    body: StudiesModel.postStudiesByIdReconstructBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Reconstruct tags & optionally files of study',
      description:
        'Reconstruct the main DICOM tags in DB of the study whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
      operationId: 'postStudiesByIdReconstruct',
    },
  })
  .get('/studies/:id/series', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdSeriesParams,
    query: StudiesModel.getStudiesByIdSeriesQuery,
    response: { 200: StudiesModel.getStudiesByIdSeriesResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Get child series',
      description:
        'Get detailed information about the child series of the DICOM study whose Orthanc identifier is provided in the URL',
      operationId: 'getStudiesByIdSeries',
    },
  })
  .get('/studies/:id/shared-tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdSharedTagsParams,
    query: StudiesModel.getStudiesByIdSharedTagsQuery,
    response: { 200: StudiesModel.getStudiesByIdSharedTagsResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Get shared tags',
      description:
        'Extract the DICOM tags whose value is constant across all the child instances of the DICOM study whose Orthanc identifier is provided in the URL',
      operationId: 'getStudiesByIdSharedTags',
    },
  })
  .post('/studies/:id/split', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.postStudiesByIdSplitParams,
    body: StudiesModel.postStudiesByIdSplitBody,
    response: { 200: StudiesModel.postStudiesByIdSplitResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Split study',
      description:
        'Start a new job so as to split the DICOM study whose Orthanc identifier is provided in the URL, by taking some of its children series or instances out of it and putting them into a brand new study (this new study is created by setting the `StudyInstanceUID` tag to a random identifier): https://book.orthanc-server.com/users/anonymization.html#splitting',
      operationId: 'postStudiesByIdSplit',
    },
  })
  .get('/studies/:id/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: StudiesModel.getStudiesByIdStatisticsParams,
    response: { 200: StudiesModel.getStudiesByIdStatisticsResponse200 },
    detail: {
      tags: ['Studies'],
      summary: 'Get study statistics',
      description: 'Get statistics about the given study',
      operationId: 'getStudiesByIdStatistics',
    },
  })
