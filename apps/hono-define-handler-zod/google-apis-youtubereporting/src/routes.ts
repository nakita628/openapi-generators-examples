import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GdataBlobstore2InfoSchema = z
  .object({
    blobGeneration: z.string().meta({ description: 'gdata' }).exactOptional(),
    blobId: z.string().meta({ description: 'gdata' }).exactOptional(),
    downloadReadHandle: z.string().meta({ description: 'gdata' }).exactOptional(),
    readToken: z.string().meta({ description: 'gdata' }).exactOptional(),
    uploadMetadataContainer: z.string().meta({ description: 'gdata' }).exactOptional(),
  })
  .meta({ description: 'gdata' })

export type GdataBlobstore2Info = z.infer<typeof GdataBlobstore2InfoSchema>

export const GdataObjectIdSchema = z
  .object({
    bucketName: z.string().meta({ description: 'gdata' }).exactOptional(),
    generation: z.string().meta({ description: 'gdata' }).exactOptional(),
    objectName: z.string().meta({ description: 'gdata' }).exactOptional(),
  })
  .meta({ description: 'gdata' })

export type GdataObjectId = z.infer<typeof GdataObjectIdSchema>

export const GdataCompositeMediaSchema = z
  .object({
    blobRef: z.string().meta({ description: 'gdata' }).exactOptional(),
    blobstore2Info: GdataBlobstore2InfoSchema.meta({ description: 'gdata' }).exactOptional(),
    cosmoBinaryReference: z.string().meta({ description: 'gdata' }).exactOptional(),
    crc32cHash: z.uint32().meta({ description: 'gdata' }).exactOptional(),
    inline: z.string().meta({ description: 'gdata' }).exactOptional(),
    length: z.string().meta({ description: 'gdata' }).exactOptional(),
    md5Hash: z.string().meta({ description: 'gdata' }).exactOptional(),
    objectId: GdataObjectIdSchema.meta({ description: 'gdata' }).exactOptional(),
    path: z.string().meta({ description: 'gdata' }).exactOptional(),
    referenceType: z
      .enum(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE'])
      .meta({ description: 'gdata' })
      .exactOptional(),
    sha1Hash: z.string().meta({ description: 'gdata' }).exactOptional(),
  })
  .meta({ description: 'gdata' })

export type GdataCompositeMedia = z.infer<typeof GdataCompositeMediaSchema>

export const GdataContentTypeInfoSchema = z
  .object({
    bestGuess: z.string().meta({ description: 'gdata' }).exactOptional(),
    fromBytes: z.string().meta({ description: 'gdata' }).exactOptional(),
    fromFileName: z.string().meta({ description: 'gdata' }).exactOptional(),
    fromHeader: z.string().meta({ description: 'gdata' }).exactOptional(),
    fromUrlPath: z.string().meta({ description: 'gdata' }).exactOptional(),
  })
  .meta({ description: 'gdata' })

export type GdataContentTypeInfo = z.infer<typeof GdataContentTypeInfoSchema>

export const GdataDiffChecksumsResponseSchema = z
  .object({
    checksumsLocation: GdataCompositeMediaSchema.meta({ description: 'gdata' }).exactOptional(),
    chunkSizeBytes: z.string().meta({ description: 'gdata' }).exactOptional(),
    objectLocation: GdataCompositeMediaSchema.meta({ description: 'gdata' }).exactOptional(),
    objectSizeBytes: z.string().meta({ description: 'gdata' }).exactOptional(),
    objectVersion: z.string().meta({ description: 'gdata' }).exactOptional(),
  })
  .meta({ description: 'gdata' })

export type GdataDiffChecksumsResponse = z.infer<typeof GdataDiffChecksumsResponseSchema>

export const GdataDiffDownloadResponseSchema = z
  .object({
    objectLocation: GdataCompositeMediaSchema.meta({ description: 'gdata' }).exactOptional(),
  })
  .meta({ description: 'gdata' })

export type GdataDiffDownloadResponse = z.infer<typeof GdataDiffDownloadResponseSchema>

export const GdataDiffUploadRequestSchema = z
  .object({
    checksumsInfo: GdataCompositeMediaSchema.meta({ description: 'gdata' }).exactOptional(),
    objectInfo: GdataCompositeMediaSchema.meta({ description: 'gdata' }).exactOptional(),
    objectVersion: z.string().meta({ description: 'gdata' }).exactOptional(),
  })
  .meta({ description: 'gdata' })

export type GdataDiffUploadRequest = z.infer<typeof GdataDiffUploadRequestSchema>

export const GdataDiffUploadResponseSchema = z
  .object({
    objectVersion: z.string().meta({ description: 'gdata' }).exactOptional(),
    originalObject: GdataCompositeMediaSchema.meta({ description: 'gdata' }).exactOptional(),
  })
  .meta({ description: 'gdata' })

export type GdataDiffUploadResponse = z.infer<typeof GdataDiffUploadResponseSchema>

export const GdataDiffVersionResponseSchema = z
  .object({
    objectSizeBytes: z.string().meta({ description: 'gdata' }).exactOptional(),
    objectVersion: z.string().meta({ description: 'gdata' }).exactOptional(),
  })
  .meta({ description: 'gdata' })

export type GdataDiffVersionResponse = z.infer<typeof GdataDiffVersionResponseSchema>

export const GdataDownloadParametersSchema = z
  .object({
    allowGzipCompression: z.boolean().meta({ description: 'gdata' }).exactOptional(),
    ignoreRange: z.boolean().meta({ description: 'gdata' }).exactOptional(),
  })
  .meta({ description: 'gdata' })

export type GdataDownloadParameters = z.infer<typeof GdataDownloadParametersSchema>

export const GdataMediaSchema = z
  .object({
    algorithm: z.string().meta({ description: 'gdata' }).exactOptional(),
    bigstoreObjectRef: z.string().meta({ description: 'gdata' }).exactOptional(),
    blobRef: z.string().meta({ description: 'gdata' }).exactOptional(),
    blobstore2Info: GdataBlobstore2InfoSchema.meta({ description: 'gdata' }).exactOptional(),
    compositeMedia: z
      .array(GdataCompositeMediaSchema)
      .meta({ description: 'gdata' })
      .exactOptional(),
    contentType: z.string().meta({ description: 'gdata' }).exactOptional(),
    contentTypeInfo: GdataContentTypeInfoSchema.meta({ description: 'gdata' }).exactOptional(),
    cosmoBinaryReference: z.string().meta({ description: 'gdata' }).exactOptional(),
    crc32cHash: z.uint32().meta({ description: 'gdata' }).exactOptional(),
    diffChecksumsResponse: GdataDiffChecksumsResponseSchema.meta({
      description: 'gdata',
    }).exactOptional(),
    diffDownloadResponse: GdataDiffDownloadResponseSchema.meta({
      description: 'gdata',
    }).exactOptional(),
    diffUploadRequest: GdataDiffUploadRequestSchema.meta({ description: 'gdata' }).exactOptional(),
    diffUploadResponse: GdataDiffUploadResponseSchema.meta({
      description: 'gdata',
    }).exactOptional(),
    diffVersionResponse: GdataDiffVersionResponseSchema.meta({
      description: 'gdata',
    }).exactOptional(),
    downloadParameters: GdataDownloadParametersSchema.meta({
      description: 'gdata',
    }).exactOptional(),
    filename: z.string().meta({ description: 'gdata' }).exactOptional(),
    hash: z.string().meta({ description: 'gdata' }).exactOptional(),
    hashVerified: z.boolean().meta({ description: 'gdata' }).exactOptional(),
    inline: z.string().meta({ description: 'gdata' }).exactOptional(),
    isPotentialRetry: z.boolean().meta({ description: 'gdata' }).exactOptional(),
    length: z.string().meta({ description: 'gdata' }).exactOptional(),
    md5Hash: z.string().meta({ description: 'gdata' }).exactOptional(),
    mediaId: z.string().meta({ description: 'gdata' }).exactOptional(),
    objectId: GdataObjectIdSchema.meta({ description: 'gdata' }).exactOptional(),
    path: z.string().meta({ description: 'gdata' }).exactOptional(),
    referenceType: z
      .enum([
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
      ])
      .meta({ description: 'gdata' })
      .exactOptional(),
    sha1Hash: z.string().meta({ description: 'gdata' }).exactOptional(),
    sha256Hash: z.string().meta({ description: 'gdata' }).exactOptional(),
    timestamp: z.string().meta({ description: 'gdata' }).exactOptional(),
    token: z.string().meta({ description: 'gdata' }).exactOptional(),
  })
  .meta({ description: 'gdata' })

export type GdataMedia = z.infer<typeof GdataMediaSchema>

export const JobSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The creation date/time of the job.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'The date/time when this job will expire/expired. After a job expired, no new reports are generated.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The server-generated ID of the job (max. 40 characters).' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the job (max. 100 characters).' })
      .exactOptional(),
    reportTypeId: z
      .string()
      .meta({
        description: 'The type of reports this job creates. Corresponds to the ID of a ReportType.',
      })
      .exactOptional(),
    systemManaged: z
      .boolean()
      .meta({
        description:
          'True if this a system-managed job that cannot be modified by the user; otherwise false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A job creating reports of a specific type.' })

export type Job = z.infer<typeof JobSchema>

export const ListJobsResponseSchema = z
  .object({
    jobs: z.array(JobSchema).meta({ description: 'The list of jobs.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in the ListJobsRequest.page_token field in the subsequent call to `ListJobs` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ReportingService.ListJobs.' })

export type ListJobsResponse = z.infer<typeof ListJobsResponseSchema>

export const ReportTypeSchema = z
  .object({
    deprecateTime: z
      .string()
      .meta({ description: 'The date/time when this report type was/will be deprecated.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the report type (max. 100 characters).' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the report type (max. 100 characters).' })
      .exactOptional(),
    systemManaged: z
      .boolean()
      .meta({
        description:
          'True if this a system-managed report type; otherwise false. Reporting jobs for system-managed report types are created automatically and can thus not be used in the `CreateJob` method.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A report type.' })

export type ReportType = z.infer<typeof ReportTypeSchema>

export const ListReportTypesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in the ListReportTypesRequest.page_token field in the subsequent call to `ListReportTypes` method to retrieve the next page of results.',
      })
      .exactOptional(),
    reportTypes: z
      .array(ReportTypeSchema)
      .meta({ description: 'The list of report types.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ReportingService.ListReportTypes.' })

export type ListReportTypesResponse = z.infer<typeof ListReportTypesResponseSchema>

export const ReportSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The date/time when this report was created.' })
      .exactOptional(),
    downloadUrl: z
      .string()
      .meta({
        description: 'The URL from which the report can be downloaded (max. 1000 characters).',
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'The end of the time period that the report instance covers. The value is exclusive.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The server-generated ID of the report.' }).exactOptional(),
    jobExpireTime: z
      .string()
      .meta({
        description: 'The date/time when the job this report belongs to will expire/expired.',
      })
      .exactOptional(),
    jobId: z
      .string()
      .meta({ description: 'The ID of the job that created this report.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'The start of the time period that the report instance covers. The value is inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A report's metadata including the URL from which the report itself can be downloaded.",
  })

export type Report = z.infer<typeof ReportSchema>

export const ListReportsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in the ListReportsRequest.page_token field in the subsequent call to `ListReports` method to retrieve the next page of results.',
      })
      .exactOptional(),
    reports: z
      .array(ReportSchema)
      .meta({ description: 'The list of report types.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ReportingService.ListReports.' })

export type ListReportsResponse = z.infer<typeof ListReportsResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    includeSystemManaged: z.stringbool().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListJobsResponseSchema,
})

export const postV1JobsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  json: JobSchema,
  response: JobSchema,
})

export const getV1JobsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  response: JobSchema,
})

export const deleteV1JobsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1JobsJobIdReportsHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    startTimeAtOrAfter: z.string().exactOptional(),
    startTimeBefore: z.string().exactOptional(),
  }),
  response: ListReportsResponseSchema,
})

export const getV1JobsJobIdReportsReportIdHandler = defineHandler({
  param: z.object({ jobId: z.string(), reportId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
  }),
  response: ReportSchema,
})

export const getV1MediaResourceNameHandler = defineHandler({
  param: z.object({ resourceName: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GdataMediaSchema,
})

export const getV1ReportTypesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    includeSystemManaged: z.stringbool().exactOptional(),
    onBehalfOfContentOwner: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListReportTypesResponseSchema,
})
