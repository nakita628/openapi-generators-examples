import { t, type UnwrapSchema } from 'elysia'

export const InstancesModel = {
  getInstancesQuery: t.Object({
    expand: t.Optional(t.String()),
    full: t.Optional(t.Boolean()),
    limit: t.Optional(t.Number()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
    since: t.Optional(t.Number()),
  }),
  getInstancesResponse200: t.Unknown(),
  postInstancesResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'Orthanc identifier of the new instance' })),
      ParentPatient: t.Optional(
        t.String({ description: 'Orthanc identifier of the parent patient' }),
      ),
      ParentSeries: t.Optional(
        t.String({ description: 'Orthanc identifier of the parent series' }),
      ),
      ParentStudy: t.Optional(t.String({ description: 'Orthanc identifier of the parent study' })),
      Path: t.Optional(t.String({ description: 'Path to the new instance in the REST API' })),
      Status: t.Optional(
        t.String({
          description:
            'Can be `Success`, `AlreadyStored`, `Failure`, or `FilteredOut` (removed by some `NewInstanceFilter`)',
        }),
      ),
    },
    {
      example: {
        ID: '19816330-cb02e1cf-df3a8fe8-bf510623-ccefe9f5',
        ParentPatient: 'ef9d77db-eb3b2bef-9b31fd3e-bf42ae46-dbdb0cc3',
        ParentSeries: '3774320f-ccda46d8-69ee8641-9e791cbf-3ecbbcc6',
        ParentStudy: '66c8e41e-ac3a9029-0b85e42a-8195ee0a-92c2e62e',
        Path: '/instances/19816330-cb02e1cf-df3a8fe8-bf510623-ccefe9f5',
        Status: 'Success',
      },
      description:
        'Information about the uploaded instance, or list of information for each uploaded instance in the case of ZIP archive',
    },
  ),
  getInstancesByIdParams: t.Object({ id: t.String() }),
  getInstancesByIdQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getInstancesByIdResponse200: t.Unknown(),
  deleteInstancesByIdParams: t.Object({ id: t.String() }),
  postInstancesByIdAnonymizeParams: t.Object({ id: t.String() }),
  postInstancesByIdAnonymizeBody: t.Object(
    {
      DicomVersion: t.Optional(
        t.String({
          description:
            'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
        }),
      ),
      Force: t.Optional(
        t.Boolean({
          description:
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
        }),
      ),
      Keep: t.Optional(
        t.Array(t.String(), {
          description:
            'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
        }),
      ),
      KeepPrivateTags: t.Optional(
        t.Boolean({
          description: 'Keep the private tags from the DICOM instances (defaults to `false`)',
        }),
      ),
      KeepSource: t.Optional(
        t.Boolean({
          description:
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
        }),
      ),
      PrivateCreator: t.Optional(
        t.String({ description: 'The private creator to be used for private tags in `Replace`' }),
      ),
      Remove: t.Optional(
        t.Array(t.String(), {
          description:
            'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
        }),
      ),
      Replace: t.Optional(
        t.Object(
          {},
          {
            description:
              'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          },
        ),
      ),
      Transcode: t.Optional(
        t.String({
          description:
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        }),
      ),
    },
    { description: '' },
  ),
  getInstancesByIdAttachmentsParams: t.Object({ id: t.String() }),
  getInstancesByIdAttachmentsQuery: t.Object({ full: t.Optional(t.String()) }),
  getInstancesByIdAttachmentsResponse200: t.Unknown(),
  getInstancesByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  getInstancesByIdAttachmentsByNameHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getInstancesByIdAttachmentsByNameResponse200: t.Unknown(),
  putInstancesByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  putInstancesByIdAttachmentsByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  putInstancesByIdAttachmentsByNameBody: t.Unknown(),
  putInstancesByIdAttachmentsByNameResponse200: t.Unknown(),
  deleteInstancesByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  deleteInstancesByIdAttachmentsByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  postInstancesByIdAttachmentsByNameCompressParams: t.Object({ id: t.String(), name: t.String() }),
  getInstancesByIdAttachmentsByNameCompressedDataParams: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getInstancesByIdAttachmentsByNameCompressedDataHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getInstancesByIdAttachmentsByNameCompressedMd5Params: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getInstancesByIdAttachmentsByNameCompressedMd5Headers: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getInstancesByIdAttachmentsByNameCompressedSizeParams: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getInstancesByIdAttachmentsByNameCompressedSizeHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getInstancesByIdAttachmentsByNameDataParams: t.Object({ id: t.String(), name: t.String() }),
  getInstancesByIdAttachmentsByNameDataHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getInstancesByIdAttachmentsByNameInfoParams: t.Object({ id: t.String(), name: t.String() }),
  getInstancesByIdAttachmentsByNameInfoHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getInstancesByIdAttachmentsByNameInfoResponse200: t.Unknown(),
  getInstancesByIdAttachmentsByNameIsCompressedParams: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getInstancesByIdAttachmentsByNameIsCompressedHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getInstancesByIdAttachmentsByNameMd5Params: t.Object({ id: t.String(), name: t.String() }),
  getInstancesByIdAttachmentsByNameMd5Headers: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getInstancesByIdAttachmentsByNameSizeParams: t.Object({ id: t.String(), name: t.String() }),
  getInstancesByIdAttachmentsByNameSizeHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  postInstancesByIdAttachmentsByNameUncompressParams: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  postInstancesByIdAttachmentsByNameVerifyMd5Params: t.Object({ id: t.String(), name: t.String() }),
  postInstancesByIdAttachmentsByNameVerifyMd5Response200: t.Unknown(),
  getInstancesByIdContentParams: t.Object({ id: t.String() }),
  getInstancesByIdContentQuery: t.Object({ '...': t.String() }),
  postInstancesByIdExportParams: t.Object({ id: t.String() }),
  getInstancesByIdFileParams: t.Object({ id: t.String() }),
  getInstancesByIdFileHeaders: t.Object({ accept: t.Optional(t.String()) }),
  getInstancesByIdFramesParams: t.Object({ id: t.String() }),
  getInstancesByIdFramesResponse200: t.Unknown(),
  getInstancesByIdFramesByFrameParams: t.Object({ frame: t.String(), id: t.String() }),
  getInstancesByIdFramesByFrameResponse200: t.Unknown(),
  getInstancesByIdFramesByFrameImageInt16Params: t.Object({ frame: t.Number(), id: t.String() }),
  getInstancesByIdFramesByFrameImageInt16Query: t.Object({
    quality: t.Optional(t.Number()),
    returnUnsupportedImage: t.Optional(t.Boolean()),
  }),
  getInstancesByIdFramesByFrameImageInt16Headers: t.Object({ accept: t.Optional(t.String()) }),
  getInstancesByIdFramesByFrameImageUint16Params: t.Object({ frame: t.Number(), id: t.String() }),
  getInstancesByIdFramesByFrameImageUint16Query: t.Object({
    quality: t.Optional(t.Number()),
    returnUnsupportedImage: t.Optional(t.Boolean()),
  }),
  getInstancesByIdFramesByFrameImageUint16Headers: t.Object({ accept: t.Optional(t.String()) }),
  getInstancesByIdFramesByFrameImageUint8Params: t.Object({ frame: t.Number(), id: t.String() }),
  getInstancesByIdFramesByFrameImageUint8Query: t.Object({
    quality: t.Optional(t.Number()),
    returnUnsupportedImage: t.Optional(t.Boolean()),
  }),
  getInstancesByIdFramesByFrameImageUint8Headers: t.Object({ accept: t.Optional(t.String()) }),
  getInstancesByIdFramesByFrameMatlabParams: t.Object({ frame: t.Number(), id: t.String() }),
  getInstancesByIdFramesByFrameNumpyParams: t.Object({ frame: t.Number(), id: t.String() }),
  getInstancesByIdFramesByFrameNumpyQuery: t.Object({
    compress: t.Optional(t.Boolean()),
    rescale: t.Optional(t.Boolean()),
  }),
  getInstancesByIdFramesByFramePreviewParams: t.Object({ frame: t.Number(), id: t.String() }),
  getInstancesByIdFramesByFramePreviewQuery: t.Object({
    quality: t.Optional(t.Number()),
    returnUnsupportedImage: t.Optional(t.Boolean()),
  }),
  getInstancesByIdFramesByFramePreviewHeaders: t.Object({ accept: t.Optional(t.String()) }),
  getInstancesByIdFramesByFrameRawParams: t.Object({ frame: t.Number(), id: t.String() }),
  getInstancesByIdFramesByFrameRawGzParams: t.Object({ frame: t.Number(), id: t.String() }),
  getInstancesByIdFramesByFrameRenderedParams: t.Object({ frame: t.Number(), id: t.String() }),
  getInstancesByIdFramesByFrameRenderedQuery: t.Object({
    height: t.Optional(t.Number()),
    quality: t.Optional(t.Number()),
    returnUnsupportedImage: t.Optional(t.Boolean()),
    smooth: t.Optional(t.Boolean()),
    width: t.Optional(t.Number()),
    'window-center': t.Optional(t.Number()),
    'window-width': t.Optional(t.Number()),
  }),
  getInstancesByIdFramesByFrameRenderedHeaders: t.Object({ accept: t.Optional(t.String()) }),
  getInstancesByIdHeaderParams: t.Object({ id: t.String() }),
  getInstancesByIdHeaderQuery: t.Object({
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getInstancesByIdHeaderResponse200: t.Unknown(),
  getInstancesByIdImageInt16Params: t.Object({ id: t.String() }),
  getInstancesByIdImageInt16Query: t.Object({
    quality: t.Optional(t.Number()),
    returnUnsupportedImage: t.Optional(t.Boolean()),
  }),
  getInstancesByIdImageInt16Headers: t.Object({ accept: t.Optional(t.String()) }),
  getInstancesByIdImageUint16Params: t.Object({ id: t.String() }),
  getInstancesByIdImageUint16Query: t.Object({
    quality: t.Optional(t.Number()),
    returnUnsupportedImage: t.Optional(t.Boolean()),
  }),
  getInstancesByIdImageUint16Headers: t.Object({ accept: t.Optional(t.String()) }),
  getInstancesByIdImageUint8Params: t.Object({ id: t.String() }),
  getInstancesByIdImageUint8Query: t.Object({
    quality: t.Optional(t.Number()),
    returnUnsupportedImage: t.Optional(t.Boolean()),
  }),
  getInstancesByIdImageUint8Headers: t.Object({ accept: t.Optional(t.String()) }),
  getInstancesByIdMatlabParams: t.Object({ id: t.String() }),
  getInstancesByIdMetadataParams: t.Object({ id: t.String() }),
  getInstancesByIdMetadataQuery: t.Object({ expand: t.Optional(t.String()) }),
  getInstancesByIdMetadataResponse200: t.Unknown(),
  getInstancesByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  getInstancesByIdMetadataByNameHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  putInstancesByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  putInstancesByIdMetadataByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  deleteInstancesByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  deleteInstancesByIdMetadataByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  postInstancesByIdModifyParams: t.Object({ id: t.String() }),
  postInstancesByIdModifyBody: t.Object(
    {
      Force: t.Optional(
        t.Boolean({
          description:
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
        }),
      ),
      Keep: t.Optional(
        t.Array(t.String(), {
          description:
            'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
        }),
      ),
      KeepSource: t.Optional(
        t.Boolean({
          description:
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
        }),
      ),
      PrivateCreator: t.Optional(
        t.String({ description: 'The private creator to be used for private tags in `Replace`' }),
      ),
      Remove: t.Optional(
        t.Array(t.String(), {
          description:
            'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
        }),
      ),
      RemovePrivateTags: t.Optional(
        t.Boolean({
          description: 'Remove the private tags from the DICOM instances (defaults to `false`)',
        }),
      ),
      Replace: t.Optional(
        t.Object(
          {},
          {
            description:
              'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          },
        ),
      ),
      Transcode: t.Optional(
        t.String({
          description:
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        }),
      ),
    },
    { description: '' },
  ),
  getInstancesByIdModuleParams: t.Object({ id: t.String() }),
  getInstancesByIdModuleQuery: t.Object({
    'ignore-length': t.Optional(t.Array(t.String())),
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getInstancesByIdModuleResponse200: t.Unknown(),
  getInstancesByIdNumpyParams: t.Object({ id: t.String() }),
  getInstancesByIdNumpyQuery: t.Object({
    compress: t.Optional(t.Boolean()),
    rescale: t.Optional(t.Boolean()),
  }),
  getInstancesByIdPatientParams: t.Object({ id: t.String() }),
  getInstancesByIdPatientQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getInstancesByIdPatientResponse200: t.Unknown(),
  getInstancesByIdPdfParams: t.Object({ id: t.String() }),
  getInstancesByIdPreviewParams: t.Object({ id: t.String() }),
  getInstancesByIdPreviewQuery: t.Object({
    quality: t.Optional(t.Number()),
    returnUnsupportedImage: t.Optional(t.Boolean()),
  }),
  getInstancesByIdPreviewHeaders: t.Object({ accept: t.Optional(t.String()) }),
  postInstancesByIdReconstructParams: t.Object({ id: t.String() }),
  postInstancesByIdReconstructBody: t.Object(
    {
      ReconstructFiles: t.Optional(
        t.Boolean({
          description:
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        }),
      ),
    },
    { description: '' },
  ),
  getInstancesByIdRenderedParams: t.Object({ id: t.String() }),
  getInstancesByIdRenderedQuery: t.Object({
    height: t.Optional(t.Number()),
    quality: t.Optional(t.Number()),
    returnUnsupportedImage: t.Optional(t.Boolean()),
    smooth: t.Optional(t.Boolean()),
    width: t.Optional(t.Number()),
    'window-center': t.Optional(t.Number()),
    'window-width': t.Optional(t.Number()),
  }),
  getInstancesByIdRenderedHeaders: t.Object({ accept: t.Optional(t.String()) }),
  getInstancesByIdSeriesParams: t.Object({ id: t.String() }),
  getInstancesByIdSeriesQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getInstancesByIdSeriesResponse200: t.Unknown(),
  getInstancesByIdSimplifiedTagsParams: t.Object({ id: t.String() }),
  getInstancesByIdSimplifiedTagsQuery: t.Object({
    'ignore-length': t.Optional(t.Array(t.String())),
  }),
  getInstancesByIdSimplifiedTagsResponse200: t.Unknown(),
  getInstancesByIdStatisticsParams: t.Object({ id: t.String() }),
  getInstancesByIdStatisticsResponse200: t.Object(
    {
      DicomDiskSize: t.Optional(
        t.String({
          description:
            'Size on the disk of the DICOM instances associated with the instance, expressed in bytes',
        }),
      ),
      DicomDiskSizeMB: t.Optional(
        t.Number({
          description:
            'Size on the disk of the DICOM instances associated with the instance, expressed in megabytes (MB)',
        }),
      ),
      DicomUncompressedSize: t.Optional(
        t.String({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in bytes',
        }),
      ),
      DicomUncompressedSizeMB: t.Optional(
        t.Number({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in megabytes (MB)',
        }),
      ),
      DiskSize: t.Optional(
        t.String({
          description:
            'Size of the instance on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      DiskSizeMB: t.Optional(
        t.Number({ description: 'Size of the instance on the disk, expressed in megabytes (MB)' }),
      ),
      UncompressedSize: t.Optional(
        t.String({
          description:
            'Size of the instance after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      UncompressedSizeMB: t.Optional(
        t.Number({
          description:
            'Size of the instance after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
        }),
      ),
    },
    {
      example: {
        DicomDiskSize: '526744',
        DicomDiskSizeMB: 0,
        DicomUncompressedSize: '526744',
        DicomUncompressedSizeMB: 0,
        DiskSize: '539420',
        DiskSizeMB: 0,
        UncompressedSize: '539420',
        UncompressedSizeMB: 0,
      },
      description: '',
    },
  ),
  getInstancesByIdStudyParams: t.Object({ id: t.String() }),
  getInstancesByIdStudyQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getInstancesByIdStudyResponse200: t.Unknown(),
  getInstancesByIdTagsParams: t.Object({ id: t.String() }),
  getInstancesByIdTagsQuery: t.Object({
    'ignore-length': t.Optional(t.Array(t.String())),
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getInstancesByIdTagsResponse200: t.Unknown(),
} as const

export type InstancesModel = {
  [k in keyof typeof InstancesModel]: UnwrapSchema<(typeof InstancesModel)[k]>
}
