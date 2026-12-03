import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GdataBlobstore2InfoSchema = Schema.Struct({
  blobGeneration: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  blobId: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  downloadReadHandle: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  readToken: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  uploadMetadataContainer: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
}).annotate({ description: 'gdata' })

export type GdataBlobstore2Info = Schema.Schema.Type<typeof GdataBlobstore2InfoSchema>

export const GdataObjectIdSchema = Schema.Struct({
  bucketName: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  generation: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  objectName: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
}).annotate({ description: 'gdata' })

export type GdataObjectId = Schema.Schema.Type<typeof GdataObjectIdSchema>

export const GdataCompositeMediaSchema = Schema.Struct({
  blobRef: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  blobstore2Info: Schema.optionalKey(GdataBlobstore2InfoSchema.annotate({ description: 'gdata' })),
  cosmoBinaryReference: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  crc32cHash: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'gdata' }),
  ),
  inline: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  length: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  md5Hash: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  objectId: Schema.optionalKey(GdataObjectIdSchema.annotate({ description: 'gdata' })),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  referenceType: Schema.optionalKey(
    Schema.Literals([
      'PATH',
      'BLOB_REF',
      'INLINE',
      'BIGSTORE_REF',
      'COSMO_BINARY_REFERENCE',
    ]).annotate({ description: 'gdata' }),
  ),
  sha1Hash: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
}).annotate({ description: 'gdata' })

export type GdataCompositeMedia = Schema.Schema.Type<typeof GdataCompositeMediaSchema>

export const GdataContentTypeInfoSchema = Schema.Struct({
  bestGuess: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  fromBytes: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  fromFileName: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  fromHeader: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  fromUrlPath: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
}).annotate({ description: 'gdata' })

export type GdataContentTypeInfo = Schema.Schema.Type<typeof GdataContentTypeInfoSchema>

export const GdataDiffChecksumsResponseSchema = Schema.Struct({
  checksumsLocation: Schema.optionalKey(
    GdataCompositeMediaSchema.annotate({ description: 'gdata' }),
  ),
  chunkSizeBytes: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  objectLocation: Schema.optionalKey(GdataCompositeMediaSchema.annotate({ description: 'gdata' })),
  objectSizeBytes: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  objectVersion: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
}).annotate({ description: 'gdata' })

export type GdataDiffChecksumsResponse = Schema.Schema.Type<typeof GdataDiffChecksumsResponseSchema>

export const GdataDiffDownloadResponseSchema = Schema.Struct({
  objectLocation: Schema.optionalKey(GdataCompositeMediaSchema.annotate({ description: 'gdata' })),
}).annotate({ description: 'gdata' })

export type GdataDiffDownloadResponse = Schema.Schema.Type<typeof GdataDiffDownloadResponseSchema>

export const GdataDiffUploadRequestSchema = Schema.Struct({
  checksumsInfo: Schema.optionalKey(GdataCompositeMediaSchema.annotate({ description: 'gdata' })),
  objectInfo: Schema.optionalKey(GdataCompositeMediaSchema.annotate({ description: 'gdata' })),
  objectVersion: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
}).annotate({ description: 'gdata' })

export type GdataDiffUploadRequest = Schema.Schema.Type<typeof GdataDiffUploadRequestSchema>

export const GdataDiffUploadResponseSchema = Schema.Struct({
  objectVersion: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  originalObject: Schema.optionalKey(GdataCompositeMediaSchema.annotate({ description: 'gdata' })),
}).annotate({ description: 'gdata' })

export type GdataDiffUploadResponse = Schema.Schema.Type<typeof GdataDiffUploadResponseSchema>

export const GdataDiffVersionResponseSchema = Schema.Struct({
  objectSizeBytes: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  objectVersion: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
}).annotate({ description: 'gdata' })

export type GdataDiffVersionResponse = Schema.Schema.Type<typeof GdataDiffVersionResponseSchema>

export const GdataDownloadParametersSchema = Schema.Struct({
  allowGzipCompression: Schema.optionalKey(Schema.Boolean.annotate({ description: 'gdata' })),
  ignoreRange: Schema.optionalKey(Schema.Boolean.annotate({ description: 'gdata' })),
}).annotate({ description: 'gdata' })

export type GdataDownloadParameters = Schema.Schema.Type<typeof GdataDownloadParametersSchema>

export const GdataMediaSchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  bigstoreObjectRef: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  blobRef: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  blobstore2Info: Schema.optionalKey(GdataBlobstore2InfoSchema.annotate({ description: 'gdata' })),
  compositeMedia: Schema.optionalKey(
    Schema.Array(GdataCompositeMediaSchema).annotate({ description: 'gdata' }),
  ),
  contentType: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  contentTypeInfo: Schema.optionalKey(
    GdataContentTypeInfoSchema.annotate({ description: 'gdata' }),
  ),
  cosmoBinaryReference: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  crc32cHash: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'gdata' }),
  ),
  diffChecksumsResponse: Schema.optionalKey(
    GdataDiffChecksumsResponseSchema.annotate({ description: 'gdata' }),
  ),
  diffDownloadResponse: Schema.optionalKey(
    GdataDiffDownloadResponseSchema.annotate({ description: 'gdata' }),
  ),
  diffUploadRequest: Schema.optionalKey(
    GdataDiffUploadRequestSchema.annotate({ description: 'gdata' }),
  ),
  diffUploadResponse: Schema.optionalKey(
    GdataDiffUploadResponseSchema.annotate({ description: 'gdata' }),
  ),
  diffVersionResponse: Schema.optionalKey(
    GdataDiffVersionResponseSchema.annotate({ description: 'gdata' }),
  ),
  downloadParameters: Schema.optionalKey(
    GdataDownloadParametersSchema.annotate({ description: 'gdata' }),
  ),
  filename: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  hash: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  hashVerified: Schema.optionalKey(Schema.Boolean.annotate({ description: 'gdata' })),
  inline: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  isPotentialRetry: Schema.optionalKey(Schema.Boolean.annotate({ description: 'gdata' })),
  length: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  md5Hash: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  mediaId: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  objectId: Schema.optionalKey(GdataObjectIdSchema.annotate({ description: 'gdata' })),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  referenceType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'gdata' }),
  ),
  sha1Hash: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  sha256Hash: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  timestamp: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
  token: Schema.optionalKey(Schema.String.annotate({ description: 'gdata' })),
}).annotate({ description: 'gdata' })

export type GdataMedia = Schema.Schema.Type<typeof GdataMediaSchema>

export const JobSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation date/time of the job.' }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date/time when this job will expire/expired. After a job expired, no new reports are generated.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The server-generated ID of the job (max. 40 characters).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the job (max. 100 characters).' }),
  ),
  reportTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of reports this job creates. Corresponds to the ID of a ReportType.',
    }),
  ),
  systemManaged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if this a system-managed job that cannot be modified by the user; otherwise false.',
    }),
  ),
}).annotate({ description: 'A job creating reports of a specific type.' })

export type Job = Schema.Schema.Type<typeof JobSchema>

export const ListJobsResponseSchema = Schema.Struct({
  jobs: Schema.optionalKey(Schema.Array(JobSchema).annotate({ description: 'The list of jobs.' })),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass this value in the ListJobsRequest.page_token field in the subsequent call to `ListJobs` method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for ReportingService.ListJobs.' })

export type ListJobsResponse = Schema.Schema.Type<typeof ListJobsResponseSchema>

export const ReportTypeSchema = Schema.Struct({
  deprecateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date/time when this report type was/will be deprecated.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the report type (max. 100 characters).' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the report type (max. 100 characters).' }),
  ),
  systemManaged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if this a system-managed report type; otherwise false. Reporting jobs for system-managed report types are created automatically and can thus not be used in the `CreateJob` method.',
    }),
  ),
}).annotate({ description: 'A report type.' })

export type ReportType = Schema.Schema.Type<typeof ReportTypeSchema>

export const ListReportTypesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass this value in the ListReportTypesRequest.page_token field in the subsequent call to `ListReportTypes` method to retrieve the next page of results.',
    }),
  ),
  reportTypes: Schema.optionalKey(
    Schema.Array(ReportTypeSchema).annotate({ description: 'The list of report types.' }),
  ),
}).annotate({ description: 'Response message for ReportingService.ListReportTypes.' })

export type ListReportTypesResponse = Schema.Schema.Type<typeof ListReportTypesResponseSchema>

export const ReportSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date/time when this report was created.' }),
  ),
  downloadUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL from which the report can be downloaded (max. 1000 characters).',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end of the time period that the report instance covers. The value is exclusive.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The server-generated ID of the report.' }),
  ),
  jobExpireTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date/time when the job this report belongs to will expire/expired.',
    }),
  ),
  jobId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the job that created this report.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start of the time period that the report instance covers. The value is inclusive.',
    }),
  ),
}).annotate({
  description:
    "A report's metadata including the URL from which the report itself can be downloaded.",
})

export type Report = Schema.Schema.Type<typeof ReportSchema>

export const ListReportsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass this value in the ListReportsRequest.page_token field in the subsequent call to `ListReports` method to retrieve the next page of results.',
    }),
  ),
  reports: Schema.optionalKey(
    Schema.Array(ReportSchema).annotate({ description: 'The list of report types.' }),
  ),
}).annotate({ description: 'Response message for ReportingService.ListReports.' })

export type ListReportsResponse = Schema.Schema.Type<typeof ListReportsResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/yt-analytics-monetary.readonly':
          'View monetary and non-monetary YouTube Analytics reports for your YouTube content',
        'https://www.googleapis.com/auth/yt-analytics.readonly':
          'View YouTube Analytics reports for your YouTube content',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/yt-analytics-monetary.readonly':
          'View monetary and non-monetary YouTube Analytics reports for your YouTube content',
        'https://www.googleapis.com/auth/yt-analytics.readonly':
          'View YouTube Analytics reports for your YouTube content',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1JobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeSystemManaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListJobsResponseSchema),
})

export const postV1JobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(JobSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const getV1JobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const deleteV1JobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1JobsJobIdReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      createdAfter: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      startTimeAtOrAfter: Schema.optionalKey(Schema.String),
      startTimeBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListReportsResponseSchema),
})

export const getV1JobsJobIdReportsReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ jobId: Schema.String, reportId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportSchema),
})

export const getV1MediaResourceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GdataMediaSchema),
})

export const getV1ReportTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeSystemManaged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListReportTypesResponseSchema),
})
