import { t, type UnwrapSchema } from 'elysia'

export const ToolsModel = {
  getToolsResponse200: t.Unknown(),
  getToolsAcceptedTransferSyntaxesResponse200: t.Unknown(),
  putToolsAcceptedTransferSyntaxesBody: t.Unknown(),
  putToolsAcceptedTransferSyntaxesResponse200: t.Unknown(),
  postToolsBulkAnonymizeBody: t.Object(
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
      Resources: t.Optional(
        t.Array(t.String(), {
          description:
            'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
        }),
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
  postToolsBulkAnonymizeResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: 'The list of all the resources that have been created by this anonymization' },
  ),
  postToolsBulkContentBody: t.Object(
    {
      Full: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        }),
      ),
      Level: t.Optional(
        t.String({
          description:
            'This optional argument specifies the level of interest (can be `Patient`, `Study`, `Series` or `Instance`). Orthanc will loop over the items inside `Resources`, and explore upward or downward in the DICOM hierarchy in order to find the level of interest.',
        }),
      ),
      Metadata: t.Optional(
        t.Boolean({
          description:
            'If set to `true` (default value), the metadata associated with the resources will also be retrieved.',
        }),
      ),
      Resources: t.Optional(
        t.Array(t.String(), {
          description:
            'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
        }),
      ),
      Short: t.Optional(
        t.Boolean({ description: 'If set to `true`, report the DICOM tags in hexadecimal format' }),
      ),
    },
    { description: '' },
  ),
  postToolsBulkDeleteBody: t.Object(
    {
      Resources: t.Optional(
        t.Array(t.String(), {
          description:
            'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
        }),
      ),
    },
    { description: '' },
  ),
  postToolsBulkModifyBody: t.Object(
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
      Level: t.Optional(
        t.String({
          description:
            'Level of the modification (`Patient`, `Study`, `Series` or `Instance`). If absent, the level defaults to `Instance`, but is set to `Patient` if `PatientID` is modified, to `Study` if `StudyInstanceUID` is modified, or to `Series` if `SeriesInstancesUID` is modified. (new in Orthanc 1.9.7)',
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
      Resources: t.Optional(
        t.Array(t.String(), {
          description:
            'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
        }),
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
  postToolsBulkModifyResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'In asynchronous mode, identifier of the job' })),
      Path: t.Optional(
        t.String({ description: 'In asynchronous mode, path to access the job in the REST API' }),
      ),
    },
    { description: 'The list of all the resources that have been altered by this modification' },
  ),
  postToolsCreateArchiveBody: t.Object(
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
      Resources: t.Optional(
        t.Array(t.String(), { description: 'The list of Orthanc identifiers of interest.' }),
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
  postToolsCreateArchiveResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'Identifier of the job' })),
      Path: t.Optional(t.String({ description: 'Path to access the job in the REST API' })),
    },
    {
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    },
  ),
  postToolsCreateDicomBody: t.Object(
    {
      Content: t.Optional(
        t.String({
          description:
            'This field can be used to embed an image (pixel data) or a PDF inside the created DICOM instance. The PNG image, the JPEG image or the PDF file must be provided using their [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme). This field can possibly contain a JSON array, in which case a DICOM series is created containing one DICOM instance for each item in the `Content` field.',
        }),
      ),
      Force: t.Optional(
        t.Boolean({
          description:
            'Avoid the consistency checks for the DICOM tags that enforce the DICOM model of the real-world. You can notably use this flag if you need to manually set the tags `StudyInstanceUID`, `SeriesInstanceUID`, or `SOPInstanceUID`. Be careful with this feature.',
        }),
      ),
      InterpretBinaryTags: t.Optional(
        t.Boolean({
          description:
            'If some value in the `Tags` associative array is formatted according to some [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme), whether this value is decoded to a binary value or kept as such (`true` by default)',
        }),
      ),
      Parent: t.Optional(
        t.String({
          description:
            'If present, the newly created instance will be attached to the parent DICOM resource whose Orthanc identifier is contained in this field. The DICOM tags of the parent modules in the DICOM hierarchy will be automatically copied to the newly created instance.',
        }),
      ),
      PrivateCreator: t.Optional(
        t.String({ description: 'The private creator to be used for private tags in `Tags`' }),
      ),
      Tags: t.Optional(
        t.Object(
          {},
          {
            description: 'Associative array containing the tags of the new instance to be created',
          },
        ),
      ),
    },
    { description: '' },
  ),
  postToolsCreateDicomResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'Orthanc identifier of the newly created instance' })),
      Path: t.Optional(t.String({ description: 'Path to access the instance in the REST API' })),
    },
    { description: '' },
  ),
  postToolsCreateMediaBody: t.Object(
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
      Resources: t.Optional(
        t.Array(t.String(), { description: 'The list of Orthanc identifiers of interest.' }),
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
  postToolsCreateMediaResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'Identifier of the job' })),
      Path: t.Optional(t.String({ description: 'Path to access the job in the REST API' })),
    },
    {
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    },
  ),
  postToolsCreateMediaExtendedBody: t.Object(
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
            'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `true`.',
        }),
      ),
      Priority: t.Optional(
        t.Number({
          description:
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        }),
      ),
      Resources: t.Optional(
        t.Array(t.String(), { description: 'The list of Orthanc identifiers of interest.' }),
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
  postToolsCreateMediaExtendedResponse200: t.Object(
    {
      ID: t.Optional(t.String({ description: 'Identifier of the job' })),
      Path: t.Optional(t.String({ description: 'Path to access the job in the REST API' })),
    },
    {
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    },
  ),
  postToolsDicomEchoBody: t.Object(
    {
      AET: t.Optional(t.String({ description: 'AET of the remote DICOM modality' })),
      CheckFind: t.Optional(
        t.Boolean({
          description:
            'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
        }),
      ),
      Host: t.Optional(
        t.String({
          description: 'Host address of the remote DICOM modality (typically, an IP address)',
        }),
      ),
      Manufacturer: t.Optional(
        t.String({
          description:
            'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
        }),
      ),
      Port: t.Optional(t.Number({ description: 'TCP port of the remote DICOM modality' })),
      Timeout: t.Optional(t.Number({ description: 'Timeout for the C-ECHO command, in seconds' })),
      UseDicomTls: t.Optional(
        t.Boolean({
          description:
            'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
        }),
      ),
    },
    { description: '' },
  ),
  postToolsFindBody: t.Object(
    {
      CaseSensitive: t.Optional(
        t.Boolean({
          description:
            'Enable case-sensitive search for PN value representations (defaults to configuration option `CaseSensitivePN`)',
        }),
      ),
      Expand: t.Optional(
        t.Boolean({
          description:
            'Also retrieve the content of the matching resources, not only their Orthanc identifiers',
        }),
      ),
      Full: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        }),
      ),
      Level: t.Optional(
        t.String({
          description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
        }),
      ),
      Limit: t.Optional(t.Number({ description: 'Limit the number of reported resources' })),
      Query: t.Optional(
        t.Object(
          {},
          {
            description: 'Associative array containing the filter on the values of the DICOM tags',
          },
        ),
      ),
      RequestedTags: t.Optional(
        t.Array(t.String(), {
          description:
            'A list of DICOM tags to include in the response (applicable only if "Expand" is set to true).  The tags requested tags are returned in the \'RequestedTags\' field in the response.  Note that, if you are requesting tags that are not listed in the Main Dicom Tags stored in DB, building the response might be slow since Orthanc will need to access the DICOM files.  If not specified, Orthanc will return all Main Dicom Tags to keep backward compatibility with Orthanc prior to 1.11.0.',
        }),
      ),
      Short: t.Optional(
        t.Boolean({ description: 'If set to `true`, report the DICOM tags in hexadecimal format' }),
      ),
      Since: t.Optional(
        t.Number({
          description:
            'Show only the resources since the provided index (in conjunction with `Limit`)',
        }),
      ),
    },
    { description: '' },
  ),
  postToolsFindResponse200: t.Unknown(),
  getToolsGenerateUidQuery: t.Object({ level: t.String() }),
  postToolsLookupResponse200: t.Unknown(),
  postToolsReconstructBody: t.Object(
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
} as const

export type ToolsModel = { [k in keyof typeof ToolsModel]: UnwrapSchema<(typeof ToolsModel)[k]> }
