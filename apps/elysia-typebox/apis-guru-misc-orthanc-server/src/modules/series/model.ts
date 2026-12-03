import { t, type UnwrapSchema } from 'elysia'

export const SeriesModel = {
  getSeriesQuery: t.Object({
    expand: t.Optional(t.String()),
    full: t.Optional(t.Boolean()),
    limit: t.Optional(t.Number()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
    since: t.Optional(t.Number()),
  }),
  getSeriesResponse200: t.Unknown(),
  getSeriesByIdParams: t.Object({ id: t.String() }),
  getSeriesByIdQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getSeriesByIdResponse200: t.Unknown(),
  deleteSeriesByIdParams: t.Object({ id: t.String() }),
  postSeriesByIdAnonymizeParams: t.Object({ id: t.String() }),
  postSeriesByIdAnonymizeBody: t.Object(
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
  postSeriesByIdAnonymizeResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  getSeriesByIdArchiveParams: t.Object({ id: t.String() }),
  getSeriesByIdArchiveQuery: t.Object({
    filename: t.Optional(t.String()),
    transcode: t.Optional(t.String()),
  }),
  postSeriesByIdArchiveParams: t.Object({ id: t.String() }),
  postSeriesByIdArchiveBody: t.Object(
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
  postSeriesByIdArchiveResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'Identifier of the job' })),
      Path: t.Optional(t.String({ description: 'Path to access the job in the REST API' })),
    },
    {
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    },
  ),
  getSeriesByIdAttachmentsParams: t.Object({ id: t.String() }),
  getSeriesByIdAttachmentsQuery: t.Object({ full: t.Optional(t.String()) }),
  getSeriesByIdAttachmentsResponse200: t.Unknown(),
  getSeriesByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  getSeriesByIdAttachmentsByNameHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getSeriesByIdAttachmentsByNameResponse200: t.Unknown(),
  putSeriesByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  putSeriesByIdAttachmentsByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  putSeriesByIdAttachmentsByNameBody: t.Unknown(),
  putSeriesByIdAttachmentsByNameResponse200: t.Unknown(),
  deleteSeriesByIdAttachmentsByNameParams: t.Object({ id: t.String(), name: t.String() }),
  deleteSeriesByIdAttachmentsByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  postSeriesByIdAttachmentsByNameCompressParams: t.Object({ id: t.String(), name: t.String() }),
  getSeriesByIdAttachmentsByNameCompressedDataParams: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getSeriesByIdAttachmentsByNameCompressedDataHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getSeriesByIdAttachmentsByNameCompressedMd5Params: t.Object({ id: t.String(), name: t.String() }),
  getSeriesByIdAttachmentsByNameCompressedMd5Headers: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getSeriesByIdAttachmentsByNameCompressedSizeParams: t.Object({
    id: t.String(),
    name: t.String(),
  }),
  getSeriesByIdAttachmentsByNameCompressedSizeHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getSeriesByIdAttachmentsByNameDataParams: t.Object({ id: t.String(), name: t.String() }),
  getSeriesByIdAttachmentsByNameDataHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getSeriesByIdAttachmentsByNameInfoParams: t.Object({ id: t.String(), name: t.String() }),
  getSeriesByIdAttachmentsByNameInfoHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getSeriesByIdAttachmentsByNameInfoResponse200: t.Unknown(),
  getSeriesByIdAttachmentsByNameIsCompressedParams: t.Object({ id: t.String(), name: t.String() }),
  getSeriesByIdAttachmentsByNameIsCompressedHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
  }),
  getSeriesByIdAttachmentsByNameMd5Params: t.Object({ id: t.String(), name: t.String() }),
  getSeriesByIdAttachmentsByNameMd5Headers: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getSeriesByIdAttachmentsByNameSizeParams: t.Object({ id: t.String(), name: t.String() }),
  getSeriesByIdAttachmentsByNameSizeHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  postSeriesByIdAttachmentsByNameUncompressParams: t.Object({ id: t.String(), name: t.String() }),
  postSeriesByIdAttachmentsByNameVerifyMd5Params: t.Object({ id: t.String(), name: t.String() }),
  postSeriesByIdAttachmentsByNameVerifyMd5Response200: t.Unknown(),
  getSeriesByIdInstancesParams: t.Object({ id: t.String() }),
  getSeriesByIdInstancesQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getSeriesByIdInstancesResponse200: t.Unknown(),
  getSeriesByIdInstancesTagsParams: t.Object({ id: t.String() }),
  getSeriesByIdInstancesTagsQuery: t.Object({
    'ignore-length': t.Optional(t.Array(t.String())),
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getSeriesByIdInstancesTagsResponse200: t.Unknown(),
  getSeriesByIdMediaParams: t.Object({ id: t.String() }),
  getSeriesByIdMediaQuery: t.Object({
    extended: t.Optional(t.String()),
    filename: t.Optional(t.String()),
    transcode: t.Optional(t.String()),
  }),
  postSeriesByIdMediaParams: t.Object({ id: t.String() }),
  postSeriesByIdMediaBody: t.Object(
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
  postSeriesByIdMediaResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'Identifier of the job' })),
      Path: t.Optional(t.String({ description: 'Path to access the job in the REST API' })),
    },
    {
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    },
  ),
  getSeriesByIdMetadataParams: t.Object({ id: t.String() }),
  getSeriesByIdMetadataQuery: t.Object({ expand: t.Optional(t.String()) }),
  getSeriesByIdMetadataResponse200: t.Unknown(),
  getSeriesByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  getSeriesByIdMetadataByNameHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  putSeriesByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  putSeriesByIdMetadataByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  deleteSeriesByIdMetadataByNameParams: t.Object({ id: t.String(), name: t.String() }),
  deleteSeriesByIdMetadataByNameHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  postSeriesByIdModifyParams: t.Object({ id: t.String() }),
  postSeriesByIdModifyBody: t.Object(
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
  postSeriesByIdModifyResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: '' },
  ),
  getSeriesByIdModuleParams: t.Object({ id: t.String() }),
  getSeriesByIdModuleQuery: t.Object({
    'ignore-length': t.Optional(t.Array(t.String())),
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getSeriesByIdModuleResponse200: t.Unknown(),
  getSeriesByIdNumpyParams: t.Object({ id: t.String() }),
  getSeriesByIdNumpyQuery: t.Object({
    compress: t.Optional(t.Boolean()),
    rescale: t.Optional(t.Boolean()),
  }),
  getSeriesByIdOrderedSlicesParams: t.Object({ id: t.String() }),
  getSeriesByIdOrderedSlicesResponse200: t.Object(
    {
      Dicom: t.Optional(
        t.Array(t.String(), { description: 'Ordered list of paths to DICOM instances' }),
      ),
      Slices: t.Optional(
        t.Array(t.String(), {
          description:
            'Ordered list of paths to frames. It is recommended to use this field, as it is also valid in the case of multiframe images.',
        }),
      ),
      SlicesShort: t.Optional(
        t.Array(t.Object({}), {
          description: 'Same information as the `Slices` field, but in a compact form',
        }),
      ),
      Type: t.Optional(
        t.String({
          description: 'Can be `Volume` (for 3D volumes) or `Sequence` (notably for cine images)',
        }),
      ),
    },
    {
      example: {
        Dicom: [
          '/instances/fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531/file',
          '/instances/f5701efb-98170697-404d15f6-59baf69e-4e8ddfae/file',
          '/instances/3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed/file',
          '/instances/6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30/file',
          '/instances/99264275-213c3190-73251bdc-97ccfdb4-1f9656d9/file',
          '/instances/40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c/file',
          '/instances/08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e/file',
          '/instances/6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc/file',
          '/instances/3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8/file',
          '/instances/9058e01a-31a7d982-1691e575-a8607d94-29a9aaca/file',
          '...',
        ],
        Slices: [
          '/instances/fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531/frames/0',
          '/instances/f5701efb-98170697-404d15f6-59baf69e-4e8ddfae/frames/0',
          '/instances/3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed/frames/0',
          '/instances/6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30/frames/0',
          '/instances/99264275-213c3190-73251bdc-97ccfdb4-1f9656d9/frames/0',
          '/instances/40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c/frames/0',
          '/instances/08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e/frames/0',
          '/instances/6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc/frames/0',
          '/instances/3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8/frames/0',
          '/instances/9058e01a-31a7d982-1691e575-a8607d94-29a9aaca/frames/0',
          '...',
        ],
        SlicesShort: [
          ['fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531', 0, 1],
          ['f5701efb-98170697-404d15f6-59baf69e-4e8ddfae', 0, 1],
          ['3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed', 0, 1],
          ['6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30', 0, 1],
          ['99264275-213c3190-73251bdc-97ccfdb4-1f9656d9', 0, 1],
          ['40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c', 0, 1],
          ['08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e', 0, 1],
          ['6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc', 0, 1],
          ['3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8', 0, 1],
          ['9058e01a-31a7d982-1691e575-a8607d94-29a9aaca', 0, 1],
          '...',
        ],
        Type: 'Volume',
      },
      description: '',
    },
  ),
  getSeriesByIdPatientParams: t.Object({ id: t.String() }),
  getSeriesByIdPatientQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getSeriesByIdPatientResponse200: t.Unknown(),
  postSeriesByIdReconstructParams: t.Object({ id: t.String() }),
  postSeriesByIdReconstructBody: t.Object(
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
  getSeriesByIdSharedTagsParams: t.Object({ id: t.String() }),
  getSeriesByIdSharedTagsQuery: t.Object({
    short: t.Optional(t.Boolean()),
    simplify: t.Optional(t.Boolean()),
  }),
  getSeriesByIdSharedTagsResponse200: t.Unknown(),
  getSeriesByIdStatisticsParams: t.Object({ id: t.String() }),
  getSeriesByIdStatisticsResponse200: t.Object(
    {
      CountInstances: t.Optional(
        t.Number({ description: 'Number of child instances within this series' }),
      ),
      DicomDiskSize: t.Optional(
        t.String({
          description:
            'Size on the disk of the DICOM instances associated with the series, expressed in bytes',
        }),
      ),
      DicomDiskSizeMB: t.Optional(
        t.Number({
          description:
            'Size on the disk of the DICOM instances associated with the series, expressed in megabytes (MB)',
        }),
      ),
      DicomUncompressedSize: t.Optional(
        t.String({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in bytes',
        }),
      ),
      DicomUncompressedSizeMB: t.Optional(
        t.Number({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in megabytes (MB)',
        }),
      ),
      DiskSize: t.Optional(
        t.String({
          description:
            'Size of the series on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      DiskSizeMB: t.Optional(
        t.Number({ description: 'Size of the series on the disk, expressed in megabytes (MB)' }),
      ),
      UncompressedSize: t.Optional(
        t.String({
          description:
            'Size of the series after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      UncompressedSizeMB: t.Optional(
        t.Number({
          description:
            'Size of the series after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
        }),
      ),
    },
    {
      example: {
        CountInstances: 1,
        DicomDiskSize: '368852',
        DicomDiskSizeMB: 0,
        DicomUncompressedSize: '368852',
        DicomUncompressedSizeMB: 0,
        DiskSize: '381000',
        DiskSizeMB: 0,
        UncompressedSize: '381000',
        UncompressedSizeMB: 0,
      },
      description: '',
    },
  ),
  getSeriesByIdStudyParams: t.Object({ id: t.String() }),
  getSeriesByIdStudyQuery: t.Object({
    full: t.Optional(t.Boolean()),
    requestedTags: t.Optional(t.String()),
    short: t.Optional(t.Boolean()),
  }),
  getSeriesByIdStudyResponse200: t.Unknown(),
} as const

export type SeriesModel = { [k in keyof typeof SeriesModel]: UnwrapSchema<(typeof SeriesModel)[k]> }
