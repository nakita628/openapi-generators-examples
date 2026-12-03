import { t, type UnwrapSchema } from 'elysia'

export const PatientsModel = {
  getPatientsQuery: t.Object({
    expand: t.Optional(t.String()),
    full: t.Optional(t.Boolean()),
    limit: t.Optional(t.Number()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
    since: t.Optional(t.Number()),
  }),
  getPatientsResponse200: t.Unknown(),
  getPatientsByIdParams: t.Object({ id: t.String() }),
  getPatientsByIdQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getPatientsByIdResponse200: t.Unknown(),
  deletePatientsByIdParams: t.Object({ id: t.String() }),
  postPatientsByIdAnonymizeParams: t.Object({ id: t.String() }),
  postPatientsByIdAnonymizeBody: t.Object(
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
  postPatientsByIdAnonymizeResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  getPatientsByIdArchiveParams: t.Object({ id: t.String() }),
  getPatientsByIdArchiveQuery: t.Object({
    filename: t.Optional(t.String()),
    transcode: t.Optional(t.String()),
  }),
  postPatientsByIdArchiveParams: t.Object({ id: t.String() }),
  postPatientsByIdArchiveBody: t.Object(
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
  postPatientsByIdArchiveResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'Identifier of the job' })),
      Path: t.Optional(t.String({ description: 'Path to access the job in the REST API' })),
    },
    {
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    },
  ),
  getPatientsByIdAttachmentsParams: t.Object({ id: t.String() }),
  getPatientsByIdAttachmentsQuery: t.Object({ full: t.Optional(t.String()) }),
  getPatientsByIdAttachmentsResponse200: t.Unknown(),
  getPatientsByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  getPatientsByIdAttachmentsByNameHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getPatientsByIdAttachmentsByNameResponse200: t.Unknown(),
  putPatientsByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  putPatientsByIdAttachmentsByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  putPatientsByIdAttachmentsByNameBody: t.Unknown(),
  putPatientsByIdAttachmentsByNameResponse200: t.Unknown(),
  deletePatientsByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  deletePatientsByIdAttachmentsByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  postPatientsByIdAttachmentsByNameCompressParams: t.Object({ id: t.String(), name: t.String() }),
  getPatientsByIdAttachmentsByNameCompressedDataParams: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getPatientsByIdAttachmentsByNameCompressedDataHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getPatientsByIdAttachmentsByNameCompressedMd5Params: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getPatientsByIdAttachmentsByNameCompressedMd5Headers: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getPatientsByIdAttachmentsByNameCompressedSizeParams: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getPatientsByIdAttachmentsByNameCompressedSizeHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getPatientsByIdAttachmentsByNameDataParams: t.Object({ id: t.String(), name: t.String() }),
  getPatientsByIdAttachmentsByNameDataHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getPatientsByIdAttachmentsByNameInfoParams: t.Object({ id: t.String(), name: t.String() }),
  getPatientsByIdAttachmentsByNameInfoHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getPatientsByIdAttachmentsByNameInfoResponse200: t.Unknown(),
  getPatientsByIdAttachmentsByNameIsCompressedParams: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getPatientsByIdAttachmentsByNameIsCompressedHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getPatientsByIdAttachmentsByNameMd5Params: t.Object({ id: t.String(), name: t.String() }),
  getPatientsByIdAttachmentsByNameMd5Headers: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getPatientsByIdAttachmentsByNameSizeParams: t.Object({ id: t.String(), name: t.String() }),
  getPatientsByIdAttachmentsByNameSizeHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  postPatientsByIdAttachmentsByNameUncompressParams: t.Object({ id: t.String(), name: t.String() }),
  postPatientsByIdAttachmentsByNameVerifyMd5Params: t.Object({ id: t.String(), name: t.String() }),
  postPatientsByIdAttachmentsByNameVerifyMd5Response200: t.Unknown(),
  getPatientsByIdInstancesParams: t.Object({ id: t.String() }),
  getPatientsByIdInstancesQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getPatientsByIdInstancesResponse200: t.Unknown(),
  getPatientsByIdInstancesTagsParams: t.Object({ id: t.String() }),
  getPatientsByIdInstancesTagsQuery: t.Object({
    'ignore-length': t.Optional(t.Array(t.String())),
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getPatientsByIdInstancesTagsResponse200: t.Unknown(),
  getPatientsByIdMediaParams: t.Object({ id: t.String() }),
  getPatientsByIdMediaQuery: t.Object({
    extended: t.Optional(t.String()),
    filename: t.Optional(t.String()),
    transcode: t.Optional(t.String()),
  }),
  postPatientsByIdMediaParams: t.Object({ id: t.String() }),
  postPatientsByIdMediaBody: t.Object(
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
  postPatientsByIdMediaResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'Identifier of the job' })),
      Path: t.Optional(t.String({ description: 'Path to access the job in the REST API' })),
    },
    {
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    },
  ),
  getPatientsByIdMetadataParams: t.Object({ id: t.String() }),
  getPatientsByIdMetadataQuery: t.Object({ expand: t.Optional(t.String()) }),
  getPatientsByIdMetadataResponse200: t.Unknown(),
  getPatientsByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  getPatientsByIdMetadataByNameHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  putPatientsByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  putPatientsByIdMetadataByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  deletePatientsByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  deletePatientsByIdMetadataByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  postPatientsByIdModifyParams: t.Object({ id: t.String() }),
  postPatientsByIdModifyBody: t.Object(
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
  postPatientsByIdModifyResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  getPatientsByIdModuleParams: t.Object({ id: t.String() }),
  getPatientsByIdModuleQuery: t.Object({
    'ignore-length': t.Optional(t.Array(t.String())),
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getPatientsByIdModuleResponse200: t.Unknown(),
  getPatientsByIdProtectedParams: t.Object({ id: t.String() }),
  putPatientsByIdProtectedParams: t.Object({ id: t.String() }),
  postPatientsByIdReconstructParams: t.Object({ id: t.String() }),
  postPatientsByIdReconstructBody: t.Object(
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
  getPatientsByIdSeriesParams: t.Object({ id: t.String() }),
  getPatientsByIdSeriesQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getPatientsByIdSeriesResponse200: t.Unknown(),
  getPatientsByIdSharedTagsParams: t.Object({ id: t.String() }),
  getPatientsByIdSharedTagsQuery: t.Object({
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getPatientsByIdSharedTagsResponse200: t.Unknown(),
  getPatientsByIdStatisticsParams: t.Object({ id: t.String() }),
  getPatientsByIdStatisticsResponse200: t.Object(
    {
      CountInstances: t.Optional(
        t.Number({ description: 'Number of child instances within this patient' }),
      ),
      CountSeries: t.Optional(
        t.Number({ description: 'Number of child series within this patient' }),
      ),
      CountStudies: t.Optional(
        t.Number({ description: 'Number of child studies within this patient' }),
      ),
      DicomDiskSize: t.Optional(
        t.String({
          description:
            'Size on the disk of the DICOM instances associated with the patient, expressed in bytes',
        }),
      ),
      DicomDiskSizeMB: t.Optional(
        t.Number({
          description:
            'Size on the disk of the DICOM instances associated with the patient, expressed in megabytes (MB)',
        }),
      ),
      DicomUncompressedSize: t.Optional(
        t.String({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in bytes',
        }),
      ),
      DicomUncompressedSizeMB: t.Optional(
        t.Number({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in megabytes (MB)',
        }),
      ),
      DiskSize: t.Optional(
        t.String({
          description:
            'Size of the patient on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      DiskSizeMB: t.Optional(
        t.Number({ description: 'Size of the patient on the disk, expressed in megabytes (MB)' }),
      ),
      UncompressedSize: t.Optional(
        t.String({
          description:
            'Size of the patient after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      UncompressedSizeMB: t.Optional(
        t.Number({
          description:
            'Size of the patient after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
        }),
      ),
    },
    {
      example: {
        CountInstances: 166,
        CountSeries: 1,
        CountStudies: 1,
        DicomDiskSize: '87460012',
        DicomDiskSizeMB: 83,
        DicomUncompressedSize: '87460012',
        DicomUncompressedSizeMB: 83,
        DiskSize: '89640436',
        DiskSizeMB: 85,
        UncompressedSize: '89640436',
        UncompressedSizeMB: 85,
      },
      description: '',
    },
  ),
  getPatientsByIdStudiesParams: t.Object({ id: t.String() }),
  getPatientsByIdStudiesQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getPatientsByIdStudiesResponse200: t.Unknown(),
} as const

export type PatientsModel = {
  [k in keyof typeof PatientsModel]: UnwrapSchema<(typeof PatientsModel)[k]>
}
