import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GdataBlobstore2InfoSchema = Type.Object(
  {
    blobGeneration: Type.Optional(Type.String({ description: 'gdata' })),
    blobId: Type.Optional(Type.String({ description: 'gdata' })),
    downloadReadHandle: Type.Optional(Type.String({ description: 'gdata' })),
    readToken: Type.Optional(Type.String({ description: 'gdata' })),
    uploadMetadataContainer: Type.Optional(Type.String({ description: 'gdata' })),
  },
  { ref: 'GdataBlobstore2Info', description: 'gdata' },
)

export type GdataBlobstore2Info = Static<typeof GdataBlobstore2InfoSchema>

export const GdataObjectIdSchema = Type.Object(
  {
    bucketName: Type.Optional(Type.String({ description: 'gdata' })),
    generation: Type.Optional(Type.String({ description: 'gdata' })),
    objectName: Type.Optional(Type.String({ description: 'gdata' })),
  },
  { ref: 'GdataObjectId', description: 'gdata' },
)

export type GdataObjectId = Static<typeof GdataObjectIdSchema>

export const GdataCompositeMediaSchema = Type.Object(
  {
    blobRef: Type.Optional(Type.String({ description: 'gdata' })),
    blobstore2Info: Type.Optional(GdataBlobstore2InfoSchema),
    cosmoBinaryReference: Type.Optional(Type.String({ description: 'gdata' })),
    crc32cHash: Type.Optional(Type.Integer({ description: 'gdata' })),
    inline: Type.Optional(Type.String({ description: 'gdata' })),
    length: Type.Optional(Type.String({ description: 'gdata' })),
    md5Hash: Type.Optional(Type.String({ description: 'gdata' })),
    objectId: Type.Optional(GdataObjectIdSchema),
    path: Type.Optional(Type.String({ description: 'gdata' })),
    referenceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PATH'),
          Type.Literal('BLOB_REF'),
          Type.Literal('INLINE'),
          Type.Literal('BIGSTORE_REF'),
          Type.Literal('COSMO_BINARY_REFERENCE'),
        ],
        { description: 'gdata' },
      ),
    ),
    sha1Hash: Type.Optional(Type.String({ description: 'gdata' })),
  },
  { ref: 'GdataCompositeMedia', description: 'gdata' },
)

export type GdataCompositeMedia = Static<typeof GdataCompositeMediaSchema>

export const GdataContentTypeInfoSchema = Type.Object(
  {
    bestGuess: Type.Optional(Type.String({ description: 'gdata' })),
    fromBytes: Type.Optional(Type.String({ description: 'gdata' })),
    fromFileName: Type.Optional(Type.String({ description: 'gdata' })),
    fromHeader: Type.Optional(Type.String({ description: 'gdata' })),
    fromUrlPath: Type.Optional(Type.String({ description: 'gdata' })),
  },
  { ref: 'GdataContentTypeInfo', description: 'gdata' },
)

export type GdataContentTypeInfo = Static<typeof GdataContentTypeInfoSchema>

export const GdataDiffChecksumsResponseSchema = Type.Object(
  {
    checksumsLocation: Type.Optional(GdataCompositeMediaSchema),
    chunkSizeBytes: Type.Optional(Type.String({ description: 'gdata' })),
    objectLocation: Type.Optional(GdataCompositeMediaSchema),
    objectSizeBytes: Type.Optional(Type.String({ description: 'gdata' })),
    objectVersion: Type.Optional(Type.String({ description: 'gdata' })),
  },
  { ref: 'GdataDiffChecksumsResponse', description: 'gdata' },
)

export type GdataDiffChecksumsResponse = Static<typeof GdataDiffChecksumsResponseSchema>

export const GdataDiffDownloadResponseSchema = Type.Object(
  { objectLocation: Type.Optional(GdataCompositeMediaSchema) },
  { ref: 'GdataDiffDownloadResponse', description: 'gdata' },
)

export type GdataDiffDownloadResponse = Static<typeof GdataDiffDownloadResponseSchema>

export const GdataDiffUploadRequestSchema = Type.Object(
  {
    checksumsInfo: Type.Optional(GdataCompositeMediaSchema),
    objectInfo: Type.Optional(GdataCompositeMediaSchema),
    objectVersion: Type.Optional(Type.String({ description: 'gdata' })),
  },
  { ref: 'GdataDiffUploadRequest', description: 'gdata' },
)

export type GdataDiffUploadRequest = Static<typeof GdataDiffUploadRequestSchema>

export const GdataDiffUploadResponseSchema = Type.Object(
  {
    objectVersion: Type.Optional(Type.String({ description: 'gdata' })),
    originalObject: Type.Optional(GdataCompositeMediaSchema),
  },
  { ref: 'GdataDiffUploadResponse', description: 'gdata' },
)

export type GdataDiffUploadResponse = Static<typeof GdataDiffUploadResponseSchema>

export const GdataDiffVersionResponseSchema = Type.Object(
  {
    objectSizeBytes: Type.Optional(Type.String({ description: 'gdata' })),
    objectVersion: Type.Optional(Type.String({ description: 'gdata' })),
  },
  { ref: 'GdataDiffVersionResponse', description: 'gdata' },
)

export type GdataDiffVersionResponse = Static<typeof GdataDiffVersionResponseSchema>

export const GdataDownloadParametersSchema = Type.Object(
  {
    allowGzipCompression: Type.Optional(Type.Boolean({ description: 'gdata' })),
    ignoreRange: Type.Optional(Type.Boolean({ description: 'gdata' })),
  },
  { ref: 'GdataDownloadParameters', description: 'gdata' },
)

export type GdataDownloadParameters = Static<typeof GdataDownloadParametersSchema>

export const GdataMediaSchema = Type.Object(
  {
    algorithm: Type.Optional(Type.String({ description: 'gdata' })),
    bigstoreObjectRef: Type.Optional(Type.String({ description: 'gdata' })),
    blobRef: Type.Optional(Type.String({ description: 'gdata' })),
    blobstore2Info: Type.Optional(GdataBlobstore2InfoSchema),
    compositeMedia: Type.Optional(Type.Array(GdataCompositeMediaSchema, { description: 'gdata' })),
    contentType: Type.Optional(Type.String({ description: 'gdata' })),
    contentTypeInfo: Type.Optional(GdataContentTypeInfoSchema),
    cosmoBinaryReference: Type.Optional(Type.String({ description: 'gdata' })),
    crc32cHash: Type.Optional(Type.Integer({ description: 'gdata' })),
    diffChecksumsResponse: Type.Optional(GdataDiffChecksumsResponseSchema),
    diffDownloadResponse: Type.Optional(GdataDiffDownloadResponseSchema),
    diffUploadRequest: Type.Optional(GdataDiffUploadRequestSchema),
    diffUploadResponse: Type.Optional(GdataDiffUploadResponseSchema),
    diffVersionResponse: Type.Optional(GdataDiffVersionResponseSchema),
    downloadParameters: Type.Optional(GdataDownloadParametersSchema),
    filename: Type.Optional(Type.String({ description: 'gdata' })),
    hash: Type.Optional(Type.String({ description: 'gdata' })),
    hashVerified: Type.Optional(Type.Boolean({ description: 'gdata' })),
    inline: Type.Optional(Type.String({ description: 'gdata' })),
    isPotentialRetry: Type.Optional(Type.Boolean({ description: 'gdata' })),
    length: Type.Optional(Type.String({ description: 'gdata' })),
    md5Hash: Type.Optional(Type.String({ description: 'gdata' })),
    mediaId: Type.Optional(Type.String({ description: 'gdata' })),
    objectId: Type.Optional(GdataObjectIdSchema),
    path: Type.Optional(Type.String({ description: 'gdata' })),
    referenceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PATH'),
          Type.Literal('BLOB_REF'),
          Type.Literal('INLINE'),
          Type.Literal('GET_MEDIA'),
          Type.Literal('COMPOSITE_MEDIA'),
          Type.Literal('BIGSTORE_REF'),
          Type.Literal('DIFF_VERSION_RESPONSE'),
          Type.Literal('DIFF_CHECKSUMS_RESPONSE'),
          Type.Literal('DIFF_DOWNLOAD_RESPONSE'),
          Type.Literal('DIFF_UPLOAD_REQUEST'),
          Type.Literal('DIFF_UPLOAD_RESPONSE'),
          Type.Literal('COSMO_BINARY_REFERENCE'),
          Type.Literal('ARBITRARY_BYTES'),
        ],
        { description: 'gdata' },
      ),
    ),
    sha1Hash: Type.Optional(Type.String({ description: 'gdata' })),
    sha256Hash: Type.Optional(Type.String({ description: 'gdata' })),
    timestamp: Type.Optional(Type.String({ description: 'gdata' })),
    token: Type.Optional(Type.String({ description: 'gdata' })),
  },
  { ref: 'GdataMedia', description: 'gdata' },
)

export type GdataMedia = Static<typeof GdataMediaSchema>

export const JobSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The creation date/time of the job.' })),
    expireTime: Type.Optional(
      Type.String({
        description:
          'The date/time when this job will expire/expired. After a job expired, no new reports are generated.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The server-generated ID of the job (max. 40 characters).' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the job (max. 100 characters).' })),
    reportTypeId: Type.Optional(
      Type.String({
        description: 'The type of reports this job creates. Corresponds to the ID of a ReportType.',
      }),
    ),
    systemManaged: Type.Optional(
      Type.Boolean({
        description:
          'True if this a system-managed job that cannot be modified by the user; otherwise false.',
      }),
    ),
  },
  { ref: 'Job', description: 'A job creating reports of a specific type.' },
)

export type Job = Static<typeof JobSchema>

export const ListJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(Type.Array(JobSchema, { description: 'The list of jobs.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this value in the ListJobsRequest.page_token field in the subsequent call to `ListJobs` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListJobsResponse', description: 'Response message for ReportingService.ListJobs.' },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

export const ReportTypeSchema = Type.Object(
  {
    deprecateTime: Type.Optional(
      Type.String({ description: 'The date/time when this report type was/will be deprecated.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of the report type (max. 100 characters).' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the report type (max. 100 characters).' }),
    ),
    systemManaged: Type.Optional(
      Type.Boolean({
        description:
          'True if this a system-managed report type; otherwise false. Reporting jobs for system-managed report types are created automatically and can thus not be used in the `CreateJob` method.',
      }),
    ),
  },
  { ref: 'ReportType', description: 'A report type.' },
)

export type ReportType = Static<typeof ReportTypeSchema>

export const ListReportTypesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this value in the ListReportTypesRequest.page_token field in the subsequent call to `ListReportTypes` method to retrieve the next page of results.',
      }),
    ),
    reportTypes: Type.Optional(
      Type.Array(ReportTypeSchema, { description: 'The list of report types.' }),
    ),
  },
  {
    ref: 'ListReportTypesResponse',
    description: 'Response message for ReportingService.ListReportTypes.',
  },
)

export type ListReportTypesResponse = Static<typeof ListReportTypesResponseSchema>

export const ReportSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The date/time when this report was created.' }),
    ),
    downloadUrl: Type.Optional(
      Type.String({
        description: 'The URL from which the report can be downloaded (max. 1000 characters).',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'The end of the time period that the report instance covers. The value is exclusive.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The server-generated ID of the report.' })),
    jobExpireTime: Type.Optional(
      Type.String({
        description: 'The date/time when the job this report belongs to will expire/expired.',
      }),
    ),
    jobId: Type.Optional(
      Type.String({ description: 'The ID of the job that created this report.' }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'The start of the time period that the report instance covers. The value is inclusive.',
      }),
    ),
  },
  {
    ref: 'Report',
    description:
      "A report's metadata including the URL from which the report itself can be downloaded.",
  },
)

export type Report = Static<typeof ReportSchema>

export const ListReportsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this value in the ListReportsRequest.page_token field in the subsequent call to `ListReports` method to retrieve the next page of results.',
      }),
    ),
    reports: Type.Optional(Type.Array(ReportSchema, { description: 'The list of report types.' })),
  },
  { ref: 'ListReportsResponse', description: 'Response message for ReportingService.ListReports.' },
)

export type ListReportsResponse = Static<typeof ListReportsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
