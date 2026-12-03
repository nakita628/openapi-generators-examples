import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GdataBlobstore2InfoSchema = v.pipe(
  v.partial(
    v.object({
      blobGeneration: v.pipe(v.string(), v.description('gdata')),
      blobId: v.pipe(v.string(), v.description('gdata')),
      downloadReadHandle: v.pipe(v.string(), v.description('gdata')),
      readToken: v.pipe(v.string(), v.description('gdata')),
      uploadMetadataContainer: v.pipe(v.string(), v.description('gdata')),
    }),
  ),
  v.description('gdata'),
)

export type GdataBlobstore2Info = v.InferOutput<typeof GdataBlobstore2InfoSchema>

export const GdataObjectIdSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.pipe(v.string(), v.description('gdata')),
      generation: v.pipe(v.string(), v.description('gdata')),
      objectName: v.pipe(v.string(), v.description('gdata')),
    }),
  ),
  v.description('gdata'),
)

export type GdataObjectId = v.InferOutput<typeof GdataObjectIdSchema>

export const GdataCompositeMediaSchema = v.pipe(
  v.partial(
    v.object({
      blobRef: v.pipe(v.string(), v.description('gdata')),
      blobstore2Info: v.pipe(GdataBlobstore2InfoSchema, v.description('gdata')),
      cosmoBinaryReference: v.pipe(v.string(), v.description('gdata')),
      crc32cHash: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('gdata'),
      ),
      inline: v.pipe(v.string(), v.description('gdata')),
      length: v.pipe(v.string(), v.description('gdata')),
      md5Hash: v.pipe(v.string(), v.description('gdata')),
      objectId: v.pipe(GdataObjectIdSchema, v.description('gdata')),
      path: v.pipe(v.string(), v.description('gdata')),
      referenceType: v.pipe(
        v.picklist(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE']),
        v.description('gdata'),
      ),
      sha1Hash: v.pipe(v.string(), v.description('gdata')),
    }),
  ),
  v.description('gdata'),
)

export type GdataCompositeMedia = v.InferOutput<typeof GdataCompositeMediaSchema>

export const GdataContentTypeInfoSchema = v.pipe(
  v.partial(
    v.object({
      bestGuess: v.pipe(v.string(), v.description('gdata')),
      fromBytes: v.pipe(v.string(), v.description('gdata')),
      fromFileName: v.pipe(v.string(), v.description('gdata')),
      fromHeader: v.pipe(v.string(), v.description('gdata')),
      fromUrlPath: v.pipe(v.string(), v.description('gdata')),
    }),
  ),
  v.description('gdata'),
)

export type GdataContentTypeInfo = v.InferOutput<typeof GdataContentTypeInfoSchema>

export const GdataDiffChecksumsResponseSchema = v.pipe(
  v.partial(
    v.object({
      checksumsLocation: v.pipe(GdataCompositeMediaSchema, v.description('gdata')),
      chunkSizeBytes: v.pipe(v.string(), v.description('gdata')),
      objectLocation: v.pipe(GdataCompositeMediaSchema, v.description('gdata')),
      objectSizeBytes: v.pipe(v.string(), v.description('gdata')),
      objectVersion: v.pipe(v.string(), v.description('gdata')),
    }),
  ),
  v.description('gdata'),
)

export type GdataDiffChecksumsResponse = v.InferOutput<typeof GdataDiffChecksumsResponseSchema>

export const GdataDiffDownloadResponseSchema = v.pipe(
  v.partial(
    v.object({ objectLocation: v.pipe(GdataCompositeMediaSchema, v.description('gdata')) }),
  ),
  v.description('gdata'),
)

export type GdataDiffDownloadResponse = v.InferOutput<typeof GdataDiffDownloadResponseSchema>

export const GdataDiffUploadRequestSchema = v.pipe(
  v.partial(
    v.object({
      checksumsInfo: v.pipe(GdataCompositeMediaSchema, v.description('gdata')),
      objectInfo: v.pipe(GdataCompositeMediaSchema, v.description('gdata')),
      objectVersion: v.pipe(v.string(), v.description('gdata')),
    }),
  ),
  v.description('gdata'),
)

export type GdataDiffUploadRequest = v.InferOutput<typeof GdataDiffUploadRequestSchema>

export const GdataDiffUploadResponseSchema = v.pipe(
  v.partial(
    v.object({
      objectVersion: v.pipe(v.string(), v.description('gdata')),
      originalObject: v.pipe(GdataCompositeMediaSchema, v.description('gdata')),
    }),
  ),
  v.description('gdata'),
)

export type GdataDiffUploadResponse = v.InferOutput<typeof GdataDiffUploadResponseSchema>

export const GdataDiffVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      objectSizeBytes: v.pipe(v.string(), v.description('gdata')),
      objectVersion: v.pipe(v.string(), v.description('gdata')),
    }),
  ),
  v.description('gdata'),
)

export type GdataDiffVersionResponse = v.InferOutput<typeof GdataDiffVersionResponseSchema>

export const GdataDownloadParametersSchema = v.pipe(
  v.partial(
    v.object({
      allowGzipCompression: v.pipe(v.boolean(), v.description('gdata')),
      ignoreRange: v.pipe(v.boolean(), v.description('gdata')),
    }),
  ),
  v.description('gdata'),
)

export type GdataDownloadParameters = v.InferOutput<typeof GdataDownloadParametersSchema>

export const GdataMediaSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(v.string(), v.description('gdata')),
      bigstoreObjectRef: v.pipe(v.string(), v.description('gdata')),
      blobRef: v.pipe(v.string(), v.description('gdata')),
      blobstore2Info: v.pipe(GdataBlobstore2InfoSchema, v.description('gdata')),
      compositeMedia: v.pipe(v.array(GdataCompositeMediaSchema), v.description('gdata')),
      contentType: v.pipe(v.string(), v.description('gdata')),
      contentTypeInfo: v.pipe(GdataContentTypeInfoSchema, v.description('gdata')),
      cosmoBinaryReference: v.pipe(v.string(), v.description('gdata')),
      crc32cHash: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('gdata'),
      ),
      diffChecksumsResponse: v.pipe(GdataDiffChecksumsResponseSchema, v.description('gdata')),
      diffDownloadResponse: v.pipe(GdataDiffDownloadResponseSchema, v.description('gdata')),
      diffUploadRequest: v.pipe(GdataDiffUploadRequestSchema, v.description('gdata')),
      diffUploadResponse: v.pipe(GdataDiffUploadResponseSchema, v.description('gdata')),
      diffVersionResponse: v.pipe(GdataDiffVersionResponseSchema, v.description('gdata')),
      downloadParameters: v.pipe(GdataDownloadParametersSchema, v.description('gdata')),
      filename: v.pipe(v.string(), v.description('gdata')),
      hash: v.pipe(v.string(), v.description('gdata')),
      hashVerified: v.pipe(v.boolean(), v.description('gdata')),
      inline: v.pipe(v.string(), v.description('gdata')),
      isPotentialRetry: v.pipe(v.boolean(), v.description('gdata')),
      length: v.pipe(v.string(), v.description('gdata')),
      md5Hash: v.pipe(v.string(), v.description('gdata')),
      mediaId: v.pipe(v.string(), v.description('gdata')),
      objectId: v.pipe(GdataObjectIdSchema, v.description('gdata')),
      path: v.pipe(v.string(), v.description('gdata')),
      referenceType: v.pipe(
        v.picklist([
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
        ]),
        v.description('gdata'),
      ),
      sha1Hash: v.pipe(v.string(), v.description('gdata')),
      sha256Hash: v.pipe(v.string(), v.description('gdata')),
      timestamp: v.pipe(v.string(), v.description('gdata')),
      token: v.pipe(v.string(), v.description('gdata')),
    }),
  ),
  v.description('gdata'),
)

export type GdataMedia = v.InferOutput<typeof GdataMediaSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('The creation date/time of the job.')),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'The date/time when this job will expire/expired. After a job expired, no new reports are generated.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The server-generated ID of the job (max. 40 characters).'),
      ),
      name: v.pipe(v.string(), v.description('The name of the job (max. 100 characters).')),
      reportTypeId: v.pipe(
        v.string(),
        v.description(
          'The type of reports this job creates. Corresponds to the ID of a ReportType.',
        ),
      ),
      systemManaged: v.pipe(
        v.boolean(),
        v.description(
          'True if this a system-managed job that cannot be modified by the user; otherwise false.',
        ),
      ),
    }),
  ),
  v.description('A job creating reports of a specific type.'),
)

export type Job = v.InferOutput<typeof JobSchema>

export const ListJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobs: v.pipe(v.array(JobSchema), v.description('The list of jobs.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve next page of results. Pass this value in the ListJobsRequest.page_token field in the subsequent call to `ListJobs` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for ReportingService.ListJobs.'),
)

export type ListJobsResponse = v.InferOutput<typeof ListJobsResponseSchema>

export const ReportTypeSchema = v.pipe(
  v.partial(
    v.object({
      deprecateTime: v.pipe(
        v.string(),
        v.description('The date/time when this report type was/will be deprecated.'),
      ),
      id: v.pipe(v.string(), v.description('The ID of the report type (max. 100 characters).')),
      name: v.pipe(v.string(), v.description('The name of the report type (max. 100 characters).')),
      systemManaged: v.pipe(
        v.boolean(),
        v.description(
          'True if this a system-managed report type; otherwise false. Reporting jobs for system-managed report types are created automatically and can thus not be used in the `CreateJob` method.',
        ),
      ),
    }),
  ),
  v.description('A report type.'),
)

export type ReportType = v.InferOutput<typeof ReportTypeSchema>

export const ListReportTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve next page of results. Pass this value in the ListReportTypesRequest.page_token field in the subsequent call to `ListReportTypes` method to retrieve the next page of results.',
        ),
      ),
      reportTypes: v.pipe(v.array(ReportTypeSchema), v.description('The list of report types.')),
    }),
  ),
  v.description('Response message for ReportingService.ListReportTypes.'),
)

export type ListReportTypesResponse = v.InferOutput<typeof ListReportTypesResponseSchema>

export const ReportSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('The date/time when this report was created.')),
      downloadUrl: v.pipe(
        v.string(),
        v.description('The URL from which the report can be downloaded (max. 1000 characters).'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'The end of the time period that the report instance covers. The value is exclusive.',
        ),
      ),
      id: v.pipe(v.string(), v.description('The server-generated ID of the report.')),
      jobExpireTime: v.pipe(
        v.string(),
        v.description('The date/time when the job this report belongs to will expire/expired.'),
      ),
      jobId: v.pipe(v.string(), v.description('The ID of the job that created this report.')),
      startTime: v.pipe(
        v.string(),
        v.description(
          'The start of the time period that the report instance covers. The value is inclusive.',
        ),
      ),
    }),
  ),
  v.description(
    "A report's metadata including the URL from which the report itself can be downloaded.",
  ),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ListReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve next page of results. Pass this value in the ListReportsRequest.page_token field in the subsequent call to `ListReports` method to retrieve the next page of results.',
        ),
      ),
      reports: v.pipe(v.array(ReportSchema), v.description('The list of report types.')),
    }),
  ),
  v.description('Response message for ReportingService.ListReports.'),
)

export type ListReportsResponse = v.InferOutput<typeof ListReportsResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      includeSystemManaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      onBehalfOfContentOwner: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListJobsResponseSchema,
})

export const postV1JobsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      onBehalfOfContentOwner: v.string(),
    }),
  ),
  json: JobSchema,
  response: JobSchema,
})

export const getV1JobsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      onBehalfOfContentOwner: v.string(),
    }),
  ),
  response: JobSchema,
})

export const deleteV1JobsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      onBehalfOfContentOwner: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const getV1JobsJobIdReportsHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      createdAfter: v.string(),
      onBehalfOfContentOwner: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      startTimeAtOrAfter: v.string(),
      startTimeBefore: v.string(),
    }),
  ),
  response: ListReportsResponseSchema,
})

export const getV1JobsJobIdReportsReportIdHandler = defineHandler({
  param: v.object({ jobId: v.string(), reportId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      onBehalfOfContentOwner: v.string(),
    }),
  ),
  response: ReportSchema,
})

export const getV1MediaResourceNameHandler = defineHandler({
  param: v.object({ resourceName: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GdataMediaSchema,
})

export const getV1ReportTypesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      includeSystemManaged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      onBehalfOfContentOwner: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListReportTypesResponseSchema,
})
