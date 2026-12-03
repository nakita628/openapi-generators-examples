import { t, type UnwrapSchema } from 'elysia'

export const StudiesModel = {
  getStudiesQuery: t.Object({
    expand: t.Optional(t.String()),
    full: t.Optional(t.Boolean()),
    limit: t.Optional(t.Number()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
    since: t.Optional(t.Number()),
  }),
  getStudiesResponse200: t.Unknown(),
  getStudiesByIdParams: t.Object({ id: t.String() }),
  getStudiesByIdQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getStudiesByIdResponse200: t.Unknown(),
  deleteStudiesByIdParams: t.Object({ id: t.String() }),
  postStudiesByIdAnonymizeParams: t.Object({ id: t.String() }),
  postStudiesByIdAnonymizeBody: t.Object(
    {
      Asynchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        }),
      ),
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
      Permissive: t.Optional(
        t.Boolean({
          description: 'If `true`, ignore errors during the individual steps of the job.',
        }),
      ),
      Priority: t.Optional(
        t.Number({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
      Synchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        }),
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
  postStudiesByIdAnonymizeResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  getStudiesByIdArchiveParams: t.Object({ id: t.String() }),
  getStudiesByIdArchiveQuery: t.Object({
    filename: t.Optional(t.String()),
    transcode: t.Optional(t.String()),
  }),
  postStudiesByIdArchiveParams: t.Object({ id: t.String() }),
  postStudiesByIdArchiveBody: t.Object(
    {
      Asynchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        }),
      ),
      Priority: t.Optional(
        t.Number({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        }),
      ),
      Synchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        }),
      ),
      Transcode: t.Optional(
        t.String({
          description:
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        }),
      ),
    },
    { description: '' },
  ),
  postStudiesByIdArchiveResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'Identifier of the job' })),
      Path: t.Optional(t.String({ description: 'Path to access the job in the REST API' })),
    },
    {
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    },
  ),
  getStudiesByIdAttachmentsParams: t.Object({ id: t.String() }),
  getStudiesByIdAttachmentsQuery: t.Object({ full: t.Optional(t.String()) }),
  getStudiesByIdAttachmentsResponse200: t.Unknown(),
  getStudiesByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  getStudiesByIdAttachmentsByNameHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getStudiesByIdAttachmentsByNameResponse200: t.Unknown(),
  putStudiesByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  putStudiesByIdAttachmentsByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  putStudiesByIdAttachmentsByNameBody: t.Unknown(),
  putStudiesByIdAttachmentsByNameResponse200: t.Unknown(),
  deleteStudiesByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  deleteStudiesByIdAttachmentsByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  postStudiesByIdAttachmentsByNameCompressParams: t.Object({ id: t.String(), name: t.String() }),
  getStudiesByIdAttachmentsByNameCompressedDataParams: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getStudiesByIdAttachmentsByNameCompressedDataHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getStudiesByIdAttachmentsByNameCompressedMd5Params: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getStudiesByIdAttachmentsByNameCompressedMd5Headers: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getStudiesByIdAttachmentsByNameCompressedSizeParams: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getStudiesByIdAttachmentsByNameCompressedSizeHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getStudiesByIdAttachmentsByNameDataParams: t.Object({ id: t.String(), name: t.String() }),
  getStudiesByIdAttachmentsByNameDataHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getStudiesByIdAttachmentsByNameInfoParams: t.Object({ id: t.String(), name: t.String() }),
  getStudiesByIdAttachmentsByNameInfoHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getStudiesByIdAttachmentsByNameInfoResponse200: t.Unknown(),
  getStudiesByIdAttachmentsByNameIsCompressedParams: t.Object({ id: t.String(), name: t.String() }),
  getStudiesByIdAttachmentsByNameIsCompressedHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getStudiesByIdAttachmentsByNameMd5Params: t.Object({ id: t.String(), name: t.String() }),
  getStudiesByIdAttachmentsByNameMd5Headers: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getStudiesByIdAttachmentsByNameSizeParams: t.Object({ id: t.String(), name: t.String() }),
  getStudiesByIdAttachmentsByNameSizeHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  postStudiesByIdAttachmentsByNameUncompressParams: t.Object({ id: t.String(), name: t.String() }),
  postStudiesByIdAttachmentsByNameVerifyMd5Params: t.Object({ id: t.String(), name: t.String() }),
  postStudiesByIdAttachmentsByNameVerifyMd5Response200: t.Unknown(),
  getStudiesByIdInstancesParams: t.Object({ id: t.String() }),
  getStudiesByIdInstancesQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getStudiesByIdInstancesResponse200: t.Unknown(),
  getStudiesByIdInstancesTagsParams: t.Object({ id: t.String() }),
  getStudiesByIdInstancesTagsQuery: t.Object({
    'ignore-length': t.Optional(t.Array(t.String())),
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getStudiesByIdInstancesTagsResponse200: t.Unknown(),
  getStudiesByIdMediaParams: t.Object({ id: t.String() }),
  getStudiesByIdMediaQuery: t.Object({
    extended: t.Optional(t.String()),
    filename: t.Optional(t.String()),
    transcode: t.Optional(t.String()),
  }),
  postStudiesByIdMediaParams: t.Object({ id: t.String() }),
  postStudiesByIdMediaBody: t.Object(
    {
      Asynchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        }),
      ),
      Extended: t.Optional(
        t.Boolean({
          description:
            'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
        }),
      ),
      Priority: t.Optional(
        t.Number({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        }),
      ),
      Synchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        }),
      ),
      Transcode: t.Optional(
        t.String({
          description:
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        }),
      ),
    },
    { description: '' },
  ),
  postStudiesByIdMediaResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'Identifier of the job' })),
      Path: t.Optional(t.String({ description: 'Path to access the job in the REST API' })),
    },
    {
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    },
  ),
  postStudiesByIdMergeParams: t.Object({ id: t.String() }),
  postStudiesByIdMergeBody: t.Object(
    {
      Asynchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        }),
      ),
      KeepSource: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, instructs Orthanc to keep a copy of the original resources in their source study. By default, the original resources are deleted from Orthanc.',
        }),
      ),
      Permissive: t.Optional(
        t.Boolean({
          description: 'If `true`, ignore errors during the individual steps of the job.',
        }),
      ),
      Priority: t.Optional(
        t.Number({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        }),
      ),
      Resources: t.Optional(
        t.Array(t.String(), {
          description:
            'The list of DICOM resources (studies, series, and/or instances) to be merged into the study of interest (mandatory option)',
        }),
      ),
      Synchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        }),
      ),
    },
    { description: '' },
  ),
  postStudiesByIdMergeResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  getStudiesByIdMetadataParams: t.Object({ id: t.String() }),
  getStudiesByIdMetadataQuery: t.Object({ expand: t.Optional(t.String()) }),
  getStudiesByIdMetadataResponse200: t.Unknown(),
  getStudiesByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  getStudiesByIdMetadataByNameHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  putStudiesByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  putStudiesByIdMetadataByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  deleteStudiesByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  deleteStudiesByIdMetadataByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  postStudiesByIdModifyParams: t.Object({ id: t.String() }),
  postStudiesByIdModifyBody: t.Object(
    {
      Asynchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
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
            'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
        }),
      ),
      KeepSource: t.Optional(
        t.Boolean({
          description:
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
        }),
      ),
      Permissive: t.Optional(
        t.Boolean({
          description: 'If `true`, ignore errors during the individual steps of the job.',
        }),
      ),
      Priority: t.Optional(
        t.Number({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
      Synchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        }),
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
  postStudiesByIdModifyResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  getStudiesByIdModuleParams: t.Object({ id: t.String() }),
  getStudiesByIdModuleQuery: t.Object({
    'ignore-length': t.Optional(t.Array(t.String())),
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getStudiesByIdModuleResponse200: t.Unknown(),
  getStudiesByIdModulePatientParams: t.Object({ id: t.String() }),
  getStudiesByIdModulePatientQuery: t.Object({
    'ignore-length': t.Optional(t.Array(t.String())),
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getStudiesByIdModulePatientResponse200: t.Unknown(),
  getStudiesByIdPatientParams: t.Object({ id: t.String() }),
  getStudiesByIdPatientQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getStudiesByIdPatientResponse200: t.Unknown(),
  postStudiesByIdReconstructParams: t.Object({ id: t.String() }),
  postStudiesByIdReconstructBody: t.Object(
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
  getStudiesByIdSeriesParams: t.Object({ id: t.String() }),
  getStudiesByIdSeriesQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getStudiesByIdSeriesResponse200: t.Unknown(),
  getStudiesByIdSharedTagsParams: t.Object({ id: t.String() }),
  getStudiesByIdSharedTagsQuery: t.Object({
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getStudiesByIdSharedTagsResponse200: t.Unknown(),
  postStudiesByIdSplitParams: t.Object({ id: t.String() }),
  postStudiesByIdSplitBody: t.Object(
    {
      Asynchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        }),
      ),
      Instances: t.Optional(
        t.Array(t.String(), {
          description:
            'The list of instances to be separated from the parent study. These instances must all be children of the same source study, that is specified in the URI.',
        }),
      ),
      KeepSource: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, instructs Orthanc to keep a copy of the original series/instances in the source study. By default, the original series/instances are deleted from Orthanc.',
        }),
      ),
      Permissive: t.Optional(
        t.Boolean({
          description: 'If `true`, ignore errors during the individual steps of the job.',
        }),
      ),
      Priority: t.Optional(
        t.Number({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        }),
      ),
      Remove: t.Optional(
        t.Array(t.String(), {
          description:
            'List of tags that must be removed in the new study (from the same modules as in the `Replace` option)',
        }),
      ),
      Replace: t.Optional(
        t.Object(
          {},
          {
            description:
              'Associative array to change the value of some DICOM tags in the new study. These tags must be part of the "Patient Module Attributes" or the "General Study Module Attributes", as specified by the DICOM 2011 standard in Tables C.7-1 and C.7-3.',
          },
        ),
      ),
      Series: t.Optional(
        t.Array(t.String(), {
          description:
            'The list of series to be separated from the parent study. These series must all be children of the same source study, that is specified in the URI.',
        }),
      ),
      Synchronous: t.Optional(
        t.Boolean({
          description:
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        }),
      ),
    },
    { description: '' },
  ),
  postStudiesByIdSplitResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  getStudiesByIdStatisticsParams: t.Object({ id: t.String() }),
  getStudiesByIdStatisticsResponse200: t.Object(
    {
      CountInstances: t.Optional(
        t.Number({ description: 'Number of child instances within this study' }),
      ),
      CountSeries: t.Optional(
        t.Number({ description: 'Number of child series within this study' }),
      ),
      DicomDiskSize: t.Optional(
        t.String({
          description:
            'Size on the disk of the DICOM instances associated with the study, expressed in bytes',
        }),
      ),
      DicomDiskSizeMB: t.Optional(
        t.Number({
          description:
            'Size on the disk of the DICOM instances associated with the study, expressed in megabytes (MB)',
        }),
      ),
      DicomUncompressedSize: t.Optional(
        t.String({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the study, expressed in bytes',
        }),
      ),
      DicomUncompressedSizeMB: t.Optional(
        t.Number({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the study, expressed in megabytes (MB)',
        }),
      ),
      DiskSize: t.Optional(
        t.String({
          description:
            'Size of the study on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      DiskSizeMB: t.Optional(
        t.Number({ description: 'Size of the study on the disk, expressed in megabytes (MB)' }),
      ),
      UncompressedSize: t.Optional(
        t.String({
          description:
            'Size of the study after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      UncompressedSizeMB: t.Optional(
        t.Number({
          description:
            'Size of the study after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
        }),
      ),
    },
    {
      example: {
        CountInstances: 232,
        CountSeries: 7,
        DicomDiskSize: '68153234',
        DicomDiskSizeMB: 64,
        DicomUncompressedSize: '68153234',
        DicomUncompressedSizeMB: 64,
        DiskSize: '72203548',
        DiskSizeMB: 68,
        UncompressedSize: '72203548',
        UncompressedSizeMB: 68,
      },
      description: '',
    },
  ),
} as const

export type StudiesModel = {
  [k in keyof typeof StudiesModel]: UnwrapSchema<(typeof StudiesModel)[k]>
}
