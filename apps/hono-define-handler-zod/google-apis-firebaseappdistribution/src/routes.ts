import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GdataBlobstore2InfoSchema = z
  .object({
    blobGeneration: z.string().meta({ description: 'The blob generation id.' }).exactOptional(),
    blobId: z
      .string()
      .meta({ description: 'The blob id, e.g., /blobstore/prod/playground/scotty' })
      .exactOptional(),
    downloadReadHandle: z
      .string()
      .meta({
        description:
          'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
      })
      .exactOptional(),
    readToken: z
      .string()
      .meta({
        description:
          'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
      })
      .exactOptional(),
    uploadMetadataContainer: z
      .string()
      .meta({
        description:
          'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information to read/write to blobstore2.' })

export type GdataBlobstore2Info = z.infer<typeof GdataBlobstore2InfoSchema>

export const GdataObjectIdSchema = z
  .object({
    bucketName: z
      .string()
      .meta({ description: 'The name of the bucket to which this object belongs.' })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
      })
      .exactOptional(),
    objectName: z.string().meta({ description: 'The name of the object.' }).exactOptional(),
  })
  .meta({
    description:
      'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
  })

export type GdataObjectId = z.infer<typeof GdataObjectIdSchema>

export const GdataCompositeMediaSchema = z
  .object({
    blobRef: z
      .string()
      .meta({
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      })
      .exactOptional(),
    blobstore2Info: GdataBlobstore2InfoSchema.meta({
      description:
        'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
    }).exactOptional(),
    cosmoBinaryReference: z
      .string()
      .meta({
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      })
      .exactOptional(),
    crc32cHash: z.uint32().meta({ description: 'crc32.c hash for the payload.' }).exactOptional(),
    inline: z
      .string()
      .meta({ description: 'Media data, set if reference_type is INLINE' })
      .exactOptional(),
    length: z.string().meta({ description: 'Size of the data, in bytes' }).exactOptional(),
    md5Hash: z.string().meta({ description: 'MD5 hash for the payload.' }).exactOptional(),
    objectId: GdataObjectIdSchema.meta({
      description: 'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
    }).exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path to the data, set if reference_type is PATH' })
      .exactOptional(),
    referenceType: z
      .enum(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE'])
      .meta({ description: 'Describes what the field reference contains.' })
      .exactOptional(),
    sha1Hash: z.string().meta({ description: 'SHA-1 hash for the payload.' }).exactOptional(),
  })
  .meta({
    description:
      'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
  })

export type GdataCompositeMedia = z.infer<typeof GdataCompositeMediaSchema>

export const GdataContentTypeInfoSchema = z
  .object({
    bestGuess: z
      .string()
      .meta({ description: "Scotty's best guess of what the content type of the file is." })
      .exactOptional(),
    fromBytes: z
      .string()
      .meta({
        description:
          'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
      })
      .exactOptional(),
    fromFileName: z
      .string()
      .meta({
        description:
          'The content type of the file derived from the file extension of the original file name used by the client.',
      })
      .exactOptional(),
    fromHeader: z
      .string()
      .meta({
        description:
          'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
      })
      .exactOptional(),
    fromUrlPath: z
      .string()
      .meta({
        description:
          'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
  })

export type GdataContentTypeInfo = z.infer<typeof GdataContentTypeInfoSchema>

export const GdataDiffChecksumsResponseSchema = z
  .object({
    checksumsLocation: GdataCompositeMediaSchema.meta({
      description:
        'Exactly one of these fields must be populated. If checksums_location is filled, the server will return the corresponding contents to the user. If object_location is filled, the server will calculate the checksums based on the content there and return that to the user. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
    }).exactOptional(),
    chunkSizeBytes: z
      .string()
      .meta({ description: 'The chunk size of checksums. Must be a multiple of 256KB.' })
      .exactOptional(),
    objectLocation: GdataCompositeMediaSchema.meta({
      description:
        'If set, calculate the checksums based on the contents and return them to the caller.',
    }).exactOptional(),
    objectSizeBytes: z
      .string()
      .meta({ description: 'The total size of the server object.' })
      .exactOptional(),
    objectVersion: z
      .string()
      .meta({
        description: 'The object version of the object the checksums are being returned for.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  })

export type GdataDiffChecksumsResponse = z.infer<typeof GdataDiffChecksumsResponseSchema>

export const GdataDiffDownloadResponseSchema = z
  .object({
    objectLocation: GdataCompositeMediaSchema.meta({
      description: 'The original object location.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  })

export type GdataDiffDownloadResponse = z.infer<typeof GdataDiffDownloadResponseSchema>

export const GdataDiffUploadRequestSchema = z
  .object({
    checksumsInfo: GdataCompositeMediaSchema.meta({
      description:
        'The location of the checksums for the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
    }).exactOptional(),
    objectInfo: GdataCompositeMediaSchema.meta({
      description:
        'The location of the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received.',
    }).exactOptional(),
    objectVersion: z
      .string()
      .meta({
        description:
          'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  })

export type GdataDiffUploadRequest = z.infer<typeof GdataDiffUploadRequestSchema>

export const GdataDiffUploadResponseSchema = z
  .object({
    objectVersion: z
      .string()
      .meta({
        description:
          'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
      })
      .exactOptional(),
    originalObject: GdataCompositeMediaSchema.meta({
      description:
        'The location of the original file for a diff upload request. Must be filled in if responding to an upload start notification.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  })

export type GdataDiffUploadResponse = z.infer<typeof GdataDiffUploadResponseSchema>

export const GdataDiffVersionResponseSchema = z
  .object({
    objectSizeBytes: z
      .string()
      .meta({ description: 'The total size of the server object.' })
      .exactOptional(),
    objectVersion: z
      .string()
      .meta({ description: 'The version of the object stored at the server.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  })

export type GdataDiffVersionResponse = z.infer<typeof GdataDiffVersionResponseSchema>

export const GdataDownloadParametersSchema = z
  .object({
    allowGzipCompression: z
      .boolean()
      .meta({
        description:
          "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
      })
      .exactOptional(),
    ignoreRange: z
      .boolean()
      .meta({
        description:
          'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters specific to media downloads.' })

export type GdataDownloadParameters = z.infer<typeof GdataDownloadParametersSchema>

export const GdataMediaSchema = z
  .object({
    algorithm: z
      .string()
      .meta({
        description:
          'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
      })
      .exactOptional(),
    bigstoreObjectRef: z.string().meta({ description: 'Use object_id instead.' }).exactOptional(),
    blobRef: z
      .string()
      .meta({
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      })
      .exactOptional(),
    blobstore2Info: GdataBlobstore2InfoSchema.meta({
      description:
        'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
    }).exactOptional(),
    compositeMedia: z
      .array(GdataCompositeMediaSchema)
      .meta({
        description:
          'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
      })
      .exactOptional(),
    contentType: z.string().meta({ description: 'MIME type of the data' }).exactOptional(),
    contentTypeInfo: GdataContentTypeInfoSchema.meta({
      description: 'Extended content type information provided for Scotty uploads.',
    }).exactOptional(),
    cosmoBinaryReference: z
      .string()
      .meta({
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      })
      .exactOptional(),
    crc32cHash: z
      .uint32()
      .meta({
        description:
          'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
      })
      .exactOptional(),
    diffChecksumsResponse: GdataDiffChecksumsResponseSchema.meta({
      description: 'Set if reference_type is DIFF_CHECKSUMS_RESPONSE.',
    }).exactOptional(),
    diffDownloadResponse: GdataDiffDownloadResponseSchema.meta({
      description: 'Set if reference_type is DIFF_DOWNLOAD_RESPONSE.',
    }).exactOptional(),
    diffUploadRequest: GdataDiffUploadRequestSchema.meta({
      description: 'Set if reference_type is DIFF_UPLOAD_REQUEST.',
    }).exactOptional(),
    diffUploadResponse: GdataDiffUploadResponseSchema.meta({
      description: 'Set if reference_type is DIFF_UPLOAD_RESPONSE.',
    }).exactOptional(),
    diffVersionResponse: GdataDiffVersionResponseSchema.meta({
      description: 'Set if reference_type is DIFF_VERSION_RESPONSE.',
    }).exactOptional(),
    downloadParameters: GdataDownloadParametersSchema.meta({
      description: 'Parameters for a media download.',
    }).exactOptional(),
    filename: z.string().meta({ description: 'Original file name' }).exactOptional(),
    hash: z
      .string()
      .meta({
        description:
          'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
      })
      .exactOptional(),
    hashVerified: z
      .boolean()
      .meta({
        description:
          "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
      })
      .exactOptional(),
    inline: z
      .string()
      .meta({ description: 'Media data, set if reference_type is INLINE' })
      .exactOptional(),
    isPotentialRetry: z
      .boolean()
      .meta({
        description:
          '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
      })
      .exactOptional(),
    length: z.string().meta({ description: 'Size of the data, in bytes' }).exactOptional(),
    md5Hash: z
      .string()
      .meta({ description: 'Scotty-provided MD5 hash for an upload.' })
      .exactOptional(),
    mediaId: z
      .string()
      .meta({
        description:
          'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
      })
      .exactOptional(),
    objectId: GdataObjectIdSchema.meta({
      description: 'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
    }).exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path to the data, set if reference_type is PATH' })
      .exactOptional(),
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
      .meta({ description: 'Describes what the field reference contains.' })
      .exactOptional(),
    sha1Hash: z
      .string()
      .meta({ description: 'Scotty-provided SHA1 hash for an upload.' })
      .exactOptional(),
    sha256Hash: z
      .string()
      .meta({ description: 'Scotty-provided SHA256 hash for an upload.' })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({
        description:
          'Time at which the media data was last updated, in milliseconds since UNIX epoch',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({ description: 'A unique fingerprint/version id for the media data' })
      .exactOptional(),
  })
  .meta({ description: 'A reference to data stored on the filesystem, on GFS or in blobstore.' })

export type GdataMedia = z.infer<typeof GdataMediaSchema>

export const GoogleFirebaseAppdistroV1TestCertificateSchema = z
  .object({
    hashMd5: z
      .string()
      .meta({
        description: 'Hex string of MD5 hash of the test certificate used to resign the AAB',
      })
      .exactOptional(),
    hashSha1: z
      .string()
      .meta({
        description: 'Hex string of SHA1 hash of the test certificate used to resign the AAB',
      })
      .exactOptional(),
    hashSha256: z
      .string()
      .meta({
        description: 'Hex string of SHA256 hash of the test certificate used to resign the AAB',
      })
      .exactOptional(),
  })
  .meta({ description: 'App bundle test certificate' })

export type GoogleFirebaseAppdistroV1TestCertificate = z.infer<
  typeof GoogleFirebaseAppdistroV1TestCertificateSchema
>

export const GoogleFirebaseAppdistroV1AabInfoSchema = z
  .object({
    integrationState: z
      .enum([
        'AAB_INTEGRATION_STATE_UNSPECIFIED',
        'INTEGRATED',
        'PLAY_ACCOUNT_NOT_LINKED',
        'NO_APP_WITH_GIVEN_BUNDLE_ID_IN_PLAY_ACCOUNT',
        'APP_NOT_PUBLISHED',
        'AAB_STATE_UNAVAILABLE',
        'PLAY_IAS_TERMS_NOT_ACCEPTED',
      ])
      .meta({ description: 'App bundle integration state. Only valid for android apps.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the `AabInfo` resource. Format: `projects/{project_number}/apps/{app}/aabInfo`',
      })
      .exactOptional(),
    testCertificate: GoogleFirebaseAppdistroV1TestCertificateSchema.meta({
      description:
        'App bundle test certificate generated for the app. Set after the first app bundle is uploaded for this app.',
    }).exactOptional(),
  })
  .meta({ description: 'Android App Bundle (AAB) information for a Firebase app.' })

export type GoogleFirebaseAppdistroV1AabInfo = z.infer<
  typeof GoogleFirebaseAppdistroV1AabInfoSchema
>

export const GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema = z
  .object({
    emails: z
      .array(z.string())
      .meta({
        description:
          'Required. The email addresses of the tester resources to create. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Request message for batch adding testers' })

export type GoogleFirebaseAppdistroV1BatchAddTestersRequest = z.infer<
  typeof GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema
>

export const GoogleFirebaseAppdistroV1TesterSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The name of the tester associated with the Google account used to accept the tester invitation.',
      })
      .exactOptional(),
    groups: z
      .array(z.string())
      .meta({ description: 'The resource names of the groups this tester belongs to.' })
      .exactOptional(),
    lastActivityTime: z
      .string()
      .meta({
        description:
          "Output only. The time the tester was last active. This is the most recent time the tester installed one of the apps. If they've never installed one or if the release no longer exists, this is the time the tester was added to the project.",
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the tester resource. Format: `projects/{project_number}/testers/{email_address}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A person that can be invited to test apps in a Firebase project.' })

export type GoogleFirebaseAppdistroV1Tester = z.infer<typeof GoogleFirebaseAppdistroV1TesterSchema>

export const GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema = z
  .object({
    testers: z
      .array(GoogleFirebaseAppdistroV1TesterSchema)
      .meta({ description: 'The testers which are created and/or already exist' })
      .exactOptional(),
  })
  .meta({ description: 'The Response message for `BatchAddTesters`.' })

export type GoogleFirebaseAppdistroV1BatchAddTestersResponse = z.infer<
  typeof GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema = z
  .object({
    names: z
      .array(z.string())
      .meta({
        description:
          'Required. The names of the release resources to delete. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}` A maximum of 100 releases can be deleted per request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for `BatchDeleteReleases`.' })

export type GoogleFirebaseAppdistroV1BatchDeleteReleasesRequest = z.infer<
  typeof GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema = z
  .object({
    createMissingTesters: z
      .boolean()
      .meta({
        description:
          "Indicates whether to create tester resources based on `emails` if they don't exist yet.",
      })
      .exactOptional(),
    emails: z
      .array(z.string())
      .meta({
        description:
          'Required. The emails of the testers to be added to the group. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for `BatchJoinGroup`' })

export type GoogleFirebaseAppdistroV1BatchJoinGroupRequest = z.infer<
  typeof GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema = z
  .object({
    emails: z
      .array(z.string())
      .meta({
        description:
          'Required. The email addresses of the testers to be removed from the group. A maximum of 999 and a minimum of 1 testers can be removed in a batch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `BatchLeaveGroup`' })

export type GoogleFirebaseAppdistroV1BatchLeaveGroupRequest = z.infer<
  typeof GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema = z
  .object({
    emails: z
      .array(z.string())
      .meta({
        description:
          'Required. The email addresses of the tester resources to removed. A maximum of 999 and a minimum of 1 testers can be deleted in a batch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for `BatchRemoveTesters`.' })

export type GoogleFirebaseAppdistroV1BatchRemoveTestersRequest = z.infer<
  typeof GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema = z
  .object({
    emails: z
      .array(z.string())
      .meta({ description: 'List of deleted tester emails' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for `BatchRemoveTesters`' })

export type GoogleFirebaseAppdistroV1BatchRemoveTestersResponse = z.infer<
  typeof GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema = z
  .object({
    groupAliases: z
      .array(z.string())
      .meta({
        description:
          'A list of group aliases (IDs) to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
      })
      .exactOptional(),
    testerEmails: z
      .array(z.string())
      .meta({
        description:
          'A list of tester email addresses to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for `DistributeRelease`.' })

export type GoogleFirebaseAppdistroV1DistributeReleaseRequest = z.infer<
  typeof GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema
>

export const GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema = z
  .object({})
  .meta({ description: 'The response message for `DistributeRelease`.' })

export type GoogleFirebaseAppdistroV1DistributeReleaseResponse = z.infer<
  typeof GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema
>

export const GoogleFirebaseAppdistroV1FeedbackReportSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time when the feedback report was created.',
        readOnly: true,
      })
      .exactOptional(),
    firebaseConsoleUri: z
      .string()
      .meta({
        description: 'Output only. A link to the Firebase console displaying the feedback report.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the feedback report resource. Format: `projects/{project_number}/apps/{app}/releases/{release}/feedbackReports/{feedback_report}`',
      })
      .exactOptional(),
    screenshotUri: z
      .string()
      .meta({
        description:
          'Output only. A signed link (which expires in one hour) that lets you directly download the screenshot.',
        readOnly: true,
      })
      .exactOptional(),
    tester: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the tester who submitted the feedback report.',
        readOnly: true,
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'Output only. The text of the feedback report.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A feedback report submitted by a tester for a release.' })

export type GoogleFirebaseAppdistroV1FeedbackReport = z.infer<
  typeof GoogleFirebaseAppdistroV1FeedbackReportSchema
>

export const GoogleFirebaseAppdistroV1GroupSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Required. The display name of the group.' })
      .exactOptional(),
    inviteLinkCount: z
      .int32()
      .meta({
        description: 'Output only. The number of invite links for this group.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the group resource. Format: `projects/{project_number}/groups/{group_alias}`',
      })
      .exactOptional(),
    releaseCount: z
      .int32()
      .meta({
        description: 'Output only. The number of releases this group is permitted to access.',
        readOnly: true,
      })
      .exactOptional(),
    testerCount: z
      .int32()
      .meta({
        description: 'Output only. The number of testers who are members of this group.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A group which can contain testers. A group can be invited to test apps in a Firebase project.',
  })

export type GoogleFirebaseAppdistroV1Group = z.infer<typeof GoogleFirebaseAppdistroV1GroupSchema>

export const GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema = z
  .object({
    feedbackReports: z
      .array(GoogleFirebaseAppdistroV1FeedbackReportSchema)
      .meta({ description: 'The feedback reports' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for `ListFeedbackReports`.' })

export type GoogleFirebaseAppdistroV1ListFeedbackReportsResponse = z.infer<
  typeof GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema
>

export const GoogleFirebaseAppdistroV1ListGroupsResponseSchema = z
  .object({
    groups: z
      .array(GoogleFirebaseAppdistroV1GroupSchema)
      .meta({ description: 'The groups listed.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for `ListGroups`.' })

export type GoogleFirebaseAppdistroV1ListGroupsResponse = z.infer<
  typeof GoogleFirebaseAppdistroV1ListGroupsResponseSchema
>

export const GoogleFirebaseAppdistroV1ReleaseNotesSchema = z
  .object({
    text: z.string().meta({ description: 'The text of the release notes.' }).exactOptional(),
  })
  .meta({ description: 'Notes that belong to a release.' })

export type GoogleFirebaseAppdistroV1ReleaseNotes = z.infer<
  typeof GoogleFirebaseAppdistroV1ReleaseNotesSchema
>

export const GoogleFirebaseAppdistroV1ReleaseSchema = z
  .object({
    binaryDownloadUri: z
      .string()
      .meta({
        description:
          'Output only. A signed link (which expires in one hour) to directly download the app binary (IPA/APK/AAB) file.',
        readOnly: true,
      })
      .exactOptional(),
    buildVersion: z
      .string()
      .meta({
        description:
          'Output only. Build version of the release. For an Android release, the build version is the `versionCode`. For an iOS release, the build version is the `CFBundleVersion`.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the release was created.', readOnly: true })
      .exactOptional(),
    displayVersion: z
      .string()
      .meta({
        description:
          'Output only. Display version of the release. For an Android release, the display version is the `versionName`. For an iOS release, the display version is the `CFBundleShortVersionString`.',
        readOnly: true,
      })
      .exactOptional(),
    firebaseConsoleUri: z
      .string()
      .meta({
        description: 'Output only. A link to the Firebase console displaying a single release.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the release resource. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}`',
      })
      .exactOptional(),
    releaseNotes: GoogleFirebaseAppdistroV1ReleaseNotesSchema.meta({
      description: 'Notes of the release.',
    }).exactOptional(),
    testingUri: z
      .string()
      .meta({
        description:
          'Output only. A link to the release in the tester web clip or Android app that lets testers (which were granted access to the app) view release notes and install the app onto their devices.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A release of a Firebase app.' })

export type GoogleFirebaseAppdistroV1Release = z.infer<
  typeof GoogleFirebaseAppdistroV1ReleaseSchema
>

export const GoogleFirebaseAppdistroV1ListReleasesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    releases: z
      .array(GoogleFirebaseAppdistroV1ReleaseSchema)
      .meta({ description: 'The releases' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for `ListReleases`.' })

export type GoogleFirebaseAppdistroV1ListReleasesResponse = z.infer<
  typeof GoogleFirebaseAppdistroV1ListReleasesResponseSchema
>

export const GoogleFirebaseAppdistroV1ListTestersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    testers: z
      .array(GoogleFirebaseAppdistroV1TesterSchema)
      .meta({ description: 'The testers listed.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for `ListTesters`.' })

export type GoogleFirebaseAppdistroV1ListTestersResponse = z.infer<
  typeof GoogleFirebaseAppdistroV1ListTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseMetadataSchema = z
  .object({})
  .meta({ description: 'Operation metadata for `UploadRelease`.' })

export type GoogleFirebaseAppdistroV1UploadReleaseMetadata = z.infer<
  typeof GoogleFirebaseAppdistroV1UploadReleaseMetadataSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseRequestSchema = z
  .object({ blob: GdataMediaSchema.meta({ description: 'Binary to upload' }).exactOptional() })
  .meta({ description: 'Request message for `UploadRelease`.' })

export type GoogleFirebaseAppdistroV1UploadReleaseRequest = z.infer<
  typeof GoogleFirebaseAppdistroV1UploadReleaseRequestSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseResponseSchema = z
  .object({
    release: GoogleFirebaseAppdistroV1ReleaseSchema.meta({
      description: 'Release associated with the uploaded binary.',
    }).exactOptional(),
    result: z
      .enum([
        'UPLOAD_RELEASE_RESULT_UNSPECIFIED',
        'RELEASE_CREATED',
        'RELEASE_UPDATED',
        'RELEASE_UNMODIFIED',
      ])
      .meta({ description: 'Result of upload release.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `UploadRelease`.' })

export type GoogleFirebaseAppdistroV1UploadReleaseResponse = z.infer<
  typeof GoogleFirebaseAppdistroV1UploadReleaseResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type GoogleLongrunningCancelOperationRequest = z.infer<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleLongrunningWaitOperationRequestSchema = z
  .object({
    timeout: z
      .string()
      .meta({
        description:
          'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Operations.WaitOperation.' })

export type GoogleLongrunningWaitOperationRequest = z.infer<
  typeof GoogleLongrunningWaitOperationRequestSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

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
  param: z.object({ app: z.string() }),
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
  response: GoogleLongrunningOperationSchema,
})

export const postV1GroupBatchJoinHandler = defineHandler({
  param: z.object({ group: z.string() }),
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
  json: GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1GroupBatchLeaveHandler = defineHandler({
  param: z.object({ group: z.string() }),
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
  json: GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: GoogleFirebaseAppdistroV1GroupSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleFirebaseAppdistroV1TesterSchema,
  response: GoogleFirebaseAppdistroV1TesterSchema,
})

export const getV1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleLongrunningCancelOperationRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1NameDistributeHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema,
  response: GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema,
})

export const postV1NameWaitHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleLongrunningWaitOperationRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentFeedbackReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema,
})

export const getV1ParentGroupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleFirebaseAppdistroV1ListGroupsResponseSchema,
})

export const postV1ParentGroupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    groupId: z.string().exactOptional(),
  }),
  json: GoogleFirebaseAppdistroV1GroupSchema,
  response: GoogleFirebaseAppdistroV1GroupSchema,
})

export const getV1ParentReleasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleFirebaseAppdistroV1ListReleasesResponseSchema,
})

export const postV1ParentReleasesBatchDeleteHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const getV1ParentTestersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleFirebaseAppdistroV1ListTestersResponseSchema,
})

export const postV1ProjectTestersBatchAddHandler = defineHandler({
  param: z.object({ project: z.string() }),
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
  json: GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema,
  response: GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema,
})

export const postV1ProjectTestersBatchRemoveHandler = defineHandler({
  param: z.object({ project: z.string() }),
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
  json: GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema,
  response: GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema,
})
