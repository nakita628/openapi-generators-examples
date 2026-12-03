import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GdataBlobstore2InfoSchema = type({
  'blobGeneration?': type('string').describe('gdata'),
  'blobId?': type('string').describe('gdata'),
  'downloadReadHandle?': type('string').describe('gdata'),
  'readToken?': type('string').describe('gdata'),
  'uploadMetadataContainer?': type('string').describe('gdata'),
}).describe('gdata')

export type GdataBlobstore2Info = typeof GdataBlobstore2InfoSchema.infer

export const GdataObjectIdSchema = type({
  'bucketName?': type('string').describe('gdata'),
  'generation?': type('string').describe('gdata'),
  'objectName?': type('string').describe('gdata'),
}).describe('gdata')

export type GdataObjectId = typeof GdataObjectIdSchema.infer

export const GdataCompositeMediaSchema = type({
  'blobRef?': type('string').describe('gdata'),
  'blobstore2Info?': GdataBlobstore2InfoSchema.describe('gdata'),
  'cosmoBinaryReference?': type('string').describe('gdata'),
  'crc32cHash?': type('number.integer >= 0 & number.integer <= 4294967295').describe('gdata'),
  'inline?': type('string').describe('gdata'),
  'length?': type('string').describe('gdata'),
  'md5Hash?': type('string').describe('gdata'),
  'objectId?': GdataObjectIdSchema.describe('gdata'),
  'path?': type('string').describe('gdata'),
  'referenceType?': type(
    "'PATH' | 'BLOB_REF' | 'INLINE' | 'BIGSTORE_REF' | 'COSMO_BINARY_REFERENCE'",
  ).describe('gdata'),
  'sha1Hash?': type('string').describe('gdata'),
}).describe('gdata')

export type GdataCompositeMedia = typeof GdataCompositeMediaSchema.infer

export const GdataContentTypeInfoSchema = type({
  'bestGuess?': type('string').describe('gdata'),
  'fromBytes?': type('string').describe('gdata'),
  'fromFileName?': type('string').describe('gdata'),
  'fromHeader?': type('string').describe('gdata'),
  'fromUrlPath?': type('string').describe('gdata'),
}).describe('gdata')

export type GdataContentTypeInfo = typeof GdataContentTypeInfoSchema.infer

export const GdataDiffChecksumsResponseSchema = type({
  'checksumsLocation?': GdataCompositeMediaSchema.describe('gdata'),
  'chunkSizeBytes?': type('string').describe('gdata'),
  'objectLocation?': GdataCompositeMediaSchema.describe('gdata'),
  'objectSizeBytes?': type('string').describe('gdata'),
  'objectVersion?': type('string').describe('gdata'),
}).describe('gdata')

export type GdataDiffChecksumsResponse = typeof GdataDiffChecksumsResponseSchema.infer

export const GdataDiffDownloadResponseSchema = type({
  'objectLocation?': GdataCompositeMediaSchema.describe('gdata'),
}).describe('gdata')

export type GdataDiffDownloadResponse = typeof GdataDiffDownloadResponseSchema.infer

export const GdataDiffUploadRequestSchema = type({
  'checksumsInfo?': GdataCompositeMediaSchema.describe('gdata'),
  'objectInfo?': GdataCompositeMediaSchema.describe('gdata'),
  'objectVersion?': type('string').describe('gdata'),
}).describe('gdata')

export type GdataDiffUploadRequest = typeof GdataDiffUploadRequestSchema.infer

export const GdataDiffUploadResponseSchema = type({
  'objectVersion?': type('string').describe('gdata'),
  'originalObject?': GdataCompositeMediaSchema.describe('gdata'),
}).describe('gdata')

export type GdataDiffUploadResponse = typeof GdataDiffUploadResponseSchema.infer

export const GdataDiffVersionResponseSchema = type({
  'objectSizeBytes?': type('string').describe('gdata'),
  'objectVersion?': type('string').describe('gdata'),
}).describe('gdata')

export type GdataDiffVersionResponse = typeof GdataDiffVersionResponseSchema.infer

export const GdataDownloadParametersSchema = type({
  'allowGzipCompression?': type('boolean').describe('gdata'),
  'ignoreRange?': type('boolean').describe('gdata'),
}).describe('gdata')

export type GdataDownloadParameters = typeof GdataDownloadParametersSchema.infer

export const GdataMediaSchema = type({
  'algorithm?': type('string').describe('gdata'),
  'bigstoreObjectRef?': type('string').describe('gdata'),
  'blobRef?': type('string').describe('gdata'),
  'blobstore2Info?': GdataBlobstore2InfoSchema.describe('gdata'),
  'compositeMedia?': type(GdataCompositeMediaSchema).array().describe('gdata'),
  'contentType?': type('string').describe('gdata'),
  'contentTypeInfo?': GdataContentTypeInfoSchema.describe('gdata'),
  'cosmoBinaryReference?': type('string').describe('gdata'),
  'crc32cHash?': type('number.integer >= 0 & number.integer <= 4294967295').describe('gdata'),
  'diffChecksumsResponse?': GdataDiffChecksumsResponseSchema.describe('gdata'),
  'diffDownloadResponse?': GdataDiffDownloadResponseSchema.describe('gdata'),
  'diffUploadRequest?': GdataDiffUploadRequestSchema.describe('gdata'),
  'diffUploadResponse?': GdataDiffUploadResponseSchema.describe('gdata'),
  'diffVersionResponse?': GdataDiffVersionResponseSchema.describe('gdata'),
  'downloadParameters?': GdataDownloadParametersSchema.describe('gdata'),
  'filename?': type('string').describe('gdata'),
  'hash?': type('string').describe('gdata'),
  'hashVerified?': type('boolean').describe('gdata'),
  'inline?': type('string').describe('gdata'),
  'isPotentialRetry?': type('boolean').describe('gdata'),
  'length?': type('string').describe('gdata'),
  'md5Hash?': type('string').describe('gdata'),
  'mediaId?': type('string').describe('gdata'),
  'objectId?': GdataObjectIdSchema.describe('gdata'),
  'path?': type('string').describe('gdata'),
  'referenceType?': type(
    "'PATH' | 'BLOB_REF' | 'INLINE' | 'GET_MEDIA' | 'COMPOSITE_MEDIA' | 'BIGSTORE_REF' | 'DIFF_VERSION_RESPONSE' | 'DIFF_CHECKSUMS_RESPONSE' | 'DIFF_DOWNLOAD_RESPONSE' | 'DIFF_UPLOAD_REQUEST' | 'DIFF_UPLOAD_RESPONSE' | 'COSMO_BINARY_REFERENCE' | 'ARBITRARY_BYTES'",
  ).describe('gdata'),
  'sha1Hash?': type('string').describe('gdata'),
  'sha256Hash?': type('string').describe('gdata'),
  'timestamp?': type('string').describe('gdata'),
  'token?': type('string').describe('gdata'),
}).describe('gdata')

export type GdataMedia = typeof GdataMediaSchema.infer

export const JobSchema = type({
  'createTime?': type('string').describe('The creation date/time of the job.'),
  'expireTime?': type('string').describe(
    'The date/time when this job will expire/expired. After a job expired, no new reports are generated.',
  ),
  'id?': type('string').describe('The server-generated ID of the job (max. 40 characters).'),
  'name?': type('string').describe('The name of the job (max. 100 characters).'),
  'reportTypeId?': type('string').describe(
    'The type of reports this job creates. Corresponds to the ID of a ReportType.',
  ),
  'systemManaged?': type('boolean').describe(
    'True if this a system-managed job that cannot be modified by the user; otherwise false.',
  ),
}).describe('A job creating reports of a specific type.')

export type Job = typeof JobSchema.infer

export const ListJobsResponseSchema = type({
  'jobs?': type(JobSchema).array().describe('The list of jobs.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in the ListJobsRequest.page_token field in the subsequent call to `ListJobs` method to retrieve the next page of results.',
  ),
}).describe('Response message for ReportingService.ListJobs.')

export type ListJobsResponse = typeof ListJobsResponseSchema.infer

export const ReportTypeSchema = type({
  'deprecateTime?': type('string').describe(
    'The date/time when this report type was/will be deprecated.',
  ),
  'id?': type('string').describe('The ID of the report type (max. 100 characters).'),
  'name?': type('string').describe('The name of the report type (max. 100 characters).'),
  'systemManaged?': type('boolean').describe(
    'True if this a system-managed report type; otherwise false. Reporting jobs for system-managed report types are created automatically and can thus not be used in the `CreateJob` method.',
  ),
}).describe('A report type.')

export type ReportType = typeof ReportTypeSchema.infer

export const ListReportTypesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in the ListReportTypesRequest.page_token field in the subsequent call to `ListReportTypes` method to retrieve the next page of results.',
  ),
  'reportTypes?': type(ReportTypeSchema).array().describe('The list of report types.'),
}).describe('Response message for ReportingService.ListReportTypes.')

export type ListReportTypesResponse = typeof ListReportTypesResponseSchema.infer

export const ReportSchema = type({
  'createTime?': type('string').describe('The date/time when this report was created.'),
  'downloadUrl?': type('string').describe(
    'The URL from which the report can be downloaded (max. 1000 characters).',
  ),
  'endTime?': type('string').describe(
    'The end of the time period that the report instance covers. The value is exclusive.',
  ),
  'id?': type('string').describe('The server-generated ID of the report.'),
  'jobExpireTime?': type('string').describe(
    'The date/time when the job this report belongs to will expire/expired.',
  ),
  'jobId?': type('string').describe('The ID of the job that created this report.'),
  'startTime?': type('string').describe(
    'The start of the time period that the report instance covers. The value is inclusive.',
  ),
}).describe("A report's metadata including the URL from which the report itself can be downloaded.")

export type Report = typeof ReportSchema.infer

export const ListReportsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in the ListReportsRequest.page_token field in the subsequent call to `ListReports` method to retrieve the next page of results.',
  ),
  'reports?': type(ReportSchema).array().describe('The list of report types.'),
}).describe('Response message for ReportingService.ListReports.')

export type ListReportsResponse = typeof ListReportsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeSystemManaged?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'onBehalfOfContentOwner?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobsResponseSchema['~standard'] },
})

export const postV1JobsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  json: { '~standard': JobSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const getV1JobsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  response: { '~standard': JobSchema['~standard'] },
})

export const deleteV1JobsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1JobsJobIdReportsHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'createdAfter?': 'string',
      'onBehalfOfContentOwner?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'startTimeAtOrAfter?': 'string',
      'startTimeBefore?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReportsResponseSchema['~standard'] },
})

export const getV1JobsJobIdReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string', reportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'onBehalfOfContentOwner?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReportSchema['~standard'] },
})

export const getV1MediaResourceNameHandler = defineHandler({
  param: { '~standard': type({ resourceName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GdataMediaSchema['~standard'] },
})

export const getV1ReportTypesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeSystemManaged?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'onBehalfOfContentOwner?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReportTypesResponseSchema['~standard'] },
})
