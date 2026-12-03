import { Elysia, t } from 'elysia'
import { InstancesModel } from './model'

export const instances = new Elysia()
  .get('/instances', ({ query }) => { throw new Error('Not implemented') }, {
    query: InstancesModel.getInstancesQuery,
    response: { 200: InstancesModel.getInstancesResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'List the available instances',
      description: 'List the Orthanc identifiers of all the available DICOM instances',
      operationId: 'getInstances',
    },
  })
  .post('/instances', () => { throw new Error('Not implemented') }, {
    response: { 200: InstancesModel.postInstancesResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Upload DICOM instances',
      description: 'Upload DICOM instances',
      operationId: 'postInstances',
    },
  })
  .get('/instances/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdParams,
    query: InstancesModel.getInstancesByIdQuery,
    response: { 200: InstancesModel.getInstancesByIdResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Get information about some instance',
      description:
        'Get detailed information about the DICOM instance whose Orthanc identifier is provided in the URL',
      operationId: 'getInstancesById',
    },
  })
  .delete('/instances/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.deleteInstancesByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Delete some instance',
      description: 'Delete the DICOM instance whose Orthanc identifier is provided in the URL',
      operationId: 'deleteInstancesById',
    },
  })
  .post('/instances/:id/anonymize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.postInstancesByIdAnonymizeParams,
    body: InstancesModel.postInstancesByIdAnonymizeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Anonymize instance',
      description:
        'Download an anonymized version of the DICOM instance whose Orthanc identifier is provided in the URL: https://book.orthanc-server.com/users/anonymization.html#anonymization-of-a-single-instance',
      operationId: 'postInstancesByIdAnonymize',
    },
  })
  .get('/instances/:id/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdAttachmentsParams,
    query: InstancesModel.getInstancesByIdAttachmentsQuery,
    response: { 200: InstancesModel.getInstancesByIdAttachmentsResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'List attachments',
      description: 'Get the list of attachments that are associated with the given instance',
      operationId: 'getInstancesByIdAttachments',
    },
  })
  .get('/instances/:id/attachments/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdAttachmentsByNameParams,
    headers: InstancesModel.getInstancesByIdAttachmentsByNameHeaders,
    response: { 200: InstancesModel.getInstancesByIdAttachmentsByNameResponse200 },
    detail: {
      tags: ['Other'],
      summary: 'List operations on attachments',
      description:
        'Get the list of the operations that are available for attachments associated with the given instance',
      operationId: 'getInstancesByIdAttachmentsByName',
    },
  })
  .put('/instances/:id/attachments/:name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.putInstancesByIdAttachmentsByNameParams,
    headers: InstancesModel.putInstancesByIdAttachmentsByNameHeaders,
    body: InstancesModel.putInstancesByIdAttachmentsByNameBody,
    response: { 200: InstancesModel.putInstancesByIdAttachmentsByNameResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Set attachment',
      description:
        'Attach a file to the given DICOM instance. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
      operationId: 'putInstancesByIdAttachmentsByName',
    },
  })
  .delete('/instances/:id/attachments/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.deleteInstancesByIdAttachmentsByNameParams,
    headers: InstancesModel.deleteInstancesByIdAttachmentsByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Delete attachment',
      description:
        'Delete an attachment associated with the given DICOM instance. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
      operationId: 'deleteInstancesByIdAttachmentsByName',
    },
  })
  .post('/instances/:id/attachments/:name/compress', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.postInstancesByIdAttachmentsByNameCompressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Compress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
      operationId: 'postInstancesByIdAttachmentsByNameCompress',
    },
  })
  .get('/instances/:id/attachments/:name/compressed-data', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdAttachmentsByNameCompressedDataParams,
    headers: InstancesModel.getInstancesByIdAttachmentsByNameCompressedDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Get attachment (no decompression)',
      description:
        'Get the (binary) content of one attachment associated with the given instance. The attachment will not be decompressed if `StorageCompression` is `true`.',
      operationId: 'getInstancesByIdAttachmentsByNameCompressedData',
    },
  })
  .get('/instances/:id/attachments/:name/compressed-md5', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdAttachmentsByNameCompressedMd5Params,
    headers: InstancesModel.getInstancesByIdAttachmentsByNameCompressedMd5Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Get MD5 of attachment on disk',
      description:
        'Get the MD5 hash of one attachment associated with the given instance, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
      operationId: 'getInstancesByIdAttachmentsByNameCompressedMd5',
    },
  })
  .get('/instances/:id/attachments/:name/compressed-size', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdAttachmentsByNameCompressedSizeParams,
    headers: InstancesModel.getInstancesByIdAttachmentsByNameCompressedSizeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Get size of attachment on disk',
      description:
        'Get the size of one attachment associated with the given instance, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
      operationId: 'getInstancesByIdAttachmentsByNameCompressedSize',
    },
  })
  .get('/instances/:id/attachments/:name/data', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdAttachmentsByNameDataParams,
    headers: InstancesModel.getInstancesByIdAttachmentsByNameDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Get attachment',
      description: 'Get the (binary) content of one attachment associated with the given instance',
      operationId: 'getInstancesByIdAttachmentsByNameData',
    },
  })
  .get('/instances/:id/attachments/:name/info', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdAttachmentsByNameInfoParams,
    headers: InstancesModel.getInstancesByIdAttachmentsByNameInfoHeaders,
    response: { 200: InstancesModel.getInstancesByIdAttachmentsByNameInfoResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Get info about the attachment',
      description:
        'Get all the information about the attachment associated with the given instance',
      operationId: 'getInstancesByIdAttachmentsByNameInfo',
    },
  })
  .get('/instances/:id/attachments/:name/is-compressed', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdAttachmentsByNameIsCompressedParams,
    headers: InstancesModel.getInstancesByIdAttachmentsByNameIsCompressedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Is attachment compressed?',
      description: 'Test whether the attachment has been stored as a compressed file on the disk.',
      operationId: 'getInstancesByIdAttachmentsByNameIsCompressed',
    },
  })
  .get('/instances/:id/attachments/:name/md5', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdAttachmentsByNameMd5Params,
    headers: InstancesModel.getInstancesByIdAttachmentsByNameMd5Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Get MD5 of attachment',
      description: 'Get the MD5 hash of one attachment associated with the given instance',
      operationId: 'getInstancesByIdAttachmentsByNameMd5',
    },
  })
  .get('/instances/:id/attachments/:name/size', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdAttachmentsByNameSizeParams,
    headers: InstancesModel.getInstancesByIdAttachmentsByNameSizeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Get size of attachment',
      description: 'Get the size of one attachment associated with the given instance',
      operationId: 'getInstancesByIdAttachmentsByNameSize',
    },
  })
  .post('/instances/:id/attachments/:name/uncompress', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.postInstancesByIdAttachmentsByNameUncompressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Uncompress attachment',
      description: 'Change the compression scheme that is used to store an attachment.',
      operationId: 'postInstancesByIdAttachmentsByNameUncompress',
    },
  })
  .post('/instances/:id/attachments/:name/verify-md5', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.postInstancesByIdAttachmentsByNameVerifyMd5Params,
    response: { 200: InstancesModel.postInstancesByIdAttachmentsByNameVerifyMd5Response200 },
    detail: {
      tags: ['Instances'],
      summary: 'Verify attachment',
      description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
      operationId: 'postInstancesByIdAttachmentsByNameVerifyMd5',
    },
  })
  .get('/instances/:id/content', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdContentParams,
    query: InstancesModel.getInstancesByIdContentQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Get raw tag',
      description: 'Get the raw content of one DICOM tag in the hierarchy of DICOM dataset',
      operationId: 'getInstancesByIdContent',
    },
  })
  .post('/instances/:id/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.postInstancesByIdExportParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Write DICOM onto filesystem',
      description: 'Write the DICOM file onto the filesystem where Orthanc is running',
      operationId: 'postInstancesByIdExport',
    },
  })
  .get('/instances/:id/file', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFileParams,
    headers: InstancesModel.getInstancesByIdFileHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Download DICOM',
      description: 'Download one DICOM instance',
      operationId: 'getInstancesByIdFile',
    },
  })
  .get('/instances/:id/frames', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFramesParams,
    response: { 200: InstancesModel.getInstancesByIdFramesResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'List available frames',
      description: 'List the frames that are available in the DICOM instance of interest',
      operationId: 'getInstancesByIdFrames',
    },
  })
  .get('/instances/:id/frames/:frame', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFramesByFrameParams,
    response: { 200: InstancesModel.getInstancesByIdFramesByFrameResponse200 },
    detail: {
      tags: ['Other'],
      summary: 'List operations',
      description: 'List the available operations under URI `/instances/{id}/frames/{frame}/`',
      operationId: 'getInstancesByIdFramesByFrame',
    },
  })
  .get('/instances/:id/frames/:frame/image-int16', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFramesByFrameImageInt16Params,
    query: InstancesModel.getInstancesByIdFramesByFrameImageInt16Query,
    headers: InstancesModel.getInstancesByIdFramesByFrameImageInt16Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode a frame (int16)',
      description:
        "Decode one frame of interest from the given DICOM instance. Pixels of grayscale images are truncated to the [-32768,32767] range. Negative values must be interpreted according to two's complement.",
      operationId: 'getInstancesByIdFramesByFrameImageInt16',
    },
  })
  .get('/instances/:id/frames/:frame/image-uint16', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFramesByFrameImageUint16Params,
    query: InstancesModel.getInstancesByIdFramesByFrameImageUint16Query,
    headers: InstancesModel.getInstancesByIdFramesByFrameImageUint16Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode a frame (uint16)',
      description:
        'Decode one frame of interest from the given DICOM instance. Pixels of grayscale images are truncated to the [0,65535] range.',
      operationId: 'getInstancesByIdFramesByFrameImageUint16',
    },
  })
  .get('/instances/:id/frames/:frame/image-uint8', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFramesByFrameImageUint8Params,
    query: InstancesModel.getInstancesByIdFramesByFrameImageUint8Query,
    headers: InstancesModel.getInstancesByIdFramesByFrameImageUint8Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode a frame (uint8)',
      description:
        'Decode one frame of interest from the given DICOM instance. Pixels of grayscale images are truncated to the [0,255] range.',
      operationId: 'getInstancesByIdFramesByFrameImageUint8',
    },
  })
  .get('/instances/:id/frames/:frame/matlab', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFramesByFrameMatlabParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode frame for Matlab',
      description:
        'Decode one frame of interest from the given DICOM instance, and export this frame as a Octave/Matlab matrix to be imported with `eval()`: https://book.orthanc-server.com/faq/matlab.html',
      operationId: 'getInstancesByIdFramesByFrameMatlab',
    },
  })
  .get('/instances/:id/frames/:frame/numpy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFramesByFrameNumpyParams,
    query: InstancesModel.getInstancesByIdFramesByFrameNumpyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode frame for numpy',
      description:
        'Decode one frame of interest from the given DICOM instance, for use with numpy in Python. The numpy array has 3 dimensions: (height, width, color channel).',
      operationId: 'getInstancesByIdFramesByFrameNumpy',
    },
  })
  .get('/instances/:id/frames/:frame/preview', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFramesByFramePreviewParams,
    query: InstancesModel.getInstancesByIdFramesByFramePreviewQuery,
    headers: InstancesModel.getInstancesByIdFramesByFramePreviewHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode a frame (preview)',
      description:
        'Decode one frame of interest from the given DICOM instance. The full dynamic range of grayscale images is rescaled to the [0,255] range.',
      operationId: 'getInstancesByIdFramesByFramePreview',
    },
  })
  .get('/instances/:id/frames/:frame/raw', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFramesByFrameRawParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Access raw frame',
      description:
        'Access the raw content of one individual frame of the DICOM instance of interest, bypassing image decoding. This is notably useful to access the source files in compressed transfer syntaxes.',
      operationId: 'getInstancesByIdFramesByFrameRaw',
    },
  })
  .get('/instances/:id/frames/:frame/raw.gz', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFramesByFrameRawGzParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Access raw frame (compressed)',
      description:
        'Access the raw content of one individual frame of the DICOM instance of interest, bypassing image decoding. This is notably useful to access the source files in compressed transfer syntaxes. The image is compressed using gzip',
      operationId: 'getInstancesByIdFramesByFrameRaw.gz',
    },
  })
  .get('/instances/:id/frames/:frame/rendered', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdFramesByFrameRenderedParams,
    query: InstancesModel.getInstancesByIdFramesByFrameRenderedQuery,
    headers: InstancesModel.getInstancesByIdFramesByFrameRenderedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Render a frame',
      description:
        'Render one frame of interest from the given DICOM instance. This function takes scaling into account (`RescaleSlope` and `RescaleIntercept` tags), as well as the default windowing stored in the DICOM file (`WindowCenter` and `WindowWidth`tags), and can be used to resize the resulting image. Color images are not affected by windowing.',
      operationId: 'getInstancesByIdFramesByFrameRendered',
    },
  })
  .get('/instances/:id/header', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdHeaderParams,
    query: InstancesModel.getInstancesByIdHeaderQuery,
    response: { 200: InstancesModel.getInstancesByIdHeaderResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Get DICOM meta-header',
      description:
        'Get the DICOM tags in the meta-header of the DICOM instance. By default, the `full` format is used, which combines hexadecimal tags with human-readable description.',
      operationId: 'getInstancesByIdHeader',
    },
  })
  .get('/instances/:id/image-int16', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdImageInt16Params,
    query: InstancesModel.getInstancesByIdImageInt16Query,
    headers: InstancesModel.getInstancesByIdImageInt16Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode an image (int16)',
      description:
        "Decode the first frame of the given DICOM instance. Pixels of grayscale images are truncated to the [-32768,32767] range. Negative values must be interpreted according to two's complement.",
      operationId: 'getInstancesByIdImageInt16',
    },
  })
  .get('/instances/:id/image-uint16', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdImageUint16Params,
    query: InstancesModel.getInstancesByIdImageUint16Query,
    headers: InstancesModel.getInstancesByIdImageUint16Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode an image (uint16)',
      description:
        'Decode the first frame of the given DICOM instance. Pixels of grayscale images are truncated to the [0,65535] range.',
      operationId: 'getInstancesByIdImageUint16',
    },
  })
  .get('/instances/:id/image-uint8', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdImageUint8Params,
    query: InstancesModel.getInstancesByIdImageUint8Query,
    headers: InstancesModel.getInstancesByIdImageUint8Headers,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode an image (uint8)',
      description:
        'Decode the first frame of the given DICOM instance. Pixels of grayscale images are truncated to the [0,255] range.',
      operationId: 'getInstancesByIdImageUint8',
    },
  })
  .get('/instances/:id/matlab', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdMatlabParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode frame for Matlab',
      description:
        'Decode the first frame of the given DICOM instance., and export this frame as a Octave/Matlab matrix to be imported with `eval()`: https://book.orthanc-server.com/faq/matlab.html',
      operationId: 'getInstancesByIdMatlab',
    },
  })
  .get('/instances/:id/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdMetadataParams,
    query: InstancesModel.getInstancesByIdMetadataQuery,
    response: { 200: InstancesModel.getInstancesByIdMetadataResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'List metadata',
      description: 'Get the list of metadata that are associated with the given instance',
      operationId: 'getInstancesByIdMetadata',
    },
  })
  .get('/instances/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdMetadataByNameParams,
    headers: InstancesModel.getInstancesByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Get metadata',
      description: 'Get the value of a metadata that is associated with the given instance',
      operationId: 'getInstancesByIdMetadataByName',
    },
  })
  .put('/instances/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.putInstancesByIdMetadataByNameParams,
    headers: InstancesModel.putInstancesByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Set metadata',
      description:
        'Set the value of some metadata in the given DICOM instance. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
      operationId: 'putInstancesByIdMetadataByName',
    },
  })
  .delete('/instances/:id/metadata/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.deleteInstancesByIdMetadataByNameParams,
    headers: InstancesModel.deleteInstancesByIdMetadataByNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Delete metadata',
      description:
        'Delete some metadata associated with the given DICOM instance. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
      operationId: 'deleteInstancesByIdMetadataByName',
    },
  })
  .post('/instances/:id/modify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.postInstancesByIdModifyParams,
    body: InstancesModel.postInstancesByIdModifyBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Modify instance',
      description:
        'Download a modified version of the DICOM instance whose Orthanc identifier is provided in the URL: https://book.orthanc-server.com/users/anonymization.html#modification-of-a-single-instance',
      operationId: 'postInstancesByIdModify',
    },
  })
  .get('/instances/:id/module', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdModuleParams,
    query: InstancesModel.getInstancesByIdModuleQuery,
    response: { 200: InstancesModel.getInstancesByIdModuleResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Get instance module',
      description:
        'Get the instance module of the DICOM instance whose Orthanc identifier is provided in the URL',
      operationId: 'getInstancesByIdModule',
    },
  })
  .get('/instances/:id/numpy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdNumpyParams,
    query: InstancesModel.getInstancesByIdNumpyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode instance for numpy',
      description:
        'Decode the given DICOM instance, for use with numpy in Python. The numpy array has 4 dimensions: (frame, height, width, color channel).',
      operationId: 'getInstancesByIdNumpy',
    },
  })
  .get('/instances/:id/patient', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdPatientParams,
    query: InstancesModel.getInstancesByIdPatientQuery,
    response: { 200: InstancesModel.getInstancesByIdPatientResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Get parent patient',
      description:
        'Get detailed information about the parent patient of the DICOM instance whose Orthanc identifier is provided in the URL',
      operationId: 'getInstancesByIdPatient',
    },
  })
  .get('/instances/:id/pdf', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdPdfParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Get embedded PDF',
      description:
        "Get the PDF file that is embedded in one DICOM instance. If the DICOM instance doesn't contain the `EncapsulatedDocument` tag or if the `MIMETypeOfEncapsulatedDocument` tag doesn't correspond to the PDF type, a `404` HTTP error is raised.",
      operationId: 'getInstancesByIdPdf',
    },
  })
  .get('/instances/:id/preview', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdPreviewParams,
    query: InstancesModel.getInstancesByIdPreviewQuery,
    headers: InstancesModel.getInstancesByIdPreviewHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Decode an image (preview)',
      description:
        'Decode the first frame of the given DICOM instance. The full dynamic range of grayscale images is rescaled to the [0,255] range.',
      operationId: 'getInstancesByIdPreview',
    },
  })
  .post('/instances/:id/reconstruct', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.postInstancesByIdReconstructParams,
    body: InstancesModel.postInstancesByIdReconstructBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Reconstruct tags & optionally files of instance',
      description:
        'Reconstruct the main DICOM tags in DB of the instance whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
      operationId: 'postInstancesByIdReconstruct',
    },
  })
  .get('/instances/:id/rendered', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdRenderedParams,
    query: InstancesModel.getInstancesByIdRenderedQuery,
    headers: InstancesModel.getInstancesByIdRenderedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Instances'],
      summary: 'Render an image',
      description:
        'Render the first frame of the given DICOM instance. This function takes scaling into account (`RescaleSlope` and `RescaleIntercept` tags), as well as the default windowing stored in the DICOM file (`WindowCenter` and `WindowWidth`tags), and can be used to resize the resulting image. Color images are not affected by windowing.',
      operationId: 'getInstancesByIdRendered',
    },
  })
  .get('/instances/:id/series', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdSeriesParams,
    query: InstancesModel.getInstancesByIdSeriesQuery,
    response: { 200: InstancesModel.getInstancesByIdSeriesResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Get parent series',
      description:
        'Get detailed information about the parent series of the DICOM instance whose Orthanc identifier is provided in the URL',
      operationId: 'getInstancesByIdSeries',
    },
  })
  .get('/instances/:id/simplified-tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdSimplifiedTagsParams,
    query: InstancesModel.getInstancesByIdSimplifiedTagsQuery,
    response: { 200: InstancesModel.getInstancesByIdSimplifiedTagsResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Get human-readable tags',
      description:
        'Get the DICOM tags in human-readable format (same as the `/instances/{id}/tags?simplify` route)',
      operationId: 'getInstancesByIdSimplifiedTags',
    },
  })
  .get('/instances/:id/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdStatisticsParams,
    response: { 200: InstancesModel.getInstancesByIdStatisticsResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Get instance statistics',
      description: 'Get statistics about the given instance',
      operationId: 'getInstancesByIdStatistics',
    },
  })
  .get('/instances/:id/study', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdStudyParams,
    query: InstancesModel.getInstancesByIdStudyQuery,
    response: { 200: InstancesModel.getInstancesByIdStudyResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Get parent study',
      description:
        'Get detailed information about the parent study of the DICOM instance whose Orthanc identifier is provided in the URL',
      operationId: 'getInstancesByIdStudy',
    },
  })
  .get('/instances/:id/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstancesModel.getInstancesByIdTagsParams,
    query: InstancesModel.getInstancesByIdTagsQuery,
    response: { 200: InstancesModel.getInstancesByIdTagsResponse200 },
    detail: {
      tags: ['Instances'],
      summary: 'Get DICOM tags',
      description:
        'Get the DICOM tags in the specified format. By default, the `full` format is used, which combines hexadecimal tags with human-readable description.',
      operationId: 'getInstancesByIdTags',
    },
  })
