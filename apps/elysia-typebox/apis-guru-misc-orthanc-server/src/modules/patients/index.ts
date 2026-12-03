import { Elysia, t } from 'elysia'
import { PatientsModel } from './model'

export const patients = new Elysia()
  .get('/patients', ({ query }) => { throw new Error('Not implemented') }, {
    query: PatientsModel.getPatientsQuery,
    response: { 200: PatientsModel.getPatientsResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'List the available patients',
      description: 'List the Orthanc identifiers of all the available DICOM patients',
      operationId: 'getPatients',
    },
  })
  .get('/patients/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdParams,
    query: PatientsModel.getPatientsByIdQuery,
    response: { 200: PatientsModel.getPatientsByIdResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Get information about some patient',
      description:
        'Get detailed information about the DICOM patient whose Orthanc identifier is provided in the URL',
      operationId: 'getPatientsById',
    },
  })
  .delete('/patients/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.deletePatientsByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Delete some patient',
      description: 'Delete the DICOM patient whose Orthanc identifier is provided in the URL',
      operationId: 'deletePatientsById',
    },
  })
  .post('/patients/:id/anonymize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.postPatientsByIdAnonymizeParams,
    body: PatientsModel.postPatientsByIdAnonymizeBody,
    response: { 200: PatientsModel.postPatientsByIdAnonymizeResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Anonymize patient',
      description:
        'Start a job that will anonymize all the DICOM instances within the patient whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new patient, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#anonymization-of-patients-studies-or-series',
      operationId: 'postPatientsByIdAnonymize',
    },
  })
  .get('/patients/:id/archive', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdArchiveParams,
    query: PatientsModel.getPatientsByIdArchiveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Create ZIP archive',
      description:
        'Synchronously create a ZIP archive containing the DICOM patient whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
      operationId: 'getPatientsByIdArchive',
    },
  })
  .post('/patients/:id/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.postPatientsByIdArchiveParams,
    body: PatientsModel.postPatientsByIdArchiveBody,
    response: { 200: PatientsModel.postPatientsByIdArchiveResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Create ZIP archive',
      description:
        'Create a ZIP archive containing the DICOM patient whose Orthanc identifier is provided in the URL',
      operationId: 'postPatientsByIdArchive',
    },
  })
  .get('/patients/:id/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdAttachmentsParams,
    query: PatientsModel.getPatientsByIdAttachmentsQuery,
    response: { 200: PatientsModel.getPatientsByIdAttachmentsResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'List attachments',
      description: 'Get the list of attachments that are associated with the given patient',
      operationId: 'getPatientsByIdAttachments',
    },
  })
  .get('/patients/:id/attachments/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdAttachmentsByNameParams,
    headers: PatientsModel.getPatientsByIdAttachmentsByNameHeaders,
    response: { 200: PatientsModel.getPatientsByIdAttachmentsByNameResponse200 },
    detail: {
      tags: ['Other'],
      summary: 'List operations on attachments',
      description:
        'Get the list of the operations that are available for attachments associated with the given patient',
      operationId: 'getPatientsByIdAttachmentsByName',
    },
  })
  .put('/patients/:id/attachments/:name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.putPatientsByIdAttachmentsByNameParams,
    headers: PatientsModel.putPatientsByIdAttachmentsByNameHeaders,
    body: PatientsModel.putPatientsByIdAttachmentsByNameBody,
    response: { 200: PatientsModel.putPatientsByIdAttachmentsByNameResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Set attachment',
      description:
        'Attach a file to the given DICOM patient. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
      operationId: 'putPatientsByIdAttachmentsByName',
    },
  })
  .delete('/patients/:id/attachments/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.deletePatientsByIdAttachmentsByNameParams,
    headers: PatientsModel.deletePatientsByIdAttachmentsByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Delete attachment',
      description:
        'Delete an attachment associated with the given DICOM patient. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
      operationId: 'deletePatientsByIdAttachmentsByName',
    },
  })
  .post('/patients/:id/attachments/:name/compress', ({ params }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.postPatientsByIdAttachmentsByNameCompressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Compress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
      operationId: 'postPatientsByIdAttachmentsByNameCompress',
    },
  })
  .get('/patients/:id/attachments/:name/compressed-data', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdAttachmentsByNameCompressedDataParams,
    headers: PatientsModel.getPatientsByIdAttachmentsByNameCompressedDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Get attachment (no decompression)',
      description:
        'Get the (binary) content of one attachment associated with the given patient. The attachment will not be decompressed if `StorageCompression` is `true`.',
      operationId: 'getPatientsByIdAttachmentsByNameCompressedData',
    },
  })
  .get('/patients/:id/attachments/:name/compressed-md5', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdAttachmentsByNameCompressedMd5Params,
    headers: PatientsModel.getPatientsByIdAttachmentsByNameCompressedMd5Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Get MD5 of attachment on disk',
      description:
        'Get the MD5 hash of one attachment associated with the given patient, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
      operationId: 'getPatientsByIdAttachmentsByNameCompressedMd5',
    },
  })
  .get('/patients/:id/attachments/:name/compressed-size', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdAttachmentsByNameCompressedSizeParams,
    headers: PatientsModel.getPatientsByIdAttachmentsByNameCompressedSizeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Get size of attachment on disk',
      description:
        'Get the size of one attachment associated with the given patient, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
      operationId: 'getPatientsByIdAttachmentsByNameCompressedSize',
    },
  })
  .get('/patients/:id/attachments/:name/data', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdAttachmentsByNameDataParams,
    headers: PatientsModel.getPatientsByIdAttachmentsByNameDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Get attachment',
      description: 'Get the (binary) content of one attachment associated with the given patient',
      operationId: 'getPatientsByIdAttachmentsByNameData',
    },
  })
  .get('/patients/:id/attachments/:name/info', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdAttachmentsByNameInfoParams,
    headers: PatientsModel.getPatientsByIdAttachmentsByNameInfoHeaders,
    response: { 200: PatientsModel.getPatientsByIdAttachmentsByNameInfoResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Get info about the attachment',
      description: 'Get all the information about the attachment associated with the given patient',
      operationId: 'getPatientsByIdAttachmentsByNameInfo',
    },
  })
  .get('/patients/:id/attachments/:name/is-compressed', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdAttachmentsByNameIsCompressedParams,
    headers: PatientsModel.getPatientsByIdAttachmentsByNameIsCompressedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Is attachment compressed?',
      description: 'Test whether the attachment has been stored as a compressed file on the disk.',
      operationId: 'getPatientsByIdAttachmentsByNameIsCompressed',
    },
  })
  .get('/patients/:id/attachments/:name/md5', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdAttachmentsByNameMd5Params,
    headers: PatientsModel.getPatientsByIdAttachmentsByNameMd5Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Get MD5 of attachment',
      description: 'Get the MD5 hash of one attachment associated with the given patient',
      operationId: 'getPatientsByIdAttachmentsByNameMd5',
    },
  })
  .get('/patients/:id/attachments/:name/size', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdAttachmentsByNameSizeParams,
    headers: PatientsModel.getPatientsByIdAttachmentsByNameSizeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Get size of attachment',
      description: 'Get the size of one attachment associated with the given patient',
      operationId: 'getPatientsByIdAttachmentsByNameSize',
    },
  })
  .post('/patients/:id/attachments/:name/uncompress', ({ params }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.postPatientsByIdAttachmentsByNameUncompressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Uncompress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
      operationId: 'postPatientsByIdAttachmentsByNameUncompress',
    },
  })
  .post('/patients/:id/attachments/:name/verify-md5', ({ params }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.postPatientsByIdAttachmentsByNameVerifyMd5Params,
    response: { 200: PatientsModel.postPatientsByIdAttachmentsByNameVerifyMd5Response200 },
    detail: {
      tags: ['Patients'],
      summary: 'Verify attachment',
      description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
      operationId: 'postPatientsByIdAttachmentsByNameVerifyMd5',
    },
  })
  .get('/patients/:id/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdInstancesParams,
    query: PatientsModel.getPatientsByIdInstancesQuery,
    response: { 200: PatientsModel.getPatientsByIdInstancesResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Get child instances',
      description:
        'Get detailed information about the child instances of the DICOM patient whose Orthanc identifier is provided in the URL',
      operationId: 'getPatientsByIdInstances',
    },
  })
  .get('/patients/:id/instances-tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdInstancesTagsParams,
    query: PatientsModel.getPatientsByIdInstancesTagsQuery,
    response: { 200: PatientsModel.getPatientsByIdInstancesTagsResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Get tags of instances',
      description:
        'Get the tags of all the child instances of the DICOM patient whose Orthanc identifier is provided in the URL',
      operationId: 'getPatientsByIdInstancesTags',
    },
  })
  .get('/patients/:id/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdMediaParams,
    query: PatientsModel.getPatientsByIdMediaQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Create DICOMDIR media',
      description:
        'Synchronously create a DICOMDIR media containing the DICOM patient whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
      operationId: 'getPatientsByIdMedia',
    },
  })
  .post('/patients/:id/media', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.postPatientsByIdMediaParams,
    body: PatientsModel.postPatientsByIdMediaBody,
    response: { 200: PatientsModel.postPatientsByIdMediaResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Create DICOMDIR media',
      description:
        'Create a DICOMDIR media containing the DICOM patient whose Orthanc identifier is provided in the URL',
      operationId: 'postPatientsByIdMedia',
    },
  })
  .get('/patients/:id/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdMetadataParams,
    query: PatientsModel.getPatientsByIdMetadataQuery,
    response: { 200: PatientsModel.getPatientsByIdMetadataResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'List metadata',
      description: 'Get the list of metadata that are associated with the given patient',
      operationId: 'getPatientsByIdMetadata',
    },
  })
  .get('/patients/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdMetadataByNameParams,
    headers: PatientsModel.getPatientsByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Get metadata',
      description: 'Get the value of a metadata that is associated with the given patient',
      operationId: 'getPatientsByIdMetadataByName',
    },
  })
  .put('/patients/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.putPatientsByIdMetadataByNameParams,
    headers: PatientsModel.putPatientsByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Set metadata',
      description:
        'Set the value of some metadata in the given DICOM patient. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
      operationId: 'putPatientsByIdMetadataByName',
    },
  })
  .delete('/patients/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.deletePatientsByIdMetadataByNameParams,
    headers: PatientsModel.deletePatientsByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Delete metadata',
      description:
        'Delete some metadata associated with the given DICOM patient. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
      operationId: 'deletePatientsByIdMetadataByName',
    },
  })
  .post('/patients/:id/modify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.postPatientsByIdModifyParams,
    body: PatientsModel.postPatientsByIdModifyBody,
    response: { 200: PatientsModel.postPatientsByIdModifyResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Modify patient',
      description:
        'Start a job that will modify all the DICOM instances within the patient whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new patient, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#modification-of-studies-or-series',
      operationId: 'postPatientsByIdModify',
    },
  })
  .get('/patients/:id/module', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdModuleParams,
    query: PatientsModel.getPatientsByIdModuleQuery,
    response: { 200: PatientsModel.getPatientsByIdModuleResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Get patient module',
      description:
        'Get the patient module of the DICOM patient whose Orthanc identifier is provided in the URL',
      operationId: 'getPatientsByIdModule',
    },
  })
  .get('/patients/:id/protected', ({ params }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdProtectedParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Is the patient protected against recycling?',
      description: 'Is the patient protected against recycling?',
      operationId: 'getPatientsByIdProtected',
    },
  })
  .put('/patients/:id/protected', ({ params }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.putPatientsByIdProtectedParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Protect one patient against recycling',
      description: 'Check out configuration options `MaximumStorageSize` and `MaximumPatientCount`',
      operationId: 'putPatientsByIdProtected',
    },
  })
  .post('/patients/:id/reconstruct', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.postPatientsByIdReconstructParams,
    body: PatientsModel.postPatientsByIdReconstructBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Patients'],
      summary: 'Reconstruct tags & optionally files of patient',
      description:
        'Reconstruct the main DICOM tags in DB of the patient whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
      operationId: 'postPatientsByIdReconstruct',
    },
  })
  .get('/patients/:id/series', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdSeriesParams,
    query: PatientsModel.getPatientsByIdSeriesQuery,
    response: { 200: PatientsModel.getPatientsByIdSeriesResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Get child series',
      description:
        'Get detailed information about the child series of the DICOM patient whose Orthanc identifier is provided in the URL',
      operationId: 'getPatientsByIdSeries',
    },
  })
  .get('/patients/:id/shared-tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdSharedTagsParams,
    query: PatientsModel.getPatientsByIdSharedTagsQuery,
    response: { 200: PatientsModel.getPatientsByIdSharedTagsResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Get shared tags',
      description:
        'Extract the DICOM tags whose value is constant across all the child instances of the DICOM patient whose Orthanc identifier is provided in the URL',
      operationId: 'getPatientsByIdSharedTags',
    },
  })
  .get('/patients/:id/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdStatisticsParams,
    response: { 200: PatientsModel.getPatientsByIdStatisticsResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Get patient statistics',
      description: 'Get statistics about the given patient',
      operationId: 'getPatientsByIdStatistics',
    },
  })
  .get('/patients/:id/studies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PatientsModel.getPatientsByIdStudiesParams,
    query: PatientsModel.getPatientsByIdStudiesQuery,
    response: { 200: PatientsModel.getPatientsByIdStudiesResponse200 },
    detail: {
      tags: ['Patients'],
      summary: 'Get child studies',
      description:
        'Get detailed information about the child studies of the DICOM patient whose Orthanc identifier is provided in the URL',
      operationId: 'getPatientsByIdStudies',
    },
  })
