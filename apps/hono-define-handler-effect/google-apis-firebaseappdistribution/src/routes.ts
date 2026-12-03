import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GdataBlobstore2InfoSchema = Schema.Struct({
  blobGeneration: Schema.optionalKey(
    Schema.String.annotate({ description: 'The blob generation id.' }),
  ),
  blobId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The blob id, e.g., /blobstore/prod/playground/scotty' }),
  ),
  downloadReadHandle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
    }),
  ),
  readToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
    }),
  ),
  uploadMetadataContainer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
    }),
  ),
}).annotate({ description: 'Information to read/write to blobstore2.' })

export type GdataBlobstore2Info = Schema.Schema.Type<typeof GdataBlobstore2InfoSchema>

export const GdataObjectIdSchema = Schema.Struct({
  bucketName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the bucket to which this object belongs.' }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
    }),
  ),
  objectName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the object.' }),
  ),
}).annotate({
  description:
    'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
})

export type GdataObjectId = Schema.Schema.Type<typeof GdataObjectIdSchema>

export const GdataCompositeMediaSchema = Schema.Struct({
  blobRef: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
    }),
  ),
  blobstore2Info: Schema.optionalKey(
    GdataBlobstore2InfoSchema.annotate({
      description:
        'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
    }),
  ),
  cosmoBinaryReference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
    }),
  ),
  crc32cHash: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'crc32.c hash for the payload.',
    }),
  ),
  inline: Schema.optionalKey(
    Schema.String.annotate({ description: 'Media data, set if reference_type is INLINE' }),
  ),
  length: Schema.optionalKey(Schema.String.annotate({ description: 'Size of the data, in bytes' })),
  md5Hash: Schema.optionalKey(Schema.String.annotate({ description: 'MD5 hash for the payload.' })),
  objectId: Schema.optionalKey(
    GdataObjectIdSchema.annotate({
      description: 'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to the data, set if reference_type is PATH' }),
  ),
  referenceType: Schema.optionalKey(
    Schema.Literals([
      'PATH',
      'BLOB_REF',
      'INLINE',
      'BIGSTORE_REF',
      'COSMO_BINARY_REFERENCE',
    ]).annotate({ description: 'Describes what the field reference contains.' }),
  ),
  sha1Hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'SHA-1 hash for the payload.' }),
  ),
}).annotate({
  description:
    'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
})

export type GdataCompositeMedia = Schema.Schema.Type<typeof GdataCompositeMediaSchema>

export const GdataContentTypeInfoSchema = Schema.Struct({
  bestGuess: Schema.optionalKey(
    Schema.String.annotate({
      description: "Scotty's best guess of what the content type of the file is.",
    }),
  ),
  fromBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
    }),
  ),
  fromFileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content type of the file derived from the file extension of the original file name used by the client.',
    }),
  ),
  fromHeader: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
    }),
  ),
  fromUrlPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
    }),
  ),
}).annotate({
  description:
    "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
})

export type GdataContentTypeInfo = Schema.Schema.Type<typeof GdataContentTypeInfoSchema>

export const GdataDiffChecksumsResponseSchema = Schema.Struct({
  checksumsLocation: Schema.optionalKey(
    GdataCompositeMediaSchema.annotate({
      description:
        'Exactly one of these fields must be populated. If checksums_location is filled, the server will return the corresponding contents to the user. If object_location is filled, the server will calculate the checksums based on the content there and return that to the user. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
    }),
  ),
  chunkSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The chunk size of checksums. Must be a multiple of 256KB.',
    }),
  ),
  objectLocation: Schema.optionalKey(
    GdataCompositeMediaSchema.annotate({
      description:
        'If set, calculate the checksums based on the contents and return them to the caller.',
    }),
  ),
  objectSizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total size of the server object.' }),
  ),
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object version of the object the checksums are being returned for.',
    }),
  ),
}).annotate({
  description:
    'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
})

export type GdataDiffChecksumsResponse = Schema.Schema.Type<typeof GdataDiffChecksumsResponseSchema>

export const GdataDiffDownloadResponseSchema = Schema.Struct({
  objectLocation: Schema.optionalKey(
    GdataCompositeMediaSchema.annotate({ description: 'The original object location.' }),
  ),
}).annotate({
  description:
    'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
})

export type GdataDiffDownloadResponse = Schema.Schema.Type<typeof GdataDiffDownloadResponseSchema>

export const GdataDiffUploadRequestSchema = Schema.Struct({
  checksumsInfo: Schema.optionalKey(
    GdataCompositeMediaSchema.annotate({
      description:
        'The location of the checksums for the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
    }),
  ),
  objectInfo: Schema.optionalKey(
    GdataCompositeMediaSchema.annotate({
      description:
        'The location of the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received.',
    }),
  ),
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
    }),
  ),
}).annotate({
  description:
    'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
})

export type GdataDiffUploadRequest = Schema.Schema.Type<typeof GdataDiffUploadRequestSchema>

export const GdataDiffUploadResponseSchema = Schema.Struct({
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
    }),
  ),
  originalObject: Schema.optionalKey(
    GdataCompositeMediaSchema.annotate({
      description:
        'The location of the original file for a diff upload request. Must be filled in if responding to an upload start notification.',
    }),
  ),
}).annotate({
  description:
    'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
})

export type GdataDiffUploadResponse = Schema.Schema.Type<typeof GdataDiffUploadResponseSchema>

export const GdataDiffVersionResponseSchema = Schema.Struct({
  objectSizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total size of the server object.' }),
  ),
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the object stored at the server.' }),
  ),
}).annotate({
  description:
    'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
})

export type GdataDiffVersionResponse = Schema.Schema.Type<typeof GdataDiffVersionResponseSchema>

export const GdataDownloadParametersSchema = Schema.Struct({
  allowGzipCompression: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
    }),
  ),
  ignoreRange: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
    }),
  ),
}).annotate({ description: 'Parameters specific to media downloads.' })

export type GdataDownloadParameters = Schema.Schema.Type<typeof GdataDownloadParametersSchema>

export const GdataMediaSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
    }),
  ),
  bigstoreObjectRef: Schema.optionalKey(
    Schema.String.annotate({ description: 'Use object_id instead.' }),
  ),
  blobRef: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
    }),
  ),
  blobstore2Info: Schema.optionalKey(
    GdataBlobstore2InfoSchema.annotate({
      description:
        'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
    }),
  ),
  compositeMedia: Schema.optionalKey(
    Schema.Array(GdataCompositeMediaSchema).annotate({
      description:
        'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
    }),
  ),
  contentType: Schema.optionalKey(Schema.String.annotate({ description: 'MIME type of the data' })),
  contentTypeInfo: Schema.optionalKey(
    GdataContentTypeInfoSchema.annotate({
      description: 'Extended content type information provided for Scotty uploads.',
    }),
  ),
  cosmoBinaryReference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
    }),
  ),
  crc32cHash: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
    }),
  ),
  diffChecksumsResponse: Schema.optionalKey(
    GdataDiffChecksumsResponseSchema.annotate({
      description: 'Set if reference_type is DIFF_CHECKSUMS_RESPONSE.',
    }),
  ),
  diffDownloadResponse: Schema.optionalKey(
    GdataDiffDownloadResponseSchema.annotate({
      description: 'Set if reference_type is DIFF_DOWNLOAD_RESPONSE.',
    }),
  ),
  diffUploadRequest: Schema.optionalKey(
    GdataDiffUploadRequestSchema.annotate({
      description: 'Set if reference_type is DIFF_UPLOAD_REQUEST.',
    }),
  ),
  diffUploadResponse: Schema.optionalKey(
    GdataDiffUploadResponseSchema.annotate({
      description: 'Set if reference_type is DIFF_UPLOAD_RESPONSE.',
    }),
  ),
  diffVersionResponse: Schema.optionalKey(
    GdataDiffVersionResponseSchema.annotate({
      description: 'Set if reference_type is DIFF_VERSION_RESPONSE.',
    }),
  ),
  downloadParameters: Schema.optionalKey(
    GdataDownloadParametersSchema.annotate({ description: 'Parameters for a media download.' }),
  ),
  filename: Schema.optionalKey(Schema.String.annotate({ description: 'Original file name' })),
  hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
    }),
  ),
  hashVerified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
    }),
  ),
  inline: Schema.optionalKey(
    Schema.String.annotate({ description: 'Media data, set if reference_type is INLINE' }),
  ),
  isPotentialRetry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
    }),
  ),
  length: Schema.optionalKey(Schema.String.annotate({ description: 'Size of the data, in bytes' })),
  md5Hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Scotty-provided MD5 hash for an upload.' }),
  ),
  mediaId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
    }),
  ),
  objectId: Schema.optionalKey(
    GdataObjectIdSchema.annotate({
      description: 'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to the data, set if reference_type is PATH' }),
  ),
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
    ]).annotate({ description: 'Describes what the field reference contains.' }),
  ),
  sha1Hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Scotty-provided SHA1 hash for an upload.' }),
  ),
  sha256Hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Scotty-provided SHA256 hash for an upload.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time at which the media data was last updated, in milliseconds since UNIX epoch',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique fingerprint/version id for the media data' }),
  ),
}).annotate({
  description: 'A reference to data stored on the filesystem, on GFS or in blobstore.',
})

export type GdataMedia = Schema.Schema.Type<typeof GdataMediaSchema>

export const GoogleFirebaseAppdistroV1TestCertificateSchema = Schema.Struct({
  hashMd5: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hex string of MD5 hash of the test certificate used to resign the AAB',
    }),
  ),
  hashSha1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hex string of SHA1 hash of the test certificate used to resign the AAB',
    }),
  ),
  hashSha256: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hex string of SHA256 hash of the test certificate used to resign the AAB',
    }),
  ),
}).annotate({ description: 'App bundle test certificate' })

export type GoogleFirebaseAppdistroV1TestCertificate = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1TestCertificateSchema
>

export const GoogleFirebaseAppdistroV1AabInfoSchema = Schema.Struct({
  integrationState: Schema.optionalKey(
    Schema.Literals([
      'AAB_INTEGRATION_STATE_UNSPECIFIED',
      'INTEGRATED',
      'PLAY_ACCOUNT_NOT_LINKED',
      'NO_APP_WITH_GIVEN_BUNDLE_ID_IN_PLAY_ACCOUNT',
      'APP_NOT_PUBLISHED',
      'AAB_STATE_UNAVAILABLE',
      'PLAY_IAS_TERMS_NOT_ACCEPTED',
    ]).annotate({ description: 'App bundle integration state. Only valid for android apps.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the `AabInfo` resource. Format: `projects/{project_number}/apps/{app}/aabInfo`',
    }),
  ),
  testCertificate: Schema.optionalKey(
    GoogleFirebaseAppdistroV1TestCertificateSchema.annotate({
      description:
        'App bundle test certificate generated for the app. Set after the first app bundle is uploaded for this app.',
    }),
  ),
}).annotate({ description: 'Android App Bundle (AAB) information for a Firebase app.' })

export type GoogleFirebaseAppdistroV1AabInfo = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1AabInfoSchema
>

export const GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema = Schema.Struct({
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The email addresses of the tester resources to create. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
    }),
  ),
}).annotate({ description: 'The Request message for batch adding testers' })

export type GoogleFirebaseAppdistroV1BatchAddTestersRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema
>

export const GoogleFirebaseAppdistroV1TesterSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the tester associated with the Google account used to accept the tester invitation.',
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The resource names of the groups this tester belongs to.',
    }),
  ),
  lastActivityTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The time the tester was last active. This is the most recent time the tester installed one of the apps. If they've never installed one or if the release no longer exists, this is the time the tester was added to the project.",
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the tester resource. Format: `projects/{project_number}/testers/{email_address}`',
    }),
  ),
}).annotate({ description: 'A person that can be invited to test apps in a Firebase project.' })

export type GoogleFirebaseAppdistroV1Tester = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1TesterSchema
>

export const GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema = Schema.Struct({
  testers: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppdistroV1TesterSchema).annotate({
      description: 'The testers which are created and/or already exist',
    }),
  ),
}).annotate({ description: 'The Response message for `BatchAddTesters`.' })

export type GoogleFirebaseAppdistroV1BatchAddTestersResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The names of the release resources to delete. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}` A maximum of 100 releases can be deleted per request.',
    }),
  ),
}).annotate({ description: 'The request message for `BatchDeleteReleases`.' })

export type GoogleFirebaseAppdistroV1BatchDeleteReleasesRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema = Schema.Struct({
  createMissingTesters: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to create tester resources based on `emails` if they don't exist yet.",
    }),
  ),
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The emails of the testers to be added to the group. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
    }),
  ),
}).annotate({ description: 'The request message for `BatchJoinGroup`' })

export type GoogleFirebaseAppdistroV1BatchJoinGroupRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema = Schema.Struct({
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The email addresses of the testers to be removed from the group. A maximum of 999 and a minimum of 1 testers can be removed in a batch.',
    }),
  ),
}).annotate({ description: 'Request message for `BatchLeaveGroup`' })

export type GoogleFirebaseAppdistroV1BatchLeaveGroupRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema = Schema.Struct({
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The email addresses of the tester resources to removed. A maximum of 999 and a minimum of 1 testers can be deleted in a batch.',
    }),
  ),
}).annotate({ description: 'The request message for `BatchRemoveTesters`.' })

export type GoogleFirebaseAppdistroV1BatchRemoveTestersRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema = Schema.Struct({
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of deleted tester emails' }),
  ),
}).annotate({ description: 'The response message for `BatchRemoveTesters`' })

export type GoogleFirebaseAppdistroV1BatchRemoveTestersResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema = Schema.Struct({
  groupAliases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of group aliases (IDs) to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
    }),
  ),
  testerEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of tester email addresses to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
    }),
  ),
}).annotate({ description: 'The request message for `DistributeRelease`.' })

export type GoogleFirebaseAppdistroV1DistributeReleaseRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema
>

export const GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema = Schema.Struct({}).annotate({
  description: 'The response message for `DistributeRelease`.',
})

export type GoogleFirebaseAppdistroV1DistributeReleaseResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema
>

export const GoogleFirebaseAppdistroV1FeedbackReportSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the feedback report was created.',
      readOnly: true,
    }),
  ),
  firebaseConsoleUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A link to the Firebase console displaying the feedback report.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the feedback report resource. Format: `projects/{project_number}/apps/{app}/releases/{release}/feedbackReports/{feedback_report}`',
    }),
  ),
  screenshotUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A signed link (which expires in one hour) that lets you directly download the screenshot.',
      readOnly: true,
    }),
  ),
  tester: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the tester who submitted the feedback report.',
      readOnly: true,
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The text of the feedback report.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A feedback report submitted by a tester for a release.' })

export type GoogleFirebaseAppdistroV1FeedbackReport = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1FeedbackReportSchema
>

export const GoogleFirebaseAppdistroV1GroupSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The display name of the group.' }),
  ),
  inviteLinkCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of invite links for this group.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the group resource. Format: `projects/{project_number}/groups/{group_alias}`',
    }),
  ),
  releaseCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of releases this group is permitted to access.',
      readOnly: true,
    }),
  ),
  testerCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of testers who are members of this group.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A group which can contain testers. A group can be invited to test apps in a Firebase project.',
})

export type GoogleFirebaseAppdistroV1Group = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1GroupSchema
>

export const GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema = Schema.Struct({
  feedbackReports: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppdistroV1FeedbackReportSchema).annotate({
      description: 'The feedback reports',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'The response message for `ListFeedbackReports`.' })

export type GoogleFirebaseAppdistroV1ListFeedbackReportsResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema
>

export const GoogleFirebaseAppdistroV1ListGroupsResponseSchema = Schema.Struct({
  groups: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppdistroV1GroupSchema).annotate({
      description: 'The groups listed.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'The response message for `ListGroups`.' })

export type GoogleFirebaseAppdistroV1ListGroupsResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1ListGroupsResponseSchema
>

export const GoogleFirebaseAppdistroV1ReleaseNotesSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text of the release notes.' }),
  ),
}).annotate({ description: 'Notes that belong to a release.' })

export type GoogleFirebaseAppdistroV1ReleaseNotes = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1ReleaseNotesSchema
>

export const GoogleFirebaseAppdistroV1ReleaseSchema = Schema.Struct({
  binaryDownloadUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A signed link (which expires in one hour) to directly download the app binary (IPA/APK/AAB) file.',
      readOnly: true,
    }),
  ),
  buildVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Build version of the release. For an Android release, the build version is the `versionCode`. For an iOS release, the build version is the `CFBundleVersion`.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the release was created.',
      readOnly: true,
    }),
  ),
  displayVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Display version of the release. For an Android release, the display version is the `versionName`. For an iOS release, the display version is the `CFBundleShortVersionString`.',
      readOnly: true,
    }),
  ),
  firebaseConsoleUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A link to the Firebase console displaying a single release.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the release resource. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}`',
    }),
  ),
  releaseNotes: Schema.optionalKey(
    GoogleFirebaseAppdistroV1ReleaseNotesSchema.annotate({ description: 'Notes of the release.' }),
  ),
  testingUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A link to the release in the tester web clip or Android app that lets testers (which were granted access to the app) view release notes and install the app onto their devices.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A release of a Firebase app.' })

export type GoogleFirebaseAppdistroV1Release = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1ReleaseSchema
>

export const GoogleFirebaseAppdistroV1ListReleasesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  releases: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppdistroV1ReleaseSchema).annotate({ description: 'The releases' }),
  ),
}).annotate({ description: 'The response message for `ListReleases`.' })

export type GoogleFirebaseAppdistroV1ListReleasesResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1ListReleasesResponseSchema
>

export const GoogleFirebaseAppdistroV1ListTestersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  testers: Schema.optionalKey(
    Schema.Array(GoogleFirebaseAppdistroV1TesterSchema).annotate({
      description: 'The testers listed.',
    }),
  ),
}).annotate({ description: 'The response message for `ListTesters`.' })

export type GoogleFirebaseAppdistroV1ListTestersResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1ListTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseMetadataSchema = Schema.Struct({}).annotate({
  description: 'Operation metadata for `UploadRelease`.',
})

export type GoogleFirebaseAppdistroV1UploadReleaseMetadata = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1UploadReleaseMetadataSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseRequestSchema = Schema.Struct({
  blob: Schema.optionalKey(GdataMediaSchema.annotate({ description: 'Binary to upload' })),
}).annotate({ description: 'Request message for `UploadRelease`.' })

export type GoogleFirebaseAppdistroV1UploadReleaseRequest = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1UploadReleaseRequestSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseResponseSchema = Schema.Struct({
  release: Schema.optionalKey(
    GoogleFirebaseAppdistroV1ReleaseSchema.annotate({
      description: 'Release associated with the uploaded binary.',
    }),
  ),
  result: Schema.optionalKey(
    Schema.Literals([
      'UPLOAD_RELEASE_RESULT_UNSPECIFIED',
      'RELEASE_CREATED',
      'RELEASE_UPDATED',
      'RELEASE_UNMODIFIED',
    ]).annotate({ description: 'Result of upload release.' }),
  ),
}).annotate({ description: 'Response message for `UploadRelease`.' })

export type GoogleFirebaseAppdistroV1UploadReleaseResponse = Schema.Schema.Type<
  typeof GoogleFirebaseAppdistroV1UploadReleaseResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type GoogleLongrunningCancelOperationRequest = Schema.Schema.Type<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleLongrunningWaitOperationRequestSchema = Schema.Struct({
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
    }),
  ),
}).annotate({ description: 'The request message for Operations.WaitOperation.' })

export type GoogleLongrunningWaitOperationRequest = Schema.Schema.Type<
  typeof GoogleLongrunningWaitOperationRequestSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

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

export const postV1AppReleasesUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1GroupBatchJoinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1GroupBatchLeaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1GroupSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1TesterSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1TesterSchema),
})

export const getV1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleLongrunningCancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1NameDistributeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema),
})

export const postV1NameWaitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleLongrunningWaitOperationRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentFeedbackReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema),
})

export const getV1ParentGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1ListGroupsResponseSchema),
})

export const postV1ParentGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      groupId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1GroupSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1GroupSchema),
})

export const getV1ParentReleasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1ListReleasesResponseSchema),
})

export const postV1ParentReleasesBatchDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const getV1ParentTestersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1ListTestersResponseSchema),
})

export const postV1ProjectTestersBatchAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema),
})

export const postV1ProjectTestersBatchRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema),
})
