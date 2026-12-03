import { t } from 'elysia'

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GdataBlobstore2InfoSchema = t.Object(
  {
    blobGeneration: t.Optional(t.String({ description: 'gdata' })),
    blobId: t.Optional(t.String({ description: 'gdata' })),
    downloadReadHandle: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    readToken: t.Optional(t.String({ description: 'gdata' })),
    uploadMetadataContainer: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
  },
  { description: 'gdata' },
)

export const GdataObjectIdSchema = t.Object(
  {
    bucketName: t.Optional(t.String({ description: 'gdata' })),
    generation: t.Optional(t.String({ description: 'gdata' })),
    objectName: t.Optional(t.String({ description: 'gdata' })),
  },
  { description: 'gdata' },
)

export const GdataCompositeMediaSchema = t.Object(
  {
    blobRef: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    blobstore2Info: t.Optional(GdataBlobstore2InfoSchema),
    cosmoBinaryReference: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    crc32cHash: t.Optional(
      t.Integer({ format: 'uint32', maximum: 9007199254740991, description: 'gdata' }),
    ),
    inline: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    length: t.Optional(t.String({ description: 'gdata' })),
    md5Hash: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    objectId: t.Optional(GdataObjectIdSchema),
    path: t.Optional(t.String({ description: 'gdata' })),
    referenceType: t.Optional(
      t.UnionEnum(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE'], {
        description: 'gdata',
        default: undefined,
      }),
    ),
    sha1Hash: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
  },
  { description: 'gdata' },
)

export const GdataContentTypeInfoSchema = t.Object(
  {
    bestGuess: t.Optional(t.String({ description: 'gdata' })),
    fromBytes: t.Optional(t.String({ description: 'gdata' })),
    fromFileName: t.Optional(t.String({ description: 'gdata' })),
    fromHeader: t.Optional(t.String({ description: 'gdata' })),
    fromUrlPath: t.Optional(t.String({ description: 'gdata' })),
  },
  { description: 'gdata' },
)

export const GdataDiffChecksumsResponseSchema = t.Object(
  {
    checksumsLocation: t.Optional(GdataCompositeMediaSchema),
    chunkSizeBytes: t.Optional(t.String({ description: 'gdata' })),
    objectLocation: t.Optional(GdataCompositeMediaSchema),
    objectSizeBytes: t.Optional(t.String({ description: 'gdata' })),
    objectVersion: t.Optional(t.String({ description: 'gdata' })),
  },
  { description: 'gdata' },
)

export const GdataDiffDownloadResponseSchema = t.Object(
  { objectLocation: t.Optional(GdataCompositeMediaSchema) },
  { description: 'gdata' },
)

export const GdataDiffUploadRequestSchema = t.Object(
  {
    checksumsInfo: t.Optional(GdataCompositeMediaSchema),
    objectInfo: t.Optional(GdataCompositeMediaSchema),
    objectVersion: t.Optional(t.String({ description: 'gdata' })),
  },
  { description: 'gdata' },
)

export const GdataDiffUploadResponseSchema = t.Object(
  {
    objectVersion: t.Optional(t.String({ description: 'gdata' })),
    originalObject: t.Optional(GdataCompositeMediaSchema),
  },
  { description: 'gdata' },
)

export const GdataDiffVersionResponseSchema = t.Object(
  {
    objectSizeBytes: t.Optional(t.String({ description: 'gdata' })),
    objectVersion: t.Optional(t.String({ description: 'gdata' })),
  },
  { description: 'gdata' },
)

export const GdataDownloadParametersSchema = t.Object(
  {
    allowGzipCompression: t.Optional(t.Boolean({ description: 'gdata' })),
    ignoreRange: t.Optional(t.Boolean({ description: 'gdata' })),
  },
  { description: 'gdata' },
)

export const GdataMediaSchema = t.Object(
  {
    algorithm: t.Optional(t.String({ description: 'gdata' })),
    bigstoreObjectRef: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    blobRef: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    blobstore2Info: t.Optional(GdataBlobstore2InfoSchema),
    compositeMedia: t.Optional(t.Array(GdataCompositeMediaSchema, { description: 'gdata' })),
    contentType: t.Optional(t.String({ description: 'gdata' })),
    contentTypeInfo: t.Optional(GdataContentTypeInfoSchema),
    cosmoBinaryReference: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    crc32cHash: t.Optional(
      t.Integer({ format: 'uint32', maximum: 9007199254740991, description: 'gdata' }),
    ),
    diffChecksumsResponse: t.Optional(GdataDiffChecksumsResponseSchema),
    diffDownloadResponse: t.Optional(GdataDiffDownloadResponseSchema),
    diffUploadRequest: t.Optional(GdataDiffUploadRequestSchema),
    diffUploadResponse: t.Optional(GdataDiffUploadResponseSchema),
    diffVersionResponse: t.Optional(GdataDiffVersionResponseSchema),
    downloadParameters: t.Optional(GdataDownloadParametersSchema),
    filename: t.Optional(t.String({ description: 'gdata' })),
    hash: t.Optional(t.String({ description: 'gdata' })),
    hashVerified: t.Optional(t.Boolean({ description: 'gdata' })),
    inline: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    isPotentialRetry: t.Optional(t.Boolean({ description: 'gdata' })),
    length: t.Optional(t.String({ description: 'gdata' })),
    md5Hash: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    mediaId: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    objectId: t.Optional(GdataObjectIdSchema),
    path: t.Optional(t.String({ description: 'gdata' })),
    referenceType: t.Optional(
      t.UnionEnum(
        [
          'PATH',
          'BLOB_REF',
          'INLINE',
          'GET_MEDIA',
          'COMPOSITE_MEDIA',
          'BIGSTORE_REF',
          'DIFF_VERSION_RESPONSE',
          'DIFF_CHECKSUMS_RESPONSE',
          'DIFF_DOWNLOAD_RESPONSE',
          'DIFF_UPLOAD_REQUEST',
          'DIFF_UPLOAD_RESPONSE',
          'COSMO_BINARY_REFERENCE',
          'ARBITRARY_BYTES',
        ],
        { description: 'gdata', default: undefined },
      ),
    ),
    sha1Hash: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    sha256Hash: t.Optional(t.String({ format: 'byte', description: 'gdata' })),
    timestamp: t.Optional(t.String({ description: 'gdata' })),
    token: t.Optional(t.String({ description: 'gdata' })),
  },
  { description: 'gdata' },
)

export const JobSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'The creation date/time of the job.' })),
    expireTime: t.Optional(
      t.String({
        description:
          'The date/time when this job will expire/expired. After a job expired, no new reports are generated.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'The server-generated ID of the job (max. 40 characters).' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the job (max. 100 characters).' })),
    reportTypeId: t.Optional(
      t.String({
        description: 'The type of reports this job creates. Corresponds to the ID of a ReportType.',
      }),
    ),
    systemManaged: t.Optional(
      t.Boolean({
        description:
          'True if this a system-managed job that cannot be modified by the user; otherwise false.',
      }),
    ),
  },
  { description: 'A job creating reports of a specific type.' },
)

export const ListJobsResponseSchema = t.Object(
  {
    jobs: t.Optional(t.Array(JobSchema, { description: 'The list of jobs.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this value in the ListJobsRequest.page_token field in the subsequent call to `ListJobs` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for ReportingService.ListJobs.' },
)

export const ReportTypeSchema = t.Object(
  {
    deprecateTime: t.Optional(
      t.String({ description: 'The date/time when this report type was/will be deprecated.' }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the report type (max. 100 characters).' })),
    name: t.Optional(
      t.String({ description: 'The name of the report type (max. 100 characters).' }),
    ),
    systemManaged: t.Optional(
      t.Boolean({
        description:
          'True if this a system-managed report type; otherwise false. Reporting jobs for system-managed report types are created automatically and can thus not be used in the `CreateJob` method.',
      }),
    ),
  },
  { description: 'A report type.' },
)

export const ListReportTypesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this value in the ListReportTypesRequest.page_token field in the subsequent call to `ListReportTypes` method to retrieve the next page of results.',
      }),
    ),
    reportTypes: t.Optional(
      t.Array(ReportTypeSchema, { description: 'The list of report types.' }),
    ),
  },
  { description: 'Response message for ReportingService.ListReportTypes.' },
)

export const ReportSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'The date/time when this report was created.' }),
    ),
    downloadUrl: t.Optional(
      t.String({
        description: 'The URL from which the report can be downloaded (max. 1000 characters).',
      }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'The end of the time period that the report instance covers. The value is exclusive.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The server-generated ID of the report.' })),
    jobExpireTime: t.Optional(
      t.String({
        description: 'The date/time when the job this report belongs to will expire/expired.',
      }),
    ),
    jobId: t.Optional(t.String({ description: 'The ID of the job that created this report.' })),
    startTime: t.Optional(
      t.String({
        description:
          'The start of the time period that the report instance covers. The value is inclusive.',
      }),
    ),
  },
  {
    description:
      "A report's metadata including the URL from which the report itself can be downloaded.",
  },
)

export const ListReportsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this value in the ListReportsRequest.page_token field in the subsequent call to `ListReports` method to retrieve the next page of results.',
      }),
    ),
    reports: t.Optional(t.Array(ReportSchema, { description: 'The list of report types.' })),
  },
  { description: 'Response message for ReportingService.ListReports.' },
)
