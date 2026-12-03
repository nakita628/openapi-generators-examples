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

export const GdataBlobstore2InfoSchema = Type.Object(
  {
    blobGeneration: Type.Optional(Type.String({ description: 'The blob generation id.' })),
    blobId: Type.Optional(
      Type.String({ description: 'The blob id, e.g., /blobstore/prod/playground/scotty' }),
    ),
    downloadReadHandle: Type.Optional(
      Type.String({
        description:
          'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
      }),
    ),
    readToken: Type.Optional(
      Type.String({
        description:
          'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
      }),
    ),
    uploadMetadataContainer: Type.Optional(
      Type.String({
        description:
          'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
      }),
    ),
  },
  { ref: 'GdataBlobstore2Info', description: 'Information to read/write to blobstore2.' },
)

export type GdataBlobstore2Info = Static<typeof GdataBlobstore2InfoSchema>

export const GdataObjectIdSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.String({ description: 'The name of the bucket to which this object belongs.' }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
      }),
    ),
    objectName: Type.Optional(Type.String({ description: 'The name of the object.' })),
  },
  {
    ref: 'GdataObjectId',
    description:
      'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
  },
)

export type GdataObjectId = Static<typeof GdataObjectIdSchema>

export const GdataCompositeMediaSchema = Type.Object(
  {
    blobRef: Type.Optional(
      Type.String({
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      }),
    ),
    blobstore2Info: Type.Optional(GdataBlobstore2InfoSchema),
    cosmoBinaryReference: Type.Optional(
      Type.String({
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      }),
    ),
    crc32cHash: Type.Optional(Type.Integer({ description: 'crc32.c hash for the payload.' })),
    inline: Type.Optional(
      Type.String({ description: 'Media data, set if reference_type is INLINE' }),
    ),
    length: Type.Optional(Type.String({ description: 'Size of the data, in bytes' })),
    md5Hash: Type.Optional(Type.String({ description: 'MD5 hash for the payload.' })),
    objectId: Type.Optional(GdataObjectIdSchema),
    path: Type.Optional(
      Type.String({ description: 'Path to the data, set if reference_type is PATH' }),
    ),
    referenceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PATH'),
          Type.Literal('BLOB_REF'),
          Type.Literal('INLINE'),
          Type.Literal('BIGSTORE_REF'),
          Type.Literal('COSMO_BINARY_REFERENCE'),
        ],
        { description: 'Describes what the field reference contains.' },
      ),
    ),
    sha1Hash: Type.Optional(Type.String({ description: 'SHA-1 hash for the payload.' })),
  },
  {
    ref: 'GdataCompositeMedia',
    description:
      'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
  },
)

export type GdataCompositeMedia = Static<typeof GdataCompositeMediaSchema>

export const GdataContentTypeInfoSchema = Type.Object(
  {
    bestGuess: Type.Optional(
      Type.String({ description: "Scotty's best guess of what the content type of the file is." }),
    ),
    fromBytes: Type.Optional(
      Type.String({
        description:
          'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
      }),
    ),
    fromFileName: Type.Optional(
      Type.String({
        description:
          'The content type of the file derived from the file extension of the original file name used by the client.',
      }),
    ),
    fromHeader: Type.Optional(
      Type.String({
        description:
          'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
      }),
    ),
    fromUrlPath: Type.Optional(
      Type.String({
        description:
          'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
      }),
    ),
  },
  {
    ref: 'GdataContentTypeInfo',
    description:
      "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
  },
)

export type GdataContentTypeInfo = Static<typeof GdataContentTypeInfoSchema>

export const GdataDiffChecksumsResponseSchema = Type.Object(
  {
    checksumsLocation: Type.Optional(GdataCompositeMediaSchema),
    chunkSizeBytes: Type.Optional(
      Type.String({ description: 'The chunk size of checksums. Must be a multiple of 256KB.' }),
    ),
    objectLocation: Type.Optional(GdataCompositeMediaSchema),
    objectSizeBytes: Type.Optional(
      Type.String({ description: 'The total size of the server object.' }),
    ),
    objectVersion: Type.Optional(
      Type.String({
        description: 'The object version of the object the checksums are being returned for.',
      }),
    ),
  },
  {
    ref: 'GdataDiffChecksumsResponse',
    description:
      'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export type GdataDiffChecksumsResponse = Static<typeof GdataDiffChecksumsResponseSchema>

export const GdataDiffDownloadResponseSchema = Type.Object(
  { objectLocation: Type.Optional(GdataCompositeMediaSchema) },
  {
    ref: 'GdataDiffDownloadResponse',
    description:
      'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export type GdataDiffDownloadResponse = Static<typeof GdataDiffDownloadResponseSchema>

export const GdataDiffUploadRequestSchema = Type.Object(
  {
    checksumsInfo: Type.Optional(GdataCompositeMediaSchema),
    objectInfo: Type.Optional(GdataCompositeMediaSchema),
    objectVersion: Type.Optional(
      Type.String({
        description:
          'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
      }),
    ),
  },
  {
    ref: 'GdataDiffUploadRequest',
    description:
      'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export type GdataDiffUploadRequest = Static<typeof GdataDiffUploadRequestSchema>

export const GdataDiffUploadResponseSchema = Type.Object(
  {
    objectVersion: Type.Optional(
      Type.String({
        description:
          'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
      }),
    ),
    originalObject: Type.Optional(GdataCompositeMediaSchema),
  },
  {
    ref: 'GdataDiffUploadResponse',
    description:
      'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export type GdataDiffUploadResponse = Static<typeof GdataDiffUploadResponseSchema>

export const GdataDiffVersionResponseSchema = Type.Object(
  {
    objectSizeBytes: Type.Optional(
      Type.String({ description: 'The total size of the server object.' }),
    ),
    objectVersion: Type.Optional(
      Type.String({ description: 'The version of the object stored at the server.' }),
    ),
  },
  {
    ref: 'GdataDiffVersionResponse',
    description:
      'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export type GdataDiffVersionResponse = Static<typeof GdataDiffVersionResponseSchema>

export const GdataDownloadParametersSchema = Type.Object(
  {
    allowGzipCompression: Type.Optional(
      Type.Boolean({
        description:
          "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
      }),
    ),
    ignoreRange: Type.Optional(
      Type.Boolean({
        description:
          'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
      }),
    ),
  },
  { ref: 'GdataDownloadParameters', description: 'Parameters specific to media downloads.' },
)

export type GdataDownloadParameters = Static<typeof GdataDownloadParametersSchema>

export const GdataMediaSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.String({
        description:
          'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
      }),
    ),
    bigstoreObjectRef: Type.Optional(Type.String({ description: 'Use object_id instead.' })),
    blobRef: Type.Optional(
      Type.String({
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      }),
    ),
    blobstore2Info: Type.Optional(GdataBlobstore2InfoSchema),
    compositeMedia: Type.Optional(
      Type.Array(GdataCompositeMediaSchema, {
        description:
          'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
      }),
    ),
    contentType: Type.Optional(Type.String({ description: 'MIME type of the data' })),
    contentTypeInfo: Type.Optional(GdataContentTypeInfoSchema),
    cosmoBinaryReference: Type.Optional(
      Type.String({
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      }),
    ),
    crc32cHash: Type.Optional(
      Type.Integer({
        description:
          'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
      }),
    ),
    diffChecksumsResponse: Type.Optional(GdataDiffChecksumsResponseSchema),
    diffDownloadResponse: Type.Optional(GdataDiffDownloadResponseSchema),
    diffUploadRequest: Type.Optional(GdataDiffUploadRequestSchema),
    diffUploadResponse: Type.Optional(GdataDiffUploadResponseSchema),
    diffVersionResponse: Type.Optional(GdataDiffVersionResponseSchema),
    downloadParameters: Type.Optional(GdataDownloadParametersSchema),
    filename: Type.Optional(Type.String({ description: 'Original file name' })),
    hash: Type.Optional(
      Type.String({
        description:
          'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
      }),
    ),
    hashVerified: Type.Optional(
      Type.Boolean({
        description:
          "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
      }),
    ),
    inline: Type.Optional(
      Type.String({ description: 'Media data, set if reference_type is INLINE' }),
    ),
    isPotentialRetry: Type.Optional(
      Type.Boolean({
        description:
          '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
      }),
    ),
    length: Type.Optional(Type.String({ description: 'Size of the data, in bytes' })),
    md5Hash: Type.Optional(Type.String({ description: 'Scotty-provided MD5 hash for an upload.' })),
    mediaId: Type.Optional(
      Type.String({
        description:
          'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
      }),
    ),
    objectId: Type.Optional(GdataObjectIdSchema),
    path: Type.Optional(
      Type.String({ description: 'Path to the data, set if reference_type is PATH' }),
    ),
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
        { description: 'Describes what the field reference contains.' },
      ),
    ),
    sha1Hash: Type.Optional(
      Type.String({ description: 'Scotty-provided SHA1 hash for an upload.' }),
    ),
    sha256Hash: Type.Optional(
      Type.String({ description: 'Scotty-provided SHA256 hash for an upload.' }),
    ),
    timestamp: Type.Optional(
      Type.String({
        description:
          'Time at which the media data was last updated, in milliseconds since UNIX epoch',
      }),
    ),
    token: Type.Optional(
      Type.String({ description: 'A unique fingerprint/version id for the media data' }),
    ),
  },
  {
    ref: 'GdataMedia',
    description: 'A reference to data stored on the filesystem, on GFS or in blobstore.',
  },
)

export type GdataMedia = Static<typeof GdataMediaSchema>

export const GoogleFirebaseAppdistroV1TestCertificateSchema = Type.Object(
  {
    hashMd5: Type.Optional(
      Type.String({
        description: 'Hex string of MD5 hash of the test certificate used to resign the AAB',
      }),
    ),
    hashSha1: Type.Optional(
      Type.String({
        description: 'Hex string of SHA1 hash of the test certificate used to resign the AAB',
      }),
    ),
    hashSha256: Type.Optional(
      Type.String({
        description: 'Hex string of SHA256 hash of the test certificate used to resign the AAB',
      }),
    ),
  },
  { ref: 'GoogleFirebaseAppdistroV1TestCertificate', description: 'App bundle test certificate' },
)

export type GoogleFirebaseAppdistroV1TestCertificate = Static<
  typeof GoogleFirebaseAppdistroV1TestCertificateSchema
>

export const GoogleFirebaseAppdistroV1AabInfoSchema = Type.Object(
  {
    integrationState: Type.Optional(
      Type.Union(
        [
          Type.Literal('AAB_INTEGRATION_STATE_UNSPECIFIED'),
          Type.Literal('INTEGRATED'),
          Type.Literal('PLAY_ACCOUNT_NOT_LINKED'),
          Type.Literal('NO_APP_WITH_GIVEN_BUNDLE_ID_IN_PLAY_ACCOUNT'),
          Type.Literal('APP_NOT_PUBLISHED'),
          Type.Literal('AAB_STATE_UNAVAILABLE'),
          Type.Literal('PLAY_IAS_TERMS_NOT_ACCEPTED'),
        ],
        { description: 'App bundle integration state. Only valid for android apps.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the `AabInfo` resource. Format: `projects/{project_number}/apps/{app}/aabInfo`',
      }),
    ),
    testCertificate: Type.Optional(GoogleFirebaseAppdistroV1TestCertificateSchema),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1AabInfo',
    description: 'Android App Bundle (AAB) information for a Firebase app.',
  },
)

export type GoogleFirebaseAppdistroV1AabInfo = Static<typeof GoogleFirebaseAppdistroV1AabInfoSchema>

export const GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema = Type.Object(
  {
    emails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The email addresses of the tester resources to create. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1BatchAddTestersRequest',
    description: 'The Request message for batch adding testers',
  },
)

export type GoogleFirebaseAppdistroV1BatchAddTestersRequest = Static<
  typeof GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema
>

export const GoogleFirebaseAppdistroV1TesterSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The name of the tester associated with the Google account used to accept the tester invitation.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The resource names of the groups this tester belongs to.',
      }),
    ),
    lastActivityTime: Type.Optional(
      Type.String({
        description:
          "Output only. The time the tester was last active. This is the most recent time the tester installed one of the apps. If they've never installed one or if the release no longer exists, this is the time the tester was added to the project.",
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the tester resource. Format: `projects/{project_number}/testers/{email_address}`',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1Tester',
    description: 'A person that can be invited to test apps in a Firebase project.',
  },
)

export type GoogleFirebaseAppdistroV1Tester = Static<typeof GoogleFirebaseAppdistroV1TesterSchema>

export const GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema = Type.Object(
  {
    testers: Type.Optional(
      Type.Array(GoogleFirebaseAppdistroV1TesterSchema, {
        description: 'The testers which are created and/or already exist',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1BatchAddTestersResponse',
    description: 'The Response message for `BatchAddTesters`.',
  },
)

export type GoogleFirebaseAppdistroV1BatchAddTestersResponse = Static<
  typeof GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The names of the release resources to delete. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}` A maximum of 100 releases can be deleted per request.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1BatchDeleteReleasesRequest',
    description: 'The request message for `BatchDeleteReleases`.',
  },
)

export type GoogleFirebaseAppdistroV1BatchDeleteReleasesRequest = Static<
  typeof GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema = Type.Object(
  {
    createMissingTesters: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether to create tester resources based on `emails` if they don't exist yet.",
      }),
    ),
    emails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The emails of the testers to be added to the group. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1BatchJoinGroupRequest',
    description: 'The request message for `BatchJoinGroup`',
  },
)

export type GoogleFirebaseAppdistroV1BatchJoinGroupRequest = Static<
  typeof GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema = Type.Object(
  {
    emails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The email addresses of the testers to be removed from the group. A maximum of 999 and a minimum of 1 testers can be removed in a batch.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1BatchLeaveGroupRequest',
    description: 'Request message for `BatchLeaveGroup`',
  },
)

export type GoogleFirebaseAppdistroV1BatchLeaveGroupRequest = Static<
  typeof GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema = Type.Object(
  {
    emails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The email addresses of the tester resources to removed. A maximum of 999 and a minimum of 1 testers can be deleted in a batch.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1BatchRemoveTestersRequest',
    description: 'The request message for `BatchRemoveTesters`.',
  },
)

export type GoogleFirebaseAppdistroV1BatchRemoveTestersRequest = Static<
  typeof GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema = Type.Object(
  {
    emails: Type.Optional(
      Type.Array(Type.String(), { description: 'List of deleted tester emails' }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1BatchRemoveTestersResponse',
    description: 'The response message for `BatchRemoveTesters`',
  },
)

export type GoogleFirebaseAppdistroV1BatchRemoveTestersResponse = Static<
  typeof GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema = Type.Object(
  {
    groupAliases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of group aliases (IDs) to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
      }),
    ),
    testerEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of tester email addresses to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1DistributeReleaseRequest',
    description: 'The request message for `DistributeRelease`.',
  },
)

export type GoogleFirebaseAppdistroV1DistributeReleaseRequest = Static<
  typeof GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema
>

export const GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleFirebaseAppdistroV1DistributeReleaseResponse',
    description: 'The response message for `DistributeRelease`.',
  },
)

export type GoogleFirebaseAppdistroV1DistributeReleaseResponse = Static<
  typeof GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema
>

export const GoogleFirebaseAppdistroV1FeedbackReportSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the feedback report was created.',
        readOnly: true,
      }),
    ),
    firebaseConsoleUri: Type.Optional(
      Type.String({
        description: 'Output only. A link to the Firebase console displaying the feedback report.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the feedback report resource. Format: `projects/{project_number}/apps/{app}/releases/{release}/feedbackReports/{feedback_report}`',
      }),
    ),
    screenshotUri: Type.Optional(
      Type.String({
        description:
          'Output only. A signed link (which expires in one hour) that lets you directly download the screenshot.',
        readOnly: true,
      }),
    ),
    tester: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the tester who submitted the feedback report.',
        readOnly: true,
      }),
    ),
    text: Type.Optional(
      Type.String({ description: 'Output only. The text of the feedback report.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1FeedbackReport',
    description: 'A feedback report submitted by a tester for a release.',
  },
)

export type GoogleFirebaseAppdistroV1FeedbackReport = Static<
  typeof GoogleFirebaseAppdistroV1FeedbackReportSchema
>

export const GoogleFirebaseAppdistroV1GroupSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Required. The display name of the group.' }),
    ),
    inviteLinkCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of invite links for this group.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the group resource. Format: `projects/{project_number}/groups/{group_alias}`',
      }),
    ),
    releaseCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of releases this group is permitted to access.',
        readOnly: true,
      }),
    ),
    testerCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of testers who are members of this group.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1Group',
    description:
      'A group which can contain testers. A group can be invited to test apps in a Firebase project.',
  },
)

export type GoogleFirebaseAppdistroV1Group = Static<typeof GoogleFirebaseAppdistroV1GroupSchema>

export const GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema = Type.Object(
  {
    feedbackReports: Type.Optional(
      Type.Array(GoogleFirebaseAppdistroV1FeedbackReportSchema, {
        description: 'The feedback reports',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1ListFeedbackReportsResponse',
    description: 'The response message for `ListFeedbackReports`.',
  },
)

export type GoogleFirebaseAppdistroV1ListFeedbackReportsResponse = Static<
  typeof GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema
>

export const GoogleFirebaseAppdistroV1ListGroupsResponseSchema = Type.Object(
  {
    groups: Type.Optional(
      Type.Array(GoogleFirebaseAppdistroV1GroupSchema, { description: 'The groups listed.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1ListGroupsResponse',
    description: 'The response message for `ListGroups`.',
  },
)

export type GoogleFirebaseAppdistroV1ListGroupsResponse = Static<
  typeof GoogleFirebaseAppdistroV1ListGroupsResponseSchema
>

export const GoogleFirebaseAppdistroV1ReleaseNotesSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'The text of the release notes.' })) },
  { ref: 'GoogleFirebaseAppdistroV1ReleaseNotes', description: 'Notes that belong to a release.' },
)

export type GoogleFirebaseAppdistroV1ReleaseNotes = Static<
  typeof GoogleFirebaseAppdistroV1ReleaseNotesSchema
>

export const GoogleFirebaseAppdistroV1ReleaseSchema = Type.Object(
  {
    binaryDownloadUri: Type.Optional(
      Type.String({
        description:
          'Output only. A signed link (which expires in one hour) to directly download the app binary (IPA/APK/AAB) file.',
        readOnly: true,
      }),
    ),
    buildVersion: Type.Optional(
      Type.String({
        description:
          'Output only. Build version of the release. For an Android release, the build version is the `versionCode`. For an iOS release, the build version is the `CFBundleVersion`.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the release was created.',
        readOnly: true,
      }),
    ),
    displayVersion: Type.Optional(
      Type.String({
        description:
          'Output only. Display version of the release. For an Android release, the display version is the `versionName`. For an iOS release, the display version is the `CFBundleShortVersionString`.',
        readOnly: true,
      }),
    ),
    firebaseConsoleUri: Type.Optional(
      Type.String({
        description: 'Output only. A link to the Firebase console displaying a single release.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the release resource. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}`',
      }),
    ),
    releaseNotes: Type.Optional(GoogleFirebaseAppdistroV1ReleaseNotesSchema),
    testingUri: Type.Optional(
      Type.String({
        description:
          'Output only. A link to the release in the tester web clip or Android app that lets testers (which were granted access to the app) view release notes and install the app onto their devices.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleFirebaseAppdistroV1Release', description: 'A release of a Firebase app.' },
)

export type GoogleFirebaseAppdistroV1Release = Static<typeof GoogleFirebaseAppdistroV1ReleaseSchema>

export const GoogleFirebaseAppdistroV1ListReleasesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    releases: Type.Optional(
      Type.Array(GoogleFirebaseAppdistroV1ReleaseSchema, { description: 'The releases' }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1ListReleasesResponse',
    description: 'The response message for `ListReleases`.',
  },
)

export type GoogleFirebaseAppdistroV1ListReleasesResponse = Static<
  typeof GoogleFirebaseAppdistroV1ListReleasesResponseSchema
>

export const GoogleFirebaseAppdistroV1ListTestersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    testers: Type.Optional(
      Type.Array(GoogleFirebaseAppdistroV1TesterSchema, { description: 'The testers listed.' }),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1ListTestersResponse',
    description: 'The response message for `ListTesters`.',
  },
)

export type GoogleFirebaseAppdistroV1ListTestersResponse = Static<
  typeof GoogleFirebaseAppdistroV1ListTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleFirebaseAppdistroV1UploadReleaseMetadata',
    description: 'Operation metadata for `UploadRelease`.',
  },
)

export type GoogleFirebaseAppdistroV1UploadReleaseMetadata = Static<
  typeof GoogleFirebaseAppdistroV1UploadReleaseMetadataSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseRequestSchema = Type.Object(
  { blob: Type.Optional(GdataMediaSchema) },
  {
    ref: 'GoogleFirebaseAppdistroV1UploadReleaseRequest',
    description: 'Request message for `UploadRelease`.',
  },
)

export type GoogleFirebaseAppdistroV1UploadReleaseRequest = Static<
  typeof GoogleFirebaseAppdistroV1UploadReleaseRequestSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseResponseSchema = Type.Object(
  {
    release: Type.Optional(GoogleFirebaseAppdistroV1ReleaseSchema),
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPLOAD_RELEASE_RESULT_UNSPECIFIED'),
          Type.Literal('RELEASE_CREATED'),
          Type.Literal('RELEASE_UPDATED'),
          Type.Literal('RELEASE_UNMODIFIED'),
        ],
        { description: 'Result of upload release.' },
      ),
    ),
  },
  {
    ref: 'GoogleFirebaseAppdistroV1UploadReleaseResponse',
    description: 'Response message for `UploadRelease`.',
  },
)

export type GoogleFirebaseAppdistroV1UploadReleaseResponse = Static<
  typeof GoogleFirebaseAppdistroV1UploadReleaseResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleLongrunningCancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type GoogleLongrunningCancelOperationRequest = Static<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleLongrunningWaitOperationRequestSchema = Type.Object(
  {
    timeout: Type.Optional(
      Type.String({
        description:
          'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningWaitOperationRequest',
    description: 'The request message for Operations.WaitOperation.',
  },
)

export type GoogleLongrunningWaitOperationRequest = Static<
  typeof GoogleLongrunningWaitOperationRequestSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
